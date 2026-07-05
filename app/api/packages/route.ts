import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

const PAGE_SIZE = 48
const ALLOWED_DAYS = [3, 7, 15, 20, 30, 60, 90, 365]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function applyBaseFilters(q: any, opts: { geography: string; region: string; search: string }) {
  const { geography, region, search } = opts
  if (geography !== 'any') q = q.filter('metadata->>geography', 'eq', geography)
  if (region !== 'all')    q = q.contains('regions', [region])
  if (search.trim()) {
    const s    = search.trim()
    const code = s.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 3)
    if (code.length >= 2) q = q.or(`name.ilike.%${s}%,countries.cs.{"${code}"}`)
    else                  q = q.ilike('name', `%${s}%`)
  }
  return q
}

export async function GET(req: NextRequest) {
  const p         = req.nextUrl.searchParams
  const geography = p.get('geography') ?? 'any'
  const duration  = p.get('duration')  ?? 'any'
  const type      = p.get('type')      ?? 'unlimited'
  const region    = p.get('region')    ?? 'all'
  const search    = p.get('search')    ?? ''
  const dataSize  = p.get('dataSize')  ?? 'any'
  const page      = Math.max(1, parseInt(p.get('page') ?? '1'))

  const supabase = createServiceClient()
  const baseOpts = { geography, region, search }

  // Main query — restricted to whitelist days
  let mainQ = supabase
    .from('esim_packages')
    .select('*', { count: 'exact' })
    .eq('is_active', true)
    .in('validity_days', ALLOWED_DAYS)
    .order('price_usd', { ascending: true })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1)

  mainQ = applyBaseFilters(mainQ, baseOpts)

  if (type === 'unlimited') {
    mainQ = mainQ.eq('data_gb', 0)
  } else {
    mainQ = mainQ.gt('data_gb', 0)
    if (dataSize !== 'any') {
      if (dataSize === '10+') mainQ = mainQ.gte('data_gb', 10)
      else {
        const [min, max] = dataSize.split('-').map(Number)
        mainQ = mainQ.gte('data_gb', min).lte('data_gb', max)
      }
    }
  }

  if (duration !== 'any') {
    const days = parseInt(duration)
    if (days > 0) mainQ = mainQ.eq('validity_days', days)
  }

  // Tab counts
  let ulQ = supabase.from('esim_packages').select('*', { count: 'exact', head: true })
    .eq('is_active', true).in('validity_days', ALLOWED_DAYS).eq('data_gb', 0)
  ulQ = applyBaseFilters(ulQ, baseOpts)

  let dataQ = supabase.from('esim_packages').select('*', { count: 'exact', head: true })
    .eq('is_active', true).in('validity_days', ALLOWED_DAYS).gt('data_gb', 0)
  dataQ = applyBaseFilters(dataQ, baseOpts)

  // Available days — 9 parallel HEAD queries (one per whitelist day)
  const dayChecks = ALLOWED_DAYS.map(d => {
    let q = supabase.from('esim_packages').select('*', { count: 'exact', head: true })
      .eq('is_active', true).eq('validity_days', d)
    q = applyBaseFilters(q, baseOpts)
    if (type === 'unlimited') q = q.eq('data_gb', 0)
    else                      q = q.gt('data_gb', 0)
    return q.then(r => (r.count ?? 0) > 0 ? d : null)
  })

  const [[mainResult, ulResult, dataResult], dayResultsRaw] = await Promise.all([
    Promise.all([mainQ, ulQ, dataQ]),
    Promise.all(dayChecks),
  ])

  if (mainResult.error) {
    return NextResponse.json({ error: mainResult.error.message }, { status: 500 })
  }

  const availableDays = dayResultsRaw.filter((d): d is number => d !== null)

  return NextResponse.json({
    packages:       mainResult.data ?? [],
    total:          mainResult.count ?? 0,
    unlimitedTotal: ulResult.count   ?? 0,
    dataTotal:      dataResult.count ?? 0,
    availableDays,
    page,
    pageSize:       PAGE_SIZE,
  })
}
