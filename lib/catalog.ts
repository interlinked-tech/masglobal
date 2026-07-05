import type { PackageVariant } from '@/types'

export const ALLOWED_DAYS = [3, 7, 15, 20, 30, 60, 90, 365]

// Exact whitelist of allowed data sizes per duration.
// Only these combinations are shown — no substitutions for missing sizes.
const VALID_DATA_GB: Record<number, number[]> = {
  3:   [1, 3, 5],
  7:   [3, 5, 10],
  15:  [5, 10, 20],
  20:  [5, 15, 30],
  30:  [5, 10, 20, 50],
  60:  [25],
  90:  [500],
  365: [15],
}

// No unlimited (data_gb = 0) packages exist for 365 days in Roamify's catalog.
const NO_UNLIMITED = new Set([365])

export function isAllowedPackage(validity_days: number, data_gb: number): boolean {
  if (data_gb === 0) return !NO_UNLIMITED.has(validity_days)
  return VALID_DATA_GB[validity_days]?.includes(data_gb) ?? false
}

// Exclude packages whose country list contains a non-standard abbreviation code:
// Roamify internal grouping abbreviations: 3-4 uppercase letters (AUA, CNA, CNMA…).
// Valid ISO 3166-1 alpha-2 codes (MX, US, GB…) are exactly 2 letters and pass through.
const ABBR_CODE = /^[A-Z]{3,4}$/
// ISO 3166-2 subdivision codes (GB-SCT, US-CA…): "CC-SUB" — never valid as a country filter.
const SUBDIV_CODE = /^[A-Z]{2}-[A-Z]{2,4}$/
export function hasValidCountries(countries: string[]): boolean {
  return countries.every(c => !ABBR_CODE.test(c) && !SUBDIV_CODE.test(c))
}

// Roamify uses full region/world names for multi-country bundles instead of ISO codes.
// These sets are used to detect geography type at runtime (metadata.geography is always null
// because update_prices_v2.py overwrites metadata with only pricing fields).
export const REGIONAL_VALUES = new Set([
  'Africa', 'Antilles', 'Asia', 'Asia Lite', 'Asia One Year', 'Asia Sprint',
  'Australasia', 'Balkans', 'Caribbean Islands', 'Europe', 'Europe & United States',
  'Europe Lite', 'Europe Plus', 'Europe Sprint', 'Mediterranean', 'Middle East',
  'North America', 'Oceania', 'South America', 'Southeast Asia',
  'Southeast Asia 4 Countries', 'Southeast Asia Premium',
  'Walk the line - North America', 'Walk the line - South America',
])

export const GLOBAL_VALUES = new Set([
  'Global', 'Global One Year', 'Global Plus', 'Global Sprint', 'Safari Dream',
])

export function detectGeography(countries: string[]): { geo: string; rgn: string } {
  for (const c of countries) {
    if (GLOBAL_VALUES.has(c)) return { geo: 'global', rgn: '' }
    if (REGIONAL_VALUES.has(c)) return { geo: 'regional', rgn: c }
  }
  return { geo: 'local', rgn: '' }
}

// Per destination, keep only the cheapest package per (validity_days, data_gb) combo.
// isAllowedPackage whitelist ensures only valid (duration, size) pairs reach this function.
export function deduplicatePackages(packages: PackageVariant[]): PackageVariant[] {
  const best = new Map<string, PackageVariant>()
  for (const pkg of packages) {
    const key      = `${pkg.validity_days}:${pkg.data_gb}`
    const existing = best.get(key)
    if (!existing || pkg.price_usd < existing.price_usd) best.set(key, pkg)
  }
  return [...best.values()].sort((a, b) =>
    a.validity_days - b.validity_days || a.data_gb - b.data_gb
  )
}
