import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { listAllPackages } from '@/services/providers'

export async function POST(req: NextRequest) {
  const adminKey = req.headers.get('x-admin-key')
  if (!adminKey || adminKey !== process.env.ADMIN_API_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let packages
  try {
    packages = await listAllPackages()
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Provider fetch failed'
    return NextResponse.json({ error: message }, { status: 502 })
  }

  if (!packages.length) {
    return NextResponse.json({ synced: 0, message: 'No packages returned from providers' })
  }

  const supabase = createServiceClient()
  const { error } = await supabase.from('esim_packages').upsert(
    packages.map(pkg => ({
      provider: pkg.provider,
      provider_package_id: pkg.provider_package_id,
      name: pkg.name,
      description: pkg.description,
      countries: pkg.countries,
      regions: [],
      data_gb: pkg.data_gb,
      validity_days: pkg.validity_days,
      price_usd: pkg.price_usd,
      currency: pkg.currency,
      is_active: true,
      metadata: pkg.metadata ?? null,
    })),
    { onConflict: 'provider,provider_package_id' }
  )

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ synced: packages.length })
}
