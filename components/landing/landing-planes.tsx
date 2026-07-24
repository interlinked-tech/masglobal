'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { EsimPackage } from '@/types'

// ── Image maps ────────────────────────────────────────────────────────────────

// Flags directory (already tracked in git, named by country in Spanish)
const FLAG_IMAGES: Record<string, string> = {
  MX: '/images/flags/mexico.jpg',
  US: '/images/flags/estados-unidos.jpg',
  ES: '/images/flags/espana.webp',
  BR: '/images/flags/brasil.jpg',
  FR: '/images/flags/francia.jpg',
  JP: '/images/flags/japon.jpg',
  CO: '/images/flags/colombia.jpg',
  IT: '/images/flags/italia.webp',
  VE: '/images/flags/venezuela.jpg',
  // countries/ for codes not in flags/
  AR: '/images/countries/ar.jpg',
  CA: '/images/countries/ca.webp',
  PE: '/images/countries/pe.webp',
}

const REGION_IMAGES: Record<string, string> = {
  'Africa':            '/images/AFRICA.png',
  'Asia':              '/images/ASIA.png',
  'Australasia':       '/images/OCEANIA.png',
  'Caribbean Islands': '/images/ISLAS DEL CARIBE.png',
  'Europe':            '/images/EUROPA.png',
  'North America':     '/images/AMERICA DEL NORTE.png',
  'Oceania':           '/images/OCEANIA.png',
  'South America':     '/images/AMERICA DEL SUR.png',
}

function pkgFlagSrc(pkg: EsimPackage): string | null {
  for (const c of (pkg.countries ?? [])) {
    const img = FLAG_IMAGES[c] ?? REGION_IMAGES[c]
    if (img) return img
  }
  return null
}

// ── Gradient fallback for cards without a photo ───────────────────────────────
const CARD_COLORS: [string, string][] = [
  ['#141310', '#1e1b17'],
  ['#E9004C', '#d10047'],
  ['#6F7271', '#7d807f'],
  ['#FF6B1A', '#f0a500'],
]

// ── Helpers ───────────────────────────────────────────────────────────────────

const NAME_ES: Record<string, string> = {
  'Mexico': 'México', 'Brazil': 'Brasil', 'Colombia': 'Colombia',
  'Venezuela': 'Venezuela', 'Argentina': 'Argentina', 'Chile': 'Chile', 'Peru': 'Perú',
  'Spain': 'España', 'France': 'Francia', 'Germany': 'Alemania',
  'Italy': 'Italia', 'Portugal': 'Portugal', 'United Kingdom': 'Reino Unido',
  'Netherlands': 'Países Bajos', 'Japan': 'Japón', 'Thailand': 'Tailandia',
  'South Korea': 'Corea del Sur', 'United States': 'Estados Unidos', 'Canada': 'Canadá',
  'Global': 'Global', 'Caribbean': 'Caribe', 'Dominican Republic': 'Rep. Dominicana',
  'Asia': 'Asia', 'Africa': 'África', 'Antilles': 'Antillas', 'Australasia': 'Oceanía',
  'Balkans': 'Balcanes', 'Caribbean Islands': 'Islas del Caribe',
  'Europe': 'Europa', 'Europe Lite': 'Europa Lite', 'Europe Plus': 'Europa Plus',
  'Europe Sprint': 'Europa Sprint', 'Europe & United States': 'Europa y EE.UU.',
  'Mediterranean': 'Mediterráneo', 'Middle East': 'Medio Oriente',
  'North America': 'América del Norte', 'Oceania': 'Oceanía',
  'South America': 'América del Sur', 'Southeast Asia': 'Sudeste Asiático',
}

let _dn: Intl.DisplayNames | null = null
function getDisplayNames(): Intl.DisplayNames | null {
  if (!_dn) { try { _dn = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _dn = null } }
  return _dn
}

function pkgDisplayName(pkg: EsimPackage): string {
  const c = pkg.countries?.[0]
  if (!c) return pkg.name
  if (NAME_ES[c]) return NAME_ES[c]
  if (/^[A-Z]{2}$/.test(c)) {
    const dn = getDisplayNames()
    try { return dn?.of(c) ?? c } catch { return c }
  }
  return NAME_ES[c] ?? c
}

function pkgDataLabel(pkg: EsimPackage): string {
  return pkg.data_gb === 0 ? 'Ilimitado' : `${pkg.data_gb} GB`
}

function pkgHasHotspot(pkg: EsimPackage): boolean {
  return pkg.metadata?.['withHotspot'] === true
}

function findCheapestId(pkgs: EsimPackage[]): string | null {
  if (pkgs.length === 0) return null
  return pkgs.reduce((b, p) => p.price_usd < b.price_usd ? p : b, pkgs[0]).id
}

// ── WifiIcon ─────────────────────────────────────────────────────────────────

function WifiIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
      <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
      <line x1="12" y1="20" x2="12.01" y2="20"/>
    </svg>
  )
}

// ── DestinationCard ───────────────────────────────────────────────────────────

interface CardProps {
  pkg: EsimPackage
  name: string
  colorIndex: number
  href: string
  flagSrc: string | null
  imageHeight: number
}

function DestinationCard({ pkg, name, colorIndex, href, flagSrc, imageHeight }: CardProps) {
  const [c1, c2] = CARD_COLORS[colorIndex % CARD_COLORS.length]
  const hasHotspot = pkgHasHotspot(pkg)

  return (
    <Link href={href} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
      <div
        data-dest-card
        style={{
          background: '#fff',
          borderRadius: 18,
          border: '1.5px solid #E0E0E0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        {/* ── Image section (top ~60%) ── */}
        <div
          style={{
            position: 'relative',
            height: imageHeight,
            flexShrink: 0,
            background: flagSrc
              ? '#141310'
              : `repeating-linear-gradient(115deg,${c1},${c1} 12px,${c2} 12px,${c2} 24px)`,
          }}
        >
          {flagSrc && (
            <Image
              src={flagSrc}
              alt={name}
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              sizes="(max-width:768px) 50vw, 25vw"
            />
          )}
        </div>

        {/* ── Info section (bottom ~40%) ── */}
        <div
          style={{
            padding: '12px 14px 14px',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            {/* Country name */}
            <div
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 700,
                fontSize: 15,
                color: '#141310',
                lineHeight: 1.2,
                marginBottom: 4,
              }}
            >
              {name}
            </div>

            {/* Specs */}
            <div
              style={{
                fontSize: 11.5,
                color: '#6F7271',
                fontFamily: 'var(--font-sans)',
                marginBottom: hasHotspot ? 3 : 0,
              }}
            >
              {pkgDataLabel(pkg)} · {pkg.validity_days} días
            </div>

            {/* Hotspot */}
            {hasHotspot && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 11,
                  color: '#6F7271',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <WifiIcon />
                Hotspot incluido
              </div>
            )}
          </div>

          {/* Price */}
          <div
            style={{
              marginTop: 8,
              fontSize: 12,
              color: '#6F7271',
              fontFamily: 'var(--font-sans)',
            }}
          >
            desde{' '}
            <span
              style={{
                color: '#E9004C',
                fontWeight: 700,
                fontFamily: 'var(--font-bricolage)',
                fontSize: 15,
              }}
            >
              ${pkg.price_usd.toFixed(2)}
            </span>
            {' '}USD
          </div>
        </div>
      </div>
    </Link>
  )
}

// ── Tabs ──────────────────────────────────────────────────────────────────────

const TABS = ['Populares', 'Regional'] as const
type Tab = typeof TABS[number]

interface Props { packages: EsimPackage[]; regionalPackages: EsimPackage[] }

// ── Component ─────────────────────────────────────────────────────────────────

export function LandingPlanes({ packages, regionalPackages }: Props) {
  const [tab, setTab] = useState<Tab>('Populares')

  const isPopular  = tab === 'Populares'
  const filtered   = isPopular ? packages : regionalPackages
  // cheapestId kept for potential future badge; unused in current design
  void findCheapestId(filtered)

  return (
    <div>
      <style>{`
        [data-dest-grid]{grid-template-columns:repeat(4,1fr)}
        @media(max-width:900px){[data-dest-grid]{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:480px){[data-dest-grid]{grid-template-columns:repeat(2,1fr)}}
        [data-dest-card]{transition:transform .15s,box-shadow .15s}
        [data-dest-card]:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(20,19,16,.10)}
      `}</style>

      {/* Tab chips */}
      <div className="flex gap-2 pb-1.5 mb-5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="whitespace-nowrap cursor-pointer transition-all duration-150 text-[13px] font-bold px-[17px] py-[9px] rounded-full"
            style={
              t === tab
                ? { background: '#141310', color: '#fff', border: '1px solid #141310', fontFamily: 'var(--font-sans)' }
                : { background: '#fff', color: '#141310', border: '1px solid #E0E0E0', fontFamily: 'var(--font-sans)' }
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        data-dest-grid
        className="grid"
        style={{ gap: 14, alignItems: 'stretch' }}
      >
        {filtered.map((pkg, i) => (
          <DestinationCard
            key={pkg.id}
            pkg={pkg}
            name={pkgDisplayName(pkg)}
            colorIndex={i}
            href={`/planes?destino=${encodeURIComponent(pkg.countries[0] ?? '')}`}
            flagSrc={pkgFlagSrc(pkg)}
            imageHeight={isPopular ? 148 : 120}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center py-12 text-sm" style={{ color: '#6F7271' }}>
          No hay planes en esta región todavía.
        </p>
      )}
    </div>
  )
}
