'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { EsimPackage } from '@/types'

const FLAG_IMAGES: Record<string, { src: string; alt: string }> = {
  MX: { src: '/images/flags/mexico.jpg',        alt: 'Bandera de México' },
  US: { src: '/images/flags/estados-unidos.jpg', alt: 'Bandera de Estados Unidos' },
  ES: { src: '/images/flags/espana.webp',        alt: 'Bandera de España' },
  BR: { src: '/images/flags/brasil.jpg',         alt: 'Bandera de Brasil' },
  FR: { src: '/images/flags/francia.jpg',        alt: 'Bandera de Francia' },
  JP: { src: '/images/flags/japon.jpg',          alt: 'Bandera de Japón' },
  CO: { src: '/images/flags/colombia.jpg',       alt: 'Bandera de Colombia' },
  IT: { src: '/images/flags/italia.webp',        alt: 'Bandera de Italia' },
}

// ── Helpers ────────────────────────────────────────────────────────────────

const REGION_IMAGES: Record<string, string> = {
  'Africa':            '/images/AFRICA.png',
  'North America':     '/images/AMERICA DEL NORTE.png',
  'South America':     '/images/AMERICA DEL SUR.png',
  'Asia':              '/images/ASIA.png',
  'Europe':            '/images/EUROPA.png',
  'Caribbean Islands': '/images/ISLAS DEL CARIBE.png',
  'Australasia':       '/images/OCEANIA.png',
  'Oceania':           '/images/OCEANIA.png',
}

const REGION_TINTS: Record<string, string> = {
  'Latin America':     '#2f6f4e',
  'North America':     '#1a6e7e',
  'South America':     '#357a55',
  'Europe':            '#0d3b54',
  'Asia':              '#134b66',
  'Middle East':       '#2a4a5c',
  'Caribbean':         '#1f8a9e',
  'Caribbean Islands': '#1f8a9e',
  'Africa':            '#5c3d1e',
  'Oceania':           '#1a5c6e',
  'Global':            '#2a4a5c',
}

const NAME_ES: Record<string, string> = {
  'Mexico': 'México', 'Brazil': 'Brasil', 'Colombia': 'Colombia',
  'Venezuela': 'Venezuela', 'Argentina': 'Argentina', 'Chile': 'Chile', 'Peru': 'Perú',
  'Europe': 'Europa', 'Spain': 'España', 'France': 'Francia',
  'Germany': 'Alemania', 'Italy': 'Italia', 'Portugal': 'Portugal',
  'United Kingdom': 'Reino Unido', 'Netherlands': 'Países Bajos',
  'Japan': 'Japón', 'Thailand': 'Tailandia', 'South Korea': 'Corea del Sur',
  'United States': 'Estados Unidos', 'Canada': 'Canadá',
  'Global': 'Global', 'Caribbean': 'Caribe',
  'Dominican Republic': 'Rep. Dominicana',
  // Regional bundles
  'Asia': 'Asia', 'Africa': 'África', 'Antilles': 'Antillas', 'Australasia': 'Oceanía',
  'Balkans': 'Balcanes', 'Caribbean Islands': 'Islas del Caribe',
  'Europe Lite': 'Europa Lite', 'Europe Plus': 'Europa Plus', 'Europe Sprint': 'Europa Sprint',
  'Europe & United States': 'Europa y EE.UU.',
  'Mediterranean': 'Mediterráneo', 'Middle East': 'Medio Oriente',
  'North America': 'América del Norte', 'Oceania': 'Oceanía',
  'South America': 'América del Sur', 'Southeast Asia': 'Sudeste Asiático',
}

function HotspotIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="17" r="1.5" fill="currentColor" />
      <path d="M8.5 13.5a5 5 0 017 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 10a9.5 9.5 0 0114 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

let _dn: Intl.DisplayNames | null = null
function getDisplayNames(): Intl.DisplayNames | null {
  if (!_dn) { try { _dn = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _dn = null } }
  return _dn
}

function flagEmoji(code: string): string {
  return [...code.toUpperCase()].map(c =>
    String.fromCodePoint(0x1F1E0 + c.charCodeAt(0) - 0x41)
  ).join('')
}

function pkgFlag(pkg: EsimPackage): string {
  const c = pkg.countries
  if (!c || c.length === 0) return '🌍'
  // Only generate a regional flag emoji for 2-letter ISO codes
  if (/^[A-Z]{2}$/.test(c[0])) return flagEmoji(c[0])
  return '🌍'
}

function pkgTint(pkg: EsimPackage): string {
  const r = pkg.regions?.[0] ?? (pkg.metadata?.region as string | undefined) ?? pkg.countries?.[0]
  return (r && REGION_TINTS[r]) ?? '#1a6e7e'
}

function pkgRegionImg(pkg: EsimPackage): string | null {
  const r = pkg.regions?.[0] ?? (pkg.metadata?.region as string | undefined) ?? pkg.countries?.[0]
  return (r && REGION_IMAGES[r]) ?? null
}

function pkgDisplayName(pkg: EsimPackage): string {
  const c = pkg.countries?.[0]
  if (!c) return pkg.name
  // Regional / global bundles: use lookup table
  if (NAME_ES[c]) return NAME_ES[c]
  // Local single-country: resolve ISO alpha-2 to Spanish name
  if (/^[A-Z]{2}$/.test(c)) {
    const dn = getDisplayNames()
    try { return dn?.of(c) ?? c } catch { return c }
  }
  return c
}

function pkgDetail(pkg: EsimPackage): string {
  const data = pkg.data_gb === 0 ? 'Ilimitado' : `${pkg.data_gb} GB`
  const days = `${pkg.validity_days} días`
  const multi = pkg.countries.length > 5 ? ` · ${pkg.countries.length} países` : ''
  return `${data} · ${days}${multi}`
}

function pkgInTabs(pkg: EsimPackage): string[] {
  const tabs: string[] = []
  const regions = pkg.regions ?? []
  if (regions.some(r => /latin|carib|north america|south america/i.test(r))) tabs.push('América')
  if (regions.some(r => /europe/i.test(r))) tabs.push('Europa')
  if (regions.some(r => /asia|middle east|oceania/i.test(r))) tabs.push('Asia')
  if (regions.some(r => /global/i.test(r))) tabs.push('América', 'Europa', 'Asia')
  return tabs
}

type Badge = 'top' | 'pop' | 'valor'

const BADGE_STYLES: Record<Badge, { text: string; fg: string; bg: string; border: string }> = {
  top:   { text: '★ Top ventas', fg: '#0d3b54', bg: '#d3f00a', border: '2px solid #f9100c' },
  pop:   { text: 'Popular',      fg: '#fff',    bg: '#f9100c', border: '1.5px solid #ecdcc2' },
  valor: { text: 'Mejor valor',  fg: '#fff',    bg: '#2f6f4e', border: '2px solid #2f6f4e' },
}

function assignBadges(pkgs: EsimPackage[]): (EsimPackage & { badge?: Badge })[] {
  if (pkgs.length < 2) return pkgs
  const cheapestIdx = pkgs.reduce((b, p, i) => p.price_usd < pkgs[b].price_usd ? i : b, 0)
  const bestValueIdx = pkgs.reduce((b, p, i) => {
    const ratioI = p.data_gb === 0 ? 999 : p.data_gb / p.price_usd
    const ratioB = pkgs[b].data_gb === 0 ? 999 : pkgs[b].data_gb / pkgs[b].price_usd
    return ratioI > ratioB ? i : b
  }, 0)
  return pkgs.map((p, i) => ({
    ...p,
    badge: i === cheapestIdx ? 'top' as Badge
         : i === bestValueIdx && bestValueIdx !== cheapestIdx ? 'valor' as Badge
         : i === 1 && pkgs.length > 3 ? 'pop' as Badge
         : undefined,
  }))
}

const TABS = ['Populares', 'Regional'] as const
type Tab = typeof TABS[number]

interface Props { packages: EsimPackage[]; regionalPackages: EsimPackage[] }

export function LandingPlanes({ packages, regionalPackages }: Props) {
  const [tab, setTab] = useState<Tab>('Populares')

  const filtered = tab === 'Regional' ? regionalPackages : packages

  return (
    <div>
      {/* Tab chips */}
      <div
        className="flex gap-2 pb-1.5 mb-5 overflow-x-auto"
        style={{ scrollbarWidth: 'none' }}
      >
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="whitespace-nowrap cursor-pointer transition-all duration-150 text-[13px] font-bold px-[17px] py-[9px] rounded-full"
            style={
              t === tab
                ? { background: '#0d3b54', color: '#fff', border: '1px solid #0d3b54', fontFamily: 'var(--font-sans)' }
                : { background: '#fff', color: '#0d3b54', border: '1px solid #ecdcc2', fontFamily: 'var(--font-sans)' }
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* Plan grid */}
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}
      >
        {filtered.map(pkg => {
          const tint = pkgTint(pkg)
          const name = pkgDisplayName(pkg)
          const flagImg = pkg.countries[0] ? FLAG_IMAGES[pkg.countries[0]] : undefined
          const regionImg = pkgRegionImg(pkg)

          const destParam = encodeURIComponent(pkg.countries[0] ?? '')

          return (
            <Link
              key={pkg.id}
              href={`/planes?destino=${destParam}`}
              className="block no-underline group"
            >
              <div
                className="relative overflow-hidden h-full transition-transform duration-150 group-hover:-translate-y-0.5"
                style={{
                  borderRadius: 20,
                  background: '#fff',
                  border: '1.5px solid #ecdcc2',
                  boxShadow: '0 10px 24px -16px rgba(13,59,84,.4)',
                }}
              >
                {/* Flag image */}
                <div
                  className="relative overflow-hidden"
                  style={{ height: 'clamp(100px,12vw,150px)', background: tint }}
                >
                  {flagImg ? (
                    <Image
                      src={flagImg.src}
                      alt={flagImg.alt}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center center' }}
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  ) : regionImg ? (
                    <Image
                      src={regionImg}
                      alt={name}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center center' }}
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.10) 0 2px, transparent 2px 11px)' }}
                    />
                  )}
                  {/* 5% Raíz badge */}
                  <div style={{
                    position: 'absolute', top: 8, right: 8, zIndex: 2,
                    width: 50, height: 50, borderRadius: '50%',
                    background: '#2f6f4e', border: '3px solid #fff',
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center',
                    transform: 'rotate(8deg)',
                    boxShadow: '0 4px 14px -3px rgba(47,111,78,.7)',
                  }}>
                    <span style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 19, color: '#d3f00a', lineHeight: 1 }}>5%</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, color: '#fff', letterSpacing: '.05em', textTransform: 'uppercase', marginTop: 2 }}>a Raíz</span>
                  </div>
                </div>

                {/* Card body */}
                <div className="px-[14px] pt-[13px] pb-[15px]">
                  <div
                    className="font-bold leading-tight"
                    style={{
                      fontFamily: 'var(--font-bricolage)',
                      fontSize: 'clamp(16px,1.5vw,19px)',
                      color: '#0d3b54',
                    }}
                  >
                    {name}
                  </div>
                  <div className="mt-0.5 text-[11.5px]" style={{ color: '#7a8890' }}>
                    {pkgDetail(pkg)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6, fontSize: 11, color: '#1c6b3f', fontFamily: 'var(--font-sans)' }}>
                    <HotspotIcon />
                    Hotspot incluido
                  </div>
                  <div className="mt-[9px]">
                    <span className="text-[10px]" style={{ color: '#9aa6ac' }}>desde </span>
                    <span
                      className="font-bold"
                      style={{
                        fontFamily: 'var(--font-bricolage)',
                        fontSize: 'clamp(19px,2vw,24px)',
                        color: '#f9100c',
                      }}
                    >
                      ${pkg.price_usd.toFixed(2)}
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontWeight: 500,
                      fontSize: 10, color: '#a08a6a',
                      letterSpacing: '.08em', marginLeft: 4, verticalAlign: 'middle',
                    }}>USD</span>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center py-12 text-sm" style={{ color: '#7a8890' }}>
          No hay planes en esta región todavía.
        </p>
      )}
    </div>
  )
}
