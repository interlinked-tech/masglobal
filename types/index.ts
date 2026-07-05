export type OrderStatus = 'pending' | 'paid' | 'fulfilled' | 'failed' | 'cancelled' | 'refunded'
export type EsimStatus = 'active' | 'inactive' | 'expired' | 'used' | 'cancelled'
export type ReferralBalanceStatus = 'pending' | 'paid'

// Roamify provider-side order states (distinct from our internal OrderStatus)
export type RoamifyOrderStatus =
  | 'PENDING'
  | 'COMPLETED'
  | 'READY'
  | 'ARCHIVED'
  | 'CANCELLED'
  | 'REFUNDED'
  | 'REQUIRE_ACTION'

export interface User {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  avatar_url: string | null
  referral_code: string | null
  created_at: string
  updated_at: string
}

export interface EsimPackage {
  id: string
  provider: string
  provider_package_id: string
  name: string
  description: string | null
  countries: string[]
  regions: string[]
  data_gb: number
  validity_days: number
  price_usd: number
  currency: string
  is_active: boolean
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string | null
  guest_email: string | null
  guest_phone: string | null
  whatsapp_optin: boolean
  status: OrderStatus
  total_usd: number
  currency: string
  stripe_payment_intent_id: string | null
  stripe_session_id: string | null
  referral_link_id: string | null
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  package_id: string
  quantity: number
  unit_price_usd: number
  provider: string
  provider_order_id: string | null
  created_at: string
}

export interface Esim {
  id: string
  order_item_id: string
  iccid: string
  qr_url: string | null
  qr_data: string | null
  ios_quick_install: string | null
  android_quick_install: string | null
  status: EsimStatus
  activated_at: string | null
  expires_at: string | null
  provider: string
  provider_esim_id: string | null
  metadata: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface ReferralLink {
  id: string
  slug: string
  owner_user_id: string
  commission_pct: number
  is_active: boolean
  click_count: number
  created_at: string
  updated_at: string
}

export interface Referral {
  id: string
  link_id: string
  referred_user_id: string | null
  converted_order_id: string | null
  commission_amount: number | null
  status: ReferralBalanceStatus
  created_at: string
  updated_at: string
}

export interface ReferralBalance {
  id: string
  user_id: string
  pending: number
  paid: number
  updated_at: string
}

export interface PackageVariant {
  id: string
  name: string
  countries: string[]
  data_gb: number
  validity_days: number
  price_usd: number
  currency: string
  metadata: Record<string, unknown> | null
}

export interface DestinationGroup {
  key: string
  geography: string
  countries: string[]
  region: string
  minPrice: number
  hasHotspot: boolean
  packages: PackageVariant[]
}

export interface CompetitorPrice {
  id: string
  competitor_name: string
  package_name: string
  countries: string[]
  data_gb: number
  validity_days: number
  price_usd: number
  currency: string
  scraped_at: string
  created_at: string
}

// Provider-agnostic eSIM provisioning types
export interface ProviderPackage {
  provider_package_id: string
  name: string
  description: string | null
  countries: string[]
  data_gb: number
  validity_days: number
  price_usd: number
  currency: string
  metadata?: Record<string, unknown>
}

export interface ProviderOrderResult {
  provider_order_id:    string
  iccid:                string
  lpa_code:             string | null
  qr_url:               string | null
  qr_data:              string | null
  ios_quick_install:    string | null
  android_quick_install: string | null
  status:               EsimStatus
  expires_at:           string | null
  metadata?:            Record<string, unknown>
}
