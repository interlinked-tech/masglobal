import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { ALLOWED_DAYS, isAllowedPackage, hasValidCountries, deduplicatePackages, REGIONAL_VALUES, GLOBAL_VALUES, detectGeography } from '@/lib/catalog'
import type { DestinationGroup, PackageVariant } from '@/types'

export const dynamic = 'force-dynamic'

const CHUNK = 1000

const POPULAR_COUNTRIES = [
  'US', 'MX', 'ES', 'GB', 'FR', 'IT', 'DE', 'JP', 'TH',
  'CA', 'AU', 'NL', 'PT', 'BR', 'AR', 'CO', 'SG', 'ID', 'VN', 'PE',
]

const REGION_ES: Record<string, string> = {
  Africa:                          'África',
  Antilles:                        'Antillas',
  Asia:                            'Asia',
  'Asia Lite':                     'Asia Lite',
  'Asia One Year':                 'Asia 1 año',
  'Asia Sprint':                   'Asia Sprint',
  Australasia:                     'Oceanía',
  Balkans:                         'Balcanes',
  'Caribbean Islands':             'Islas del Caribe',
  Europe:                          'Europa',
  'Europe & United States':        'Europa y EE.UU.',
  'Europe Lite':                   'Europa Lite',
  'Europe Plus':                   'Europa Plus',
  'Europe Sprint':                 'Europa Sprint',
  Global:                          'Todo el mundo',
  Mediterranean:                   'Mediterráneo',
  'Middle East':                   'Medio Oriente',
  'North America':                 'América del Norte',
  Oceania:                         'Oceanía',
  'South America':                 'América del Sur',
  'Southeast Asia':                'Sudeste Asiático',
  'Southeast Asia 4 Countries':    'Sudeste Asiático (4 países)',
  'Southeast Asia Premium':        'Sudeste Asiático Premium',
  'Walk the line - North America': 'Walk the line: Norteamérica',
  'Walk the line - South America': 'Walk the line: Sudamérica',
}

let _dn: Intl.DisplayNames | null = null
function spanishLabel(dest: DestinationGroup): string {
  if (dest.geography === 'global')   return 'Todo el mundo'
  if (dest.geography === 'regional') return REGION_ES[dest.region] ?? dest.region
  if (!_dn) try { _dn = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _dn = null }
  if (dest.countries.length === 1) {
    try { return _dn?.of(dest.countries[0]) ?? dest.countries[0] } catch { return dest.countries[0] }
  }
  return dest.countries
    .slice(0, 2)
    .map(c => { try { return _dn?.of(c) ?? c } catch { return c } })
    .join(', ')
}

function destKey(geography: string, countries: string[], region: string): string {
  if (geography === 'global')   return 'global'
  if (geography === 'regional') return `regional:${region}`
  return `local:${[...countries].sort().join(',')}`
}

// PostgREST OR filter strings for detecting regional/global packages from countries field.
// metadata.geography is null for all packages (overwritten by price-update scripts).
const REGIONAL_OR = [...REGIONAL_VALUES].map(r => `countries.cs.{"${r}"}`).join(',')
const GLOBAL_OR   = [...GLOBAL_VALUES  ].map(g => `countries.cs.{"${g}"}`).join(',')

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function applyFilters(q: any, opts: {
  geography: string; region: string
  type: string; dataSize: string; duration: string
}) {
  const { geography, region, type, dataSize, duration } = opts

  if (geography === 'popular') {
    // Just filter to popular ISO-coded countries — they're naturally "local" packages
    q = q.or(POPULAR_COUNTRIES.map(c => `countries.cs.{"${c}"}`).join(','))
  } else if (geography === 'regional') {
    q = q.or(REGIONAL_OR)
  } else if (geography === 'global') {
    q = q.or(GLOBAL_OR)
  } else if (geography === 'local') {
    // Exclude regional and global packages
    q = q.not('countries', 'ov', `{${[...REGIONAL_VALUES, ...GLOBAL_VALUES].map(v => `"${v}"`).join(',')}}`)
  }
  // geography === 'any': no filter

  if (region !== 'all') q = q.contains('regions', [region])

  if (type === 'unlimited') {
    q = q.eq('data_gb', 0)
  } else if (type === 'data') {
    q = q.gt('data_gb', 0)
    if (dataSize !== 'any') {
      if (dataSize === '10+') q = q.gte('data_gb', 10)
      else {
        const [min, max] = dataSize.split('-').map(Number)
        q = q.gte('data_gb', min).lte('data_gb', max)
      }
    }
  }
  // type === 'all': no filter (used by client search universe)

  if (duration !== 'any') {
    const days = parseInt(duration)
    if (days > 0) q = q.eq('validity_days', days)
  }

  return q
}

export async function GET(req: NextRequest) {
  const p         = req.nextUrl.searchParams
  const geography = p.get('geography') ?? 'any'
  const duration  = p.get('duration')  ?? 'any'
  const type      = p.get('type')      ?? 'unlimited'
  const region    = p.get('region')    ?? 'all'
  const dataSize  = p.get('dataSize')  ?? 'any'
  const destino   = p.get('destino')   ?? ''

  const supabase = createServiceClient()
  const opts     = { geography, duration, type, region, dataSize }

  // ── Step 1: Tab counts in parallel ───────────────────────────────────────
  function countQ(typeOverride?: 'unlimited' | 'data') {
    const tOpts = typeOverride ? { ...opts, type: typeOverride, duration: 'any', dataSize: 'any' } : opts
    let q = supabase
      .from('esim_packages')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true)
      .in('validity_days', ALLOWED_DAYS)
    return applyFilters(q, tOpts)
  }

  const [mainCount, ulCount, dataCount] = await Promise.all([
    countQ(),
    countQ('unlimited'),
    countQ('data'),
  ])

  if (mainCount.error) {
    return NextResponse.json({ error: mainCount.error.message }, { status: 500 })
  }

  const totalPkgs = mainCount.count ?? 0
  const chunks    = Math.min(Math.ceil(totalPkgs / CHUNK), 20)

  // ── Step 2: Fetch all matching packages in parallel chunks ────────────────
  const chunkPromises = Array.from({ length: chunks }, (_, i) => {
    let q = supabase
      .from('esim_packages')
      .select('id, name, countries, data_gb, validity_days, price_usd, currency, metadata')
      .eq('is_active', true)
      .in('validity_days', ALLOWED_DAYS)
      .order('price_usd', { ascending: true })
      .range(i * CHUNK, (i + 1) * CHUNK - 1)
    return applyFilters(q, opts)
  })

  const chunkResults = await Promise.all(chunkPromises)
  const allPkgs = chunkResults
    .flatMap(r => (r.data ?? []) as Array<{
      id: string; name: string; countries: string[]; data_gb: number
      validity_days: number; price_usd: number; currency: string
      metadata: Record<string, unknown> | null
    }>)
    .filter(pkg => isAllowedPackage(pkg.validity_days, pkg.data_gb) && hasValidCountries(pkg.countries))

  // ── Step 3: Group by destination ──────────────────────────────────────────
  const destMap = new Map<string, DestinationGroup>()

  for (const raw of allPkgs) {
    const meta        = raw.metadata
    const withHotspot = meta?.withHotspot === true
    const { geo, rgn } = detectGeography(raw.countries)
    const key         = destKey(geo, raw.countries, rgn)

    if (!destMap.has(key)) {
      destMap.set(key, {
        key, geography: geo, countries: raw.countries,
        region: rgn, minPrice: raw.price_usd, hasHotspot: false, packages: [],
      })
    }

    const dest = destMap.get(key)!
    const variant: PackageVariant = {
      id: raw.id, name: raw.name, countries: raw.countries,
      data_gb: raw.data_gb, validity_days: raw.validity_days,
      price_usd: raw.price_usd, currency: raw.currency,
      metadata: raw.metadata,
    }
    dest.packages.push(variant)
    if (raw.price_usd < dest.minPrice) dest.minPrice = raw.price_usd
    if (withHotspot) dest.hasHotspot = true
  }

  const allDests = [...destMap.values()]
  for (const d of allDests) {
    d.packages = deduplicatePackages(d.packages)
    d.minPrice = Math.min(...d.packages.map(p => p.price_usd))
  }

  // Alphabetical by Spanish country name
  allDests.sort((a, b) => spanishLabel(a).localeCompare(spanishLabel(b), 'es'))

  // Promote deep-linked destination to position 0
  if (destino) {
    const upper = destino.toUpperCase()
    const idx = allDests.findIndex(d =>
      d.countries.some(c => c.toUpperCase() === upper) ||
      (d.geography === 'regional' && d.region.toUpperCase() === upper)
    )
    if (idx > 0) {
      const [target] = allDests.splice(idx, 1)
      allDests.unshift(target)
    }
  }

  const seenDays      = new Set(allPkgs.map(p => p.validity_days))
  const availableDays = ALLOWED_DAYS.filter(d => seenDays.has(d))

  return NextResponse.json({
    destinations:   allDests,
    total:          allDests.length,
    unlimitedTotal: ulCount.count  ?? 0,
    dataTotal:      dataCount.count ?? 0,
    availableDays,
  })
}
