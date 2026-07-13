import type { EsimStatus, ProviderPackage, ProviderOrderResult, RoamifyOrderStatus } from '@/types'

const BASE_URL = process.env.ROAMIFY_API_URL!
const API_KEY  = process.env.ROAMIFY_API_KEY!

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  })
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Roamify API error ${res.status}: ${body}`)
  }
  return res.json()
}

// ── Internal Roamify shapes ────────────────────────────────────────────────

type RoamifyPackageItem = {
  packageId:   string
  package:     string   // display name e.g. "1 GB - 7 Days"
  day:         number
  price:       number
  dataAmount:  number
  dataUnit:    'MB' | 'GB'
  isUnlimited: boolean
  plan:        string
  withHotspot: boolean
}

type RoamifyCountryGroup = {
  countryName: string
  countryCode: string
  region:      string
  geography:   string
  packages:    RoamifyPackageItem[]
}

type RoamifyPackagesResponse = {
  status:     string
  data:       { packages: RoamifyCountryGroup[] }
  pagination: {
    page:         number
    pageSize:     number
    totalPages:   number
    hasNextPage:  boolean
  }
}

type RoamifyEsimDetails = {
  lpaCode:             string
  qrCodeUrl:           string | null
  iosQuickInstall:     string | null
  androidQuickInstall: string | null
}

type RoamifyEsimItem = {
  iccid:      string
  status:     RoamifyOrderStatus
  esim:       RoamifyEsimDetails
  expiredAt:  number | null   // unix timestamp
}

type RoamifyOrderResponse = {
  status: string
  data:   { id: string; esims: RoamifyEsimItem[] }
}

const STATUS_MAP: Record<RoamifyOrderStatus, EsimStatus> = {
  COMPLETED:      'active',
  READY:          'inactive',
  PENDING:        'inactive',
  REQUIRE_ACTION: 'inactive',
  ARCHIVED:       'expired',
  CANCELLED:      'cancelled',
  REFUNDED:       'cancelled',
}

function mapEsim(e: RoamifyEsimItem): ProviderOrderResult {
  return {
    provider_order_id:     e.iccid,
    iccid:                 e.iccid,
    lpa_code:              e.esim.lpaCode,
    qr_url:                e.esim.qrCodeUrl,
    qr_data:               e.esim.lpaCode,
    ios_quick_install:     e.esim.iosQuickInstall,
    android_quick_install: e.esim.androidQuickInstall,
    status:                STATUS_MAP[e.status] ?? 'inactive',
    expires_at:            e.expiredAt ? new Date(e.expiredAt * 1000).toISOString() : null,
    metadata:              undefined,
  }
}

// ── Dev mock ───────────────────────────────────────────────────────────────

function mockOrder(packageId: string, quantity: number): ProviderOrderResult[] {
  return Array.from({ length: quantity }, (_, i) => {
    const iccid = `8901260MOCK${packageId.slice(-6).toUpperCase()}${i}`
    const lpa   = `LPA:1$mock.smdp.example.com$${iccid}`
    return {
      provider_order_id:     iccid,
      iccid,
      lpa_code:              lpa,
      qr_url:                `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(lpa)}&size=200x200`,
      qr_data:               lpa,
      ios_quick_install:     null,
      android_quick_install: null,
      status:                'active' as EsimStatus,
      expires_at:            null,
      metadata:              undefined,
    }
  })
}

// ── Public API ─────────────────────────────────────────────────────────────

function toGb(amount: number, unit: 'MB' | 'GB'): number {
  return unit === 'MB' ? amount / 1024 : amount
}

function groupToProviderPackages(group: RoamifyCountryGroup): ProviderPackage[] {
  return group.packages.map(p => ({
    provider_package_id: p.packageId,
    name:                `${group.countryName}: ${p.package}`,
    description:         null,
    countries:           group.geography === 'local' ? [group.countryCode] : [group.countryName],
    data_gb:             p.isUnlimited ? 0 : toGb(p.dataAmount, p.dataUnit),
    validity_days:       p.day,
    price_usd:           p.price,
    currency:            'USD',
    metadata: {
      geography:   group.geography,
      region:      group.region,
      isUnlimited: p.isUnlimited,
      plan:        p.plan,
      withHotspot: p.withHotspot,
    },
  }))
}

export async function listPackages(): Promise<ProviderPackage[]> {
  const all: ProviderPackage[] = []
  let page = 1

  while (true) {
    const res = await request<RoamifyPackagesResponse>(`/api/esim/packages?page=${page}`)
    all.push(...res.data.packages.flatMap(groupToProviderPackages))
    if (!res.pagination.hasNextPage) break
    page++
  }

  return all
}

export async function placeOrder(
  packageId: string,
  quantity = 1,
  referenceId?: string,
): Promise<ProviderOrderResult[]> {
  if (process.env.ROAMIFY_MOCK === 'true') {
    console.log(`[Roamify mock] placeOrder(${packageId} x${quantity} ref=${referenceId})`)
    return mockOrder(packageId, quantity)
  }

  const res = await request<RoamifyOrderResponse>('/api/esim/order/instant', {
    method: 'POST',
    // Roamify docs require at least 60 s for the synchronous instant endpoint
    signal: AbortSignal.timeout(60_000),
    body: JSON.stringify({
      items: [{ packageId, quantity }],
      ...(referenceId ? { referenceId } : {}),
    }),
  })
  return res.data.esims.map(mapEsim)
}

export async function getOrder(providerOrderId: string): Promise<ProviderOrderResult> {
  const res = await request<{ status: string; data: { esim: RoamifyEsimItem } }>(`/api/esim/order/${providerOrderId}`)
  return mapEsim(res.data.esim)
}

// ── Usage ──────────────────────────────────────────────────────────────────

type RoamifyUsageResponse = {
  status: string
  data: {
    allowedData:   number  // MB
    remainingData: number  // MB
  }
}

export type EsimUsage = {
  isUnlimited: boolean
  allowedMb:   number
  remainingMb: number
}

export async function getUsage(iccid: string): Promise<EsimUsage> {
  if (process.env.ROAMIFY_MOCK === 'true') {
    return { isUnlimited: false, allowedMb: 5120, remainingMb: 3072 }
  }
  const res = await request<RoamifyUsageResponse>(
    `/api/esim/usage?iccid=${encodeURIComponent(iccid)}`,
    { signal: AbortSignal.timeout(8_000) },
  )
  return {
    isUnlimited: res.data.allowedData === 0,
    allowedMb:   res.data.allowedData,
    remainingMb: res.data.remainingData,
  }
}
