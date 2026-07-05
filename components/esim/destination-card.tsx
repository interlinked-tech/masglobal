'use client'
import { useState, useEffect } from 'react'
import type { MouseEvent } from 'react'
import { useCart } from '@/hooks/use-cart'
import type { DestinationGroup, PackageVariant, EsimPackage } from '@/types'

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
function esName(code: string): string {
  if (!code || !/^[A-Za-z]{2,3}$/.test(code)) return code
  if (!_names) { try { _names = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { _names = null } }
  try { return _names?.of(code) ?? code } catch { return code }
}

function destinationLabel(dest: DestinationGroup): string {
  if (dest.geography === 'global') return 'Todo el mundo'
  if (dest.geography === 'regional') return REGION_ES[dest.region] ?? dest.region
  if (dest.countries.length === 1) return esName(dest.countries[0])
  return dest.countries.slice(0, 3).map(esName).join(', ')
}

function flagEmojis(dest: DestinationGroup): string {
  if (dest.geography !== 'local') return ''
  const valid = dest.countries.filter(c => /^[A-Z]{2}$/i.test(c))
  return valid.slice(0, 4).map(c =>
    c.toUpperCase().replace(/./g, ch => String.fromCodePoint(ch.charCodeAt(0) + 127397))
  ).join('')
}

function variantLabel(pkg: PackageVariant): string {
  const days = pkg.validity_days === 1 ? '1 día' : `${pkg.validity_days} días`
  const data = pkg.data_gb === 0 ? 'Ilimitado' : `${pkg.data_gb} GB`
  return `${days} · ${data}`
}

function GlobeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: '#c4b49a', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"
      style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function HotspotIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="17" r="1.5" fill="currentColor" />
      <path d="M8.5 13.5a5 5 0 017 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 10a9.5 9.5 0 0114 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

// Build a cart-compatible EsimPackage from a PackageVariant
function toCartPkg(v: PackageVariant): EsimPackage {
  return {
    id:                  v.id,
    provider:            'roamify',
    provider_package_id: v.id,
    name:                v.name,
    description:         null,
    countries:           v.countries,
    regions:             [],
    data_gb:             v.data_gb,
    validity_days:       v.validity_days,
    price_usd:           v.price_usd,
    currency:            v.currency,
    is_active:           true,
    metadata:            v.metadata,
    created_at:          '',
    updated_at:          '',
  }
}

export function DestinationCard({
  dest,
  isExpanded,
  onToggle,
}: {
  dest: DestinationGroup
  isExpanded: boolean
  onToggle: () => void
}) {
  const { addItem, open: openCart } = useCart()
  const [hovered,     setHovered    ] = useState(false)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  useEffect(() => { if (!isExpanded) setSelectedDay(null) }, [isExpanded])

  const label = destinationLabel(dest)
  const flags = flagEmojis(dest)
  const count = dest.packages.length

  const uniqueDays = [...new Set(dest.packages.map(p => p.validity_days))].sort((a, b) => a - b)
  const dayPackages = selectedDay !== null
    ? dest.packages.filter(p => p.validity_days === selectedDay).sort((a, b) => a.data_gb - b.data_gb)
    : []

  function handleToggle() { onToggle() }

  function handleAdd(e: MouseEvent, v: PackageVariant) {
    e.stopPropagation()
    addItem(toCartPkg(v))
    openCart()
  }

  function sizeLabel(pkg: PackageVariant) {
    return pkg.data_gb === 0 ? 'Ilimitado' : `${pkg.data_gb} GB`
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:   '#fff',
        border:       `1.5px solid ${hovered && !isExpanded ? '#d4c4aa' : '#ecdcc2'}`,
        borderRadius: 20,
        overflow:     'hidden',
        boxShadow:    hovered && !isExpanded ? '0 4px 18px -4px rgba(13,59,84,.12)' : 'none',
        transition:   'box-shadow 0.15s, border-color 0.15s',
      }}
    >
      {/* Collapsed header — always visible, clickable to expand */}
      <button
        type="button"
        onClick={handleToggle}
        style={{
          display: 'flex', flexDirection: 'column', width: '100%',
          padding: 'clamp(14px,1.8vw,20px)',
          background: 'none', border: 'none', cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        {/* Flag + Name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          {flags ? (
            <span style={{ fontSize: 22, lineHeight: 1, flexShrink: 0 }}>{flags}</span>
          ) : (
            <GlobeIcon />
          )}
          <span style={{
            fontFamily: 'var(--font-bricolage)', fontWeight: 800,
            fontSize: 17, lineHeight: 1.2, color: '#0d3b54', letterSpacing: '-.025em',
            flex: 1, textAlign: 'left',
          }}>
            {label}
          </span>
        </div>

        {/* Type · Duration summary */}
        <div style={{
          fontFamily:    'var(--font-sans)',
          fontSize:      13,
          fontWeight:    600,
          color:         '#3f5560',
          marginBottom:  10,
          letterSpacing: '.01em',
        }}>
          {dest.packages[0].data_gb === 0 ? 'Datos ilimitados' : 'Por datos'}
          {' · '}
          {count === 1
            ? `${dest.packages[0].validity_days} días`
            : `${dest.packages[0].validity_days}–${dest.packages[dest.packages.length - 1].validity_days} días`}
        </div>

        {/* Hotspot indicator — all Roamify plans include hotspot/tethering */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 5,
          fontFamily: 'var(--font-sans)', fontSize: 11.5,
          color: '#1c6b3f', marginBottom: 12,
        }}>
          <HotspotIcon />
          Hotspot incluido
        </div>

        {/* Price row + expand button */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 10,
          marginTop: 0,
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 9.5,
              letterSpacing: '.12em', textTransform: 'uppercase',
              color: '#a08a6a', marginBottom: 1,
            }}>
              desde
            </div>
            <div style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(20px,2.5vw,26px)', letterSpacing: '-.03em',
              color: '#0d3b54', lineHeight: 1,
            }}>
              ${dest.minPrice.toFixed(2)}
              <span style={{
                fontFamily: 'var(--font-mono)', fontWeight: 500,
                fontSize: '0.42em', color: '#a08a6a',
                letterSpacing: '.08em', marginLeft: 4, verticalAlign: 'middle',
              }}>USD</span>
            </div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            color: '#0d3b54', fontFamily: 'var(--font-sans)',
            fontSize: 12.5, fontWeight: 600,
            border: '1.5px solid #ecdcc2', borderRadius: 100,
            padding: '7px 12px', background: isExpanded ? '#0d3b54' : '#fff',
            transition: 'background 0.15s, color 0.15s',
          }}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onMouseEnter={(e: any) => { if (!isExpanded) e.currentTarget.style.background = '#f0e8da' }}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onMouseLeave={(e: any) => { if (!isExpanded) e.currentTarget.style.background = '#fff' }}
          >
            <span style={{ color: isExpanded ? '#fff' : '#0d3b54' }}>
              {count} opción{count !== 1 ? 'es' : ''}
            </span>
            <span style={{ color: isExpanded ? '#fff' : '#6a7a82' }}>
              <ChevronIcon open={isExpanded} />
            </span>
          </div>
        </div>
      </button>

      {/* Expanded — step 1: duration pills, step 2: size options */}
      {isExpanded && (
        <div style={{
          borderTop: '1px solid #ecdcc2',
          padding: 'clamp(14px,1.8vw,18px) clamp(14px,1.8vw,20px)',
        }}>
          {/* Step 1: duration pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: selectedDay !== null ? 16 : 0 }}>
            {uniqueDays.map(d => {
              const active = selectedDay === d
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDay(active ? null : d)}
                  style={{
                    padding: '7px 14px', borderRadius: 100, border: 'none',
                    background: active ? '#0d3b54' : '#f0e8da',
                    color: active ? '#fff' : '#3f5560',
                    fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 13,
                    cursor: 'pointer', transition: 'background 0.13s, color 0.13s',
                  }}
                >
                  {d === 1 ? '1 día' : `${d} días`}
                </button>
              )
            })}
          </div>

          {/* Step 2: size / unlimited options for selected duration */}
          {selectedDay !== null && (
            <div>
              {dayPackages.map(v => (
                <div key={v.id} style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', gap: 12,
                  padding: '10px 0', borderBottom: '1px solid #f5ede0',
                }}>
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-sans)', fontSize: 13.5,
                      fontWeight: 600, color: '#0d3b54', lineHeight: 1.3,
                    }}>
                      {sizeLabel(v)}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                      fontSize: 16, color: '#0d3b54', marginTop: 2,
                    }}>
                      ${v.price_usd.toFixed(2)}
                      <span style={{
                        fontFamily: 'var(--font-mono)', fontWeight: 500,
                        fontSize: '0.62em', color: '#a08a6a',
                        letterSpacing: '.08em', marginLeft: 3, verticalAlign: 'middle',
                      }}>USD</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={e => handleAdd(e, v)}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                      background: '#f9100c', color: '#fff',
                      fontFamily: 'var(--font-sans)', fontWeight: 700,
                      fontSize: 11.5, padding: '7px 12px', borderRadius: 100,
                      border: 'none', cursor: 'pointer', flexShrink: 0,
                      boxShadow: '0 3px 8px -2px rgba(249,16,12,.4)',
                    }}
                  >
                    <CartIcon />
                    Agregar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
