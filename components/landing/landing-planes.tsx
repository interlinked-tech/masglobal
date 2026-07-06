'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { EsimPackage } from '@/types'

// ── Image maps ─────────────────────────────────────────────────────────────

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
  'Latin America':     '#1B1F3B',
  'North America':     '#1a3d6e',
  'South America':     '#1f5c3a',
  'Europe':            '#1B1F3B',
  'Asia':              '#2a1f3b',
  'Middle East':       '#2a3b4a',
  'Caribbean':         '#1a4a5c',
  'Caribbean Islands': '#1a4a5c',
  'Africa':            '#4a2a10',
  'Oceania':           '#1a4a5c',
  'Global':            '#1B1F3B',
}

// ── Helpers ────────────────────────────────────────────────────────────────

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

function pkgTint(pkg: EsimPackage): string {
  const r = pkg.regions?.[0] ?? (pkg.metadata?.region as string | undefined) ?? pkg.countries?.[0]
  return (r && REGION_TINTS[r]) ?? '#1B1F3B'
}

function pkgRegionImg(pkg: EsimPackage): string | null {
  const r = pkg.regions?.[0] ?? (pkg.metadata?.region as string | undefined) ?? pkg.countries?.[0]
  return (r && REGION_IMAGES[r]) ?? null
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

// ── Badge logic ────────────────────────────────────────────────────────────

function assignTopBadge(pkgs: EsimPackage[]): Set<string> {
  if (pkgs.length === 0) return new Set()
  const cheapest = pkgs.reduce((b, p) => p.price_usd < b.price_usd ? p : b, pkgs[0])
  return new Set([cheapest.id])
}

// ── Tabs ───────────────────────────────────────────────────────────────────

const TABS = ['Populares', 'Regional'] as const
type Tab = typeof TABS[number]

interface Props { packages: EsimPackage[]; regionalPackages: EsimPackage[] }

// ── Component ──────────────────────────────────────────────────────────────

export function LandingPlanes({ packages, regionalPackages }: Props) {
  const [tab, setTab] = useState<Tab>('Populares')

  const isPopular  = tab === 'Populares'
  const filtered   = isPopular ? packages : regionalPackages
  const topBadges  = assignTopBadge(filtered)

  return (
    <div>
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

      {/* Plan grid */}
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}
      >
        {filtered.map(pkg => {
          const tint      = pkgTint(pkg)
          const name      = pkgDisplayName(pkg)
          const flagImg   = pkg.countries[0] ? FLAG_IMAGES[pkg.countries[0]] : undefined
          const regionImg = pkgRegionImg(pkg)
          const isTop     = topBadges.has(pkg.id)
          const destParam = encodeURIComponent(pkg.countries[0] ?? '')
          const cardH     = isPopular
            ? 'clamp(150px,18vw,196px)'
            : 'clamp(90px,11vw,128px)'

          return (
            <Link
              key={pkg.id}
              href={`/planes?destino=${destParam}`}
              className="block no-underline group"
            >
              <div
                className="relative overflow-hidden transition-transform duration-150 group-hover:-translate-y-0.5"
                style={{
                  borderRadius: 14,
                  height: cardH,
                  background: tint,
                }}
              >
                {/* Real photo if available */}
                {flagImg ? (
                  <Image
                    src={flagImg.src}
                    alt={flagImg.alt}
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    sizes="(max-width:640px) 50vw, 25vw"
                  />
                ) : regionImg ? (
                  <Image
                    src={regionImg}
                    alt={name}
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    sizes="(max-width:640px) 50vw, 25vw"
                  />
                ) : (
                  /* Diagonal texture for placeholders */
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,.07) 0 2px, transparent 2px 11px)',
                    }}
                  />
                )}

                {/* Gradient overlay for text legibility */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 35%, rgba(0,0,0,0.72))',
                  }}
                />

                {/* POPULAR badge — top card only */}
                {isTop && isPopular && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      background: '#FFB100',
                      color: '#1B1F3B',
                      fontSize: 10,
                      fontWeight: 800,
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

                {/* Text at bottom */}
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
                      color: '#fff',
                      fontSize: isPopular ? 15 : 13.5,
                      fontWeight: 600,
                      fontFamily: 'var(--font-bricolage)',
                      marginBottom: isPopular ? 4 : 0,
                      textShadow: '0 1px 4px rgba(0,0,0,.35)',
                    }}
                  >
                    {pkgFlag(pkg)} {name}
                  </div>
                  {isPopular && (
                    <div
                      style={{
                        color: '#FFB100',
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      desde ${pkg.price_usd.toFixed(2)} USD
                    </div>
                  )}
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center py-12 text-sm" style={{ color: '#6F7271' }}>
          No hay planes en esta región todavía.
        </p>
      )}
    </div>
  )
}
