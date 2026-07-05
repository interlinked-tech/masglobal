'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/hooks/use-cart'
import type { EsimPackage } from '@/types'

const REGION_ES: Record<string, string> = {
  Africa:              'África',
  Asia:                'Asia',
  'Caribbean Islands': 'Islas del Caribe',
  Europe:              'Europa',
  Global:              'Todo el mundo',
  'Middle East':       'Medio Oriente',
  'North America':     'América del Norte',
  Oceania:             'Oceanía',
  'South America':     'América del Sur',
  'Southeast Asia':    'Sudeste Asiático',
}

let _names: Intl.DisplayNames | null = null
function esCountryName(code: string): string {
  if (!code || !/^[A-Za-z]{2,3}$/.test(code)) return code
  if (!_names) {
    try { _names = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _names = null }
  }
  try { return _names?.of(code) ?? code } catch { return code }
}

function destinationLabel(pkg: EsimPackage): string {
  const meta = pkg.metadata as Record<string, string> | null
  const geo  = meta?.geography
  if (geo === 'local' && pkg.countries.length === 1) return esCountryName(pkg.countries[0])
  if (geo === 'global') return 'Todo el mundo'
  return REGION_ES[meta?.region ?? ''] ?? meta?.region ?? ''
}

function flagEmojis(pkg: EsimPackage): string {
  const meta = pkg.metadata as Record<string, string> | null
  if (meta?.geography !== 'local') return ''
  const valid = pkg.countries.filter(c => /^[A-Z]{2}$/i.test(c))
  return valid.slice(0, 4)
    .map(c => c.toUpperCase().replace(/./g, ch => String.fromCodePoint(ch.charCodeAt(0) + 127397)))
    .join('')
}

function typeLabel(pkg: EsimPackage): string {
  return pkg.data_gb === 0 ? 'Datos ilimitados' : `${pkg.data_gb} GB`
}

function durationLabel(days: number): string {
  return days === 1 ? '1 día' : `${days} días`
}

function CartIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function HotspotIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="17" r="1.5" fill="currentColor" />
      <path d="M8.5 13.5a5 5 0 017 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 10a9.5 9.5 0 0114 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function PackageCard({ pkg }: { pkg: EsimPackage }) {
  const { addItem, open } = useCart()
  const [hovered, setHovered] = useState(false)

  const meta        = pkg.metadata as Record<string, unknown> | null
  const destination = destinationLabel(pkg)
  const flags       = flagEmojis(pkg)

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault()
    addItem(pkg)
    open()
  }

  return (
    <Link href={`/planes/${pkg.id}`} style={{ display: 'block', textDecoration: 'none', height: '100%' }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: '#fff',
          border: `1.5px solid ${hovered ? '#d4c4aa' : '#ecdcc2'}`,
          borderRadius: 20,
          padding: 'clamp(14px,1.8vw,20px)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          boxSizing: 'border-box',
          boxShadow: hovered ? '0 4px 18px -4px rgba(13,59,84,.12)' : 'none',
          transition: 'box-shadow 0.15s, border-color 0.15s',
        }}
      >
        {/* [Flag] [Destination] */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          {flags ? (
            <span style={{ fontSize: 22, lineHeight: 1, flexShrink: 0 }}>{flags}</span>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0, color: '#c4b49a' }}>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
          <span style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 17,
            lineHeight: 1.2,
            color: '#0d3b54',
            letterSpacing: '-.025em',
          }}>
            {destination}
          </span>
        </div>

        {/* [Type] · [Duration] */}
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 12,
          letterSpacing: '.04em',
          color: '#3f5560',
          flex: 1,
          marginBottom: 10,
        }}>
          {typeLabel(pkg)} · {durationLabel(pkg.validity_days)}
        </div>

        {/* Hotspot — all Roamify plans include hotspot/tethering */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          fontFamily: 'var(--font-sans)',
          fontSize: 12,
          color: '#1c6b3f',
          marginBottom: 0,
        }}>
          <HotspotIcon />
          Hotspot incluido
        </div>

        {/* Price + CTA */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginTop: 'auto',
          paddingTop: 14,
        }}>
          <div style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 'clamp(20px,2.5vw,26px)',
            letterSpacing: '-.03em',
            color: '#0d3b54',
            lineHeight: 1,
          }}>
            ${pkg.price_usd.toFixed(2)}
            <span style={{
              fontFamily: 'var(--font-mono)', fontWeight: 500,
              fontSize: '0.42em', color: '#a08a6a',
              letterSpacing: '.08em', marginLeft: 4, verticalAlign: 'middle',
            }}>USD</span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: '#f9100c',
              color: '#fff',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 12.5,
              padding: '8px 14px',
              borderRadius: 100,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 10px -3px rgba(249,16,12,.45)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <CartIcon />
            Agregar
          </button>
        </div>
      </div>
    </Link>
  )
}
