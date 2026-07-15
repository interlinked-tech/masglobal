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

const COUNTRY_ES_SSR: Record<string, string> = {
  AD: 'Andorra', AE: 'Emiratos Árabes Unidos', AF: 'Afganistán', AG: 'Antigua y Barbuda',
  AL: 'Albania', AM: 'Armenia', AO: 'Angola', AR: 'Argentina', AT: 'Austria',
  AU: 'Australia', AZ: 'Azerbaiyán', BA: 'Bosnia y Herzegovina', BB: 'Barbados',
  BD: 'Bangladesh', BE: 'Bélgica', BF: 'Burkina Faso', BG: 'Bulgaria', BH: 'Baréin',
  BI: 'Burundi', BJ: 'Benín', BN: 'Brunéi', BO: 'Bolivia', BR: 'Brasil',
  BS: 'Bahamas', BT: 'Bután', BW: 'Botsuana', BY: 'Bielorrusia', BZ: 'Belice',
  CA: 'Canadá', CD: 'Congo', CF: 'Rep. Centroafricana', CG: 'Congo', CH: 'Suiza',
  CI: 'Costa de Marfil', CL: 'Chile', CM: 'Camerún', CN: 'China', CO: 'Colombia',
  CR: 'Costa Rica', CU: 'Cuba', CV: 'Cabo Verde', CY: 'Chipre', CZ: 'Chequia',
  DE: 'Alemania', DJ: 'Yibuti', DK: 'Dinamarca', DM: 'Dominica',
  DO: 'República Dominicana', DZ: 'Argelia', EC: 'Ecuador', EE: 'Estonia',
  EG: 'Egipto', ER: 'Eritrea', ES: 'España', ET: 'Etiopía', FI: 'Finlandia',
  FJ: 'Fiyi', FR: 'Francia', GA: 'Gabón', GB: 'Reino Unido', GD: 'Granada',
  GE: 'Georgia', GH: 'Ghana', GM: 'Gambia', GN: 'Guinea', GQ: 'Guinea Ecuatorial',
  GR: 'Grecia', GT: 'Guatemala', GW: 'Guinea-Bisáu', GY: 'Guyana', HN: 'Honduras',
  HR: 'Croacia', HT: 'Haití', HU: 'Hungría', ID: 'Indonesia', IE: 'Irlanda',
  IL: 'Israel', IN: 'India', IQ: 'Irak', IR: 'Irán', IS: 'Islandia', IT: 'Italia',
  JM: 'Jamaica', JO: 'Jordania', JP: 'Japón', KE: 'Kenia', KG: 'Kirguistán',
  KH: 'Camboya', KI: 'Kiribati', KM: 'Comoras', KN: 'San Cristóbal y Nieves',
  KP: 'Corea del Norte', KR: 'Corea del Sur', KW: 'Kuwait', KZ: 'Kazajistán',
  LA: 'Laos', LB: 'Líbano', LC: 'Santa Lucía', LI: 'Liechtenstein', LK: 'Sri Lanka',
  LR: 'Liberia', LS: 'Lesoto', LT: 'Lituania', LU: 'Luxemburgo', LV: 'Letonia',
  LY: 'Libia', MA: 'Marruecos', MC: 'Mónaco', MD: 'Moldavia', ME: 'Montenegro',
  MG: 'Madagascar', MH: 'Islas Marshall', MK: 'Macedonia del Norte', ML: 'Mali',
  MM: 'Myanmar', MN: 'Mongolia', MR: 'Mauritania', MT: 'Malta', MU: 'Mauricio',
  MV: 'Maldivas', MW: 'Malaui', MX: 'México', MY: 'Malasia', MZ: 'Mozambique',
  NA: 'Namibia', NE: 'Níger', NG: 'Nigeria', NI: 'Nicaragua', NL: 'Países Bajos',
  NO: 'Noruega', NP: 'Nepal', NR: 'Nauru', NZ: 'Nueva Zelanda', OM: 'Omán',
  PA: 'Panamá', PE: 'Perú', PG: 'Papúa Nueva Guinea', PH: 'Filipinas', PK: 'Pakistán',
  PL: 'Polonia', PT: 'Portugal', PW: 'Palaos', PY: 'Paraguay', QA: 'Catar',
  RO: 'Rumanía', RS: 'Serbia', RU: 'Rusia', RW: 'Ruanda',
  SA: 'Arabia Saudita', SB: 'Islas Salomón', SC: 'Seychelles', SD: 'Sudán',
  SE: 'Suecia', SG: 'Singapur', SI: 'Eslovenia', SK: 'Eslovaquia', SL: 'Sierra Leona',
  SM: 'San Marino', SN: 'Senegal', SO: 'Somalia', SR: 'Surinam', SS: 'Sudán del Sur',
  ST: 'Santo Tomé y Príncipe', SV: 'El Salvador', SY: 'Siria', SZ: 'Suazilandia',
  TD: 'Chad', TG: 'Togo', TH: 'Tailandia', TJ: 'Tayikistán', TL: 'Timor Oriental',
  TM: 'Turkmenistán', TN: 'Túnez', TO: 'Tonga', TR: 'Turquía', TT: 'Trinidad y Tobago',
  TV: 'Tuvalu', TZ: 'Tanzania', UA: 'Ucrania', UG: 'Uganda', US: 'Estados Unidos',
  UY: 'Uruguay', UZ: 'Uzbekistán', VA: 'Vaticano', VC: 'San Vicente y las Granadinas',
  VE: 'Venezuela', VN: 'Vietnam', VU: 'Vanuatu', WS: 'Samoa',
  YE: 'Yemen', ZA: 'Sudáfrica', ZM: 'Zambia', ZW: 'Zimbabue',
}

let _ssrDn: Intl.DisplayNames | null = null
function ssrLabel(dest: DestinationGroup): string {
  if (dest.geography === 'global')   return 'Todo el mundo'
  if (dest.geography === 'regional') return REGION_ES_SSR[dest.region] ?? dest.region
  if (dest.countries.length === 1) {
    const code = dest.countries[0]
    if (COUNTRY_ES_SSR[code]) return COUNTRY_ES_SSR[code]
    if (!_ssrDn) try { _ssrDn = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _ssrDn = null }
    try { return _ssrDn?.of(code) ?? code } catch { return code }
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
