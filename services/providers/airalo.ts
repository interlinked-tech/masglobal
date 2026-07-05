import type { ProviderPackage, ProviderOrderResult } from '@/types'

let accessToken: string | null = null
let tokenExpiresAt = 0

async function getAccessToken(): Promise<string> {
  if (accessToken && Date.now() < tokenExpiresAt) return accessToken

  const res = await fetch('https://sandbox-partners-api.airalo.com/v2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.AIRALO_CLIENT_ID!,
      client_secret: process.env.AIRALO_CLIENT_SECRET!,
      grant_type: 'client_credentials',
    }),
  })
  if (!res.ok) throw new Error(`Airalo auth error ${res.status}`)
  const data = await res.json()
  accessToken = data.data.access_token as string
  tokenExpiresAt = Date.now() + (data.data.expires_in - 60) * 1000
  return accessToken
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = await getAccessToken()
  const res = await fetch(`https://sandbox-partners-api.airalo.com/v2${path}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options?.headers,
    },
  })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Airalo API error ${res.status}: ${body}`)
  }
  const json = await res.json()
  return json.data as T
}

export async function listPackages(): Promise<ProviderPackage[]> {
  const raw = await request<Array<Record<string, unknown>>>('/packages?type=local&limit=100')
  return raw.map((pkg): ProviderPackage => ({
    provider_package_id: String(pkg.id),
    name: String(pkg.title),
    description: pkg.short_info ? String(pkg.short_info) : null,
    countries: Array.isArray(pkg.countries) ? pkg.countries.map(String) : [],
    data_gb: Number(pkg.data) / 1024,
    validity_days: Number(pkg.validity),
    price_usd: Number(pkg.price),
    currency: 'USD',
    metadata: pkg as Record<string, unknown>,
  }))
}

export async function placeOrder(packageId: string, quantity = 1): Promise<ProviderOrderResult[]> {
  const raw = await request<Array<Record<string, unknown>>>('/orders', {
    method: 'POST',
    body: JSON.stringify({ package_id: packageId, quantity, type: 'sim' }),
  })
  return raw.map((item): ProviderOrderResult => ({
    provider_order_id:    String(item.id),
    iccid:                String(item.iccid),
    lpa_code:             item.lpa ? String(item.lpa) : null,
    qr_url:               item.qrcode_url ? String(item.qrcode_url) : null,
    qr_data:              item.lpa ? String(item.lpa) : null,
    ios_quick_install:    null,
    android_quick_install: null,
    status:               'inactive',
    expires_at:           null,
  }))
}

export async function getOrder(providerOrderId: string): Promise<ProviderOrderResult> {
  const item = await request<Record<string, unknown>>(`/orders/${providerOrderId}`)
  return {
    provider_order_id:    String(item.id),
    iccid:                String(item.iccid),
    lpa_code:             item.lpa ? String(item.lpa) : null,
    qr_url:               item.qrcode_url ? String(item.qrcode_url) : null,
    qr_data:              item.lpa ? String(item.lpa) : null,
    ios_quick_install:    null,
    android_quick_install: null,
    status:               'inactive',
    expires_at:           null,
  }
}
