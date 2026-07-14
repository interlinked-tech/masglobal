export const dynamic = 'force-dynamic'

import { createServiceClient } from '@/lib/supabase'
import { PackageFilter } from '@/components/esim/package-filter'
import { ALLOWED_DAYS, isAllowedPackage, hasValidCountries, deduplicatePackages, detectGeography } from '@/lib/catalog'
import type { DestinationGroup, PackageVariant } from '@/types'

const REGION_ES_SSR: Record<string, string> = {
  Africa: 'África', Antilles: 'Antillas', Asia: 'Asia', 'Asia Lite': 'Asia Lite',
  'Asia One Year': 'Asia 1 año', 'Asia Sprint': 'Asia Sprint',
  Australasia: 'Oceanía', Balkans: 'Balcanes', 'Caribbean Islands': 'Islas del Caribe',
  Europe: 'Europa', 'Europe & United States': 'Europa y EE.UU.',
  'Europe Lite': 'Europa Lite', 'Europe Plus': 'Europa Plus', 'Europe Sprint': 'Europa Sprint',
  Global: 'Todo el mundo', Mediterranean: 'Mediterráneo', 'Middle East': 'Medio Oriente',
  'North America': 'América del Norte', Oceania: 'Oceanía',
  'South America': 'América del Sur', 'Southeast Asia': 'Sudeste Asiático',
  'Southeast Asia 4 Countries': 'Sudeste Asiático (4 países)',
  'Southeast Asia Premium': 'Sudeste Asiático Premium',
  'Walk the line - North America': 'Walk the line: Norteamérica',
  'Walk the line - South America': 'Walk the line: Sudamérica',
}
let _ssrDn: Intl.DisplayNames | null = null
function ssrLabel(dest: DestinationGroup): string {
  if (dest.geography === 'global')   return 'Todo el mundo'
  if (dest.geography === 'regional') return REGION_ES_SSR[dest.region] ?? dest.region
  if (!_ssrDn) try { _ssrDn = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _ssrDn = null }
  if (dest.countries.length === 1) {
    try { return _ssrDn?.of(dest.countries[0]) ?? dest.countries[0] } catch { return dest.countries[0] }
  }
  return dest.countries[0]
}

export const metadata = { title: 'Planes eSIM' }

const CHUNK = 1000

function destKey(geography: string, countries: string[], region: string) {
  if (geography === 'global')   return 'global'
  if (geography === 'regional') return `regional:${region}`
  return `local:${[...countries].sort().join(',')}`
}

export default async function PlanesPage({
  searchParams,
}: {
  searchParams: Promise<{ destino?: string }>
}) {
  const { destino } = await searchParams
  const supabase = createServiceClient()

  // Step 1: count queries in parallel
  const [{ count: ulTotal }, { count: dataTotal }] = await Promise.all([
    supabase.from('esim_packages').select('*', { count: 'exact', head: true })
      .eq('is_active', true).in('validity_days', ALLOWED_DAYS).eq('data_gb', 0),
    supabase.from('esim_packages').select('*', { count: 'exact', head: true })
      .eq('is_active', true).in('validity_days', ALLOWED_DAYS).gt('data_gb', 0),
  ])

  // Step 2: fetch all unlimited whitelist packages in parallel chunks
  const totalUl   = ulTotal ?? 0
  const chunks    = Math.min(Math.ceil(totalUl / CHUNK), 20)
  const chunkData = await Promise.all(
    Array.from({ length: chunks }, (_, i) =>
      supabase
        .from('esim_packages')
        .select('id, name, countries, data_gb, validity_days, price_usd, currency, metadata')
        .eq('is_active', true)
        .in('validity_days', ALLOWED_DAYS)
        .eq('data_gb', 0)
        .order('price_usd', { ascending: true })
        .range(i * CHUNK, (i + 1) * CHUNK - 1)
    )
  )
  const pkgs = (chunkData.flatMap(r => r.data ?? []) as Array<{
    id: string; name: string; countries: string[]; data_gb: number
    validity_days: number; price_usd: number; currency: string
    metadata: Record<string, unknown> | null
  }>).filter(p => isAllowedPackage(p.validity_days, p.data_gb) && hasValidCountries(p.countries))

  // Step 3: group by destination
  const destMap = new Map<string, DestinationGroup>()
  for (const raw of pkgs) {
    const { geo, rgn } = detectGeography(raw.countries)
    const key  = destKey(geo, raw.countries, rgn)
    if (!destMap.has(key)) {
      destMap.set(key, {
        key, geography: geo, countries: raw.countries,
        region: rgn, minPrice: raw.price_usd, hasHotspot: false, packages: [],
      })
    }
    const dest = destMap.get(key)!
    const v: PackageVariant = {
      id: raw.id, name: raw.name, countries: raw.countries,
      data_gb: raw.data_gb, validity_days: raw.validity_days,
      price_usd: raw.price_usd, currency: raw.currency, metadata: raw.metadata,
    }
    dest.packages.push(v)
    if (raw.price_usd < dest.minPrice) dest.minPrice = raw.price_usd
    if (raw.metadata?.withHotspot === true) dest.hasHotspot = true
  }

  const allDests = [...destMap.values()]
  for (const d of allDests) {
    d.packages = deduplicatePackages(d.packages)
    d.minPrice = Math.min(...d.packages.map(p => p.price_usd))
  }
  allDests.sort((a, b) => ssrLabel(a).localeCompare(ssrLabel(b), 'es'))

  // If deep-linking to a specific destination, guarantee it lands in the first page.
  // Supports country codes (MX, US…), region names (Europe, North America…),
  // and Spanish country/region names (Venezuela, Francia, Sudeste Asiático…).
  function normQ(s: string) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
  }
  function matchesDestino(d: typeof allDests[number], q: string) {
    const upper = q.toUpperCase()
    if (d.countries.some(c => c.toUpperCase() === upper)) return true
    if (d.geography === 'regional' && d.region.toUpperCase() === upper) return true
    return normQ(ssrLabel(d)) === normQ(q)
  }

  if (destino) {
    const idx = allDests.findIndex(d => matchesDestino(d, destino))
    if (idx > 47) {
      const [target] = allDests.splice(idx, 1)
      allDests.unshift(target)
    }
  }

  const seenDays      = new Set(pkgs.map(p => p.validity_days))
  const availableDays = ALLOWED_DAYS.filter(d => seenDays.has(d))
  const initialDests  = allDests.slice(0, 48)
  const initialTotal  = allDests.length

  // If deep-linking to a data-only destination (e.g. Caribbean Islands),
  // start PackageFilter in data mode so the auto-expand can find it.
  const destinoInUnlimited = destino
    ? allDests.some(d => matchesDestino(d, destino))
    : true
  const initialPlanType = destinoInUnlimited ? 'unlimited' : 'data'

  return (
    <div style={{
      background: '#F4F4F4', minHeight: '100vh',
      fontFamily: 'var(--font-sans)', color: '#1B1F3B',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(32px,4vw,56px) clamp(20px,5vw,40px) 60px' }}>
        <div style={{ marginBottom: 'clamp(24px,3vw,36px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            letterSpacing: '.14em', textTransform: 'uppercase',
            color: '#6F7271', marginBottom: 8,
          }}>
            Catálogo
          </div>
          <h1 style={{
            fontFamily: 'var(--font-bricolage)', fontWeight: 800,
            fontSize: 'clamp(28px,4vw,42px)', letterSpacing: '-.03em',
            color: '#1B1F3B', margin: 0,
          }}>
            Planes eSIM
          </h1>
          <p style={{ fontSize: 15, color: '#6F7271', marginTop: 6 }}>
            {initialTotal.toLocaleString()} destinos disponibles en todo el mundo
          </p>
        </div>

        <PackageFilter
          initialDestinations={initialDests}
          initialTotal={initialTotal}
          initialUnlimitedTotal={ulTotal ?? 0}
          initialDataTotal={dataTotal ?? 0}
          initialAvailableDays={availableDays}
          initialDestino={destino ?? null}
          initialPlanType={initialPlanType as 'unlimited' | 'data'}
        />
      </div>
    </div>
  )
}
