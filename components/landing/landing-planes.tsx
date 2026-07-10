'use client'
import { useState } from 'react'
import Link from 'next/link'
import type { EsimPackage } from '@/types'

// ── Color palette cycling through cards ───────────────────────────────────────
// [primary stripe, secondary stripe] — matches design reference exactly
const CARD_COLORS: [string, string][] = [
  ['#1B1F3B', '#262b4a'],  // navy
  ['#E9004C', '#d10047'],  // magenta
  ['#6F7271', '#7d807f'],  // gray
  ['#FFB100', '#f0a500'],  // gold
]

// ── Helpers ───────────────────────────────────────────────────────────────────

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
  'Asia': 'Asia', 'Africa': 'África', 'Antilles': 'Antillas', 'Australasia': 'Oceanía',
  'Balkans': 'Balcanes', 'Caribbean Islands': 'Islas del Caribe',
  'Europe Lite': 'Europa Lite', 'Europe Plus': 'Europa Plus', 'Europe Sprint': 'Europa Sprint',
  'Europe & United States': 'Europa y EE.UU.',
  'Mediterranean': 'Mediterráneo', 'Middle East': 'Medio Oriente',
  'North America': 'América del Norte', 'Oceania': 'Oceanía',
  'South America': 'América del Sur', 'Southeast Asia': 'Sudeste Asiático',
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
  if (/^[A-Z]{2}$/.test(c[0])) return flagEmoji(c[0])
  return '🌍'
}

function pkgDisplayName(pkg: EsimPackage): string {
  const c = pkg.countries?.[0]
  if (!c) return pkg.name
  if (NAME_ES[c]) return NAME_ES[c]
  if (/^[A-Z]{2}$/.test(c)) {
    const dn = getDisplayNames()
    try { return dn?.of(c) ?? c } catch { return c }
  }
  return c
}

function assignTopBadge(pkgs: EsimPackage[]): Set<string> {
  if (pkgs.length === 0) return new Set()
  const cheapest = pkgs.reduce((b, p) => p.price_usd < b.price_usd ? p : b, pkgs[0])
  return new Set([cheapest.id])
}

// ── StripedDestinationCard ────────────────────────────────────────────────────

interface CardProps {
  name: string
  flag: string
  price?: number
  isPopular?: boolean
  colorIndex: number
  height: number
  href: string
}

function StripedDestinationCard({ name, flag, price, isPopular, colorIndex, height, href }: CardProps) {
  const [c1, c2] = CARD_COLORS[colorIndex % CARD_COLORS.length]
  const isGold = colorIndex % CARD_COLORS.length === 3
  // On popular cards text is always white; on regional, gold background gets navy text
  const nameColor = (price !== undefined || !isGold) ? '#fff' : '#1B1F3B'

  return (
    <Link href={href} className="block no-underline group">
      <div
        className="relative overflow-hidden transition-transform duration-150 group-hover:-translate-y-0.5"
        style={{
          borderRadius: 16,
          height,
          background: `repeating-linear-gradient(115deg,${c1},${c1} 12px,${c2} 12px,${c2} 24px)`,
        }}
      >
        {/* Dark overlay for text legibility */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.70))',
          }}
        />

        {/* POPULAR badge */}
        {isPopular && (
          <span
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: '#FFB100',
              color: '#1B1F3B',
              fontSize: 10,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 10,
              fontFamily: 'var(--font-bricolage)',
              letterSpacing: '.04em',
              zIndex: 2,
            }}
          >
            POPULAR
          </span>
        )}

        {/* Bottom text */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '10px 13px',
            zIndex: 1,
          }}
        >
          <div
            style={{
              color: nameColor,
              fontSize: 15,
              fontWeight: 600,
              fontFamily: 'var(--font-bricolage)',
              marginBottom: price !== undefined ? 4 : 0,
              textShadow: '0 1px 4px rgba(0,0,0,.35)',
            }}
          >
            {flag} {name}
          </div>
          {price !== undefined && (
            <div
              style={{
                color: '#FFB100',
                fontSize: 13,
                fontWeight: 700,
                fontFamily: 'var(--font-bricolage)',
              }}
            >
              desde ${price.toFixed(2)} USD
            </div>
          )}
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

  const isPopular = tab === 'Populares'
  const filtered  = isPopular ? packages : regionalPackages
  const topBadges = assignTopBadge(filtered)

  return (
    <div>
      <style>{`
        [data-dest-grid]{grid-template-columns:repeat(4,1fr)}
        @media(max-width:768px){[data-dest-grid]{grid-template-columns:repeat(2,1fr)}}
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
                ? { background: '#1B1F3B', color: '#fff', border: '1px solid #1B1F3B', fontFamily: 'var(--font-sans)' }
                : { background: '#fff',    color: '#1B1F3B', border: '1px solid #E0E0E0', fontFamily: 'var(--font-sans)' }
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
        style={{ gap: isPopular ? 18 : 16 }}
      >
        {filtered.map((pkg, i) => (
          <StripedDestinationCard
            key={pkg.id}
            name={pkgDisplayName(pkg)}
            flag={pkgFlag(pkg)}
            price={isPopular ? pkg.price_usd : undefined}
            isPopular={isPopular && topBadges.has(pkg.id)}
            colorIndex={i}
            height={isPopular ? 180 : 130}
            href={`/planes?destino=${encodeURIComponent(pkg.countries[0] ?? '')}`}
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
