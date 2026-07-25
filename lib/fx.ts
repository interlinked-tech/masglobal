import { createServiceClient } from '@/lib/supabase'

const PAIR = 'USD_MXN'
const HARDCODED_FALLBACK = 17.5

export async function getMxnRate(): Promise<number> {
  // Layer 1: Banxico
  if (process.env.BANXICO_TOKEN) {
    try {
      const res = await fetch(
        'https://www.banxico.org.mx/SieAPIRest/service/v1/series/SF43718/datos/oportuno',
        {
          headers: { 'Bmx-Token': process.env.BANXICO_TOKEN },
          next: { revalidate: 0 },
        }
      )
      if (res.ok) {
        const json = await res.json()
        const dato = json?.bmx?.series?.[0]?.datos?.[0]?.dato
        const rate = parseFloat(dato)
        if (!isNaN(rate) && rate > 0) {
          console.log(`[fx] source=banxico rate=${rate}`)
          await cacheRate(rate, 'banxico')
          return rate
        }
      }
    } catch (err) {
      console.warn('[fx] banxico failed:', err)
    }
  }

  // Layer 2: ExchangeRate-API (no key required)
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      next: { revalidate: 0 },
    })
    if (res.ok) {
      const json = await res.json()
      const rate = json?.rates?.MXN
      if (typeof rate === 'number' && rate > 0) {
        console.log(`[fx] source=er-api rate=${rate}`)
        await cacheRate(rate, 'er-api')
        return rate
      }
    }
  } catch (err) {
    console.warn('[fx] er-api failed:', err)
  }

  // Layer 3: last cached rate in DB
  try {
    const service = createServiceClient()
    const { data } = await service
      .from('fx_rates')
      .select('rate, fetched_at')
      .eq('pair', PAIR)
      .order('fetched_at', { ascending: false })
      .limit(1)
      .single()
    if (data?.rate) {
      const rate = Number(data.rate)
      console.log(`[fx] source=cached rate=${rate} as_of=${data.fetched_at}`)
      return rate
    }
  } catch (err) {
    console.warn('[fx] db cache failed:', err)
  }

  // Layer 4: hardcoded fallback
  console.warn(`[fx] source=fallback rate=${HARDCODED_FALLBACK}`)
  return HARDCODED_FALLBACK
}

async function cacheRate(rate: number, source: string): Promise<void> {
  try {
    const service = createServiceClient()
    await service.from('fx_rates').insert({ pair: PAIR, rate, source })
  } catch (err) {
    console.warn('[fx] failed to cache rate:', err)
  }
}
