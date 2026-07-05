'use client'
import { useState } from 'react'
import Link from 'next/link'
import { EsimUsage } from '@/components/esim/esim-usage'

// ── Types ─────────────────────────────────────────────────────────────────

interface FlatEsim {
  id:            string
  iccid:         string
  qr_url:        string | null
  status:        string
  expires_at:    string | null
  packageName:   string
  displayName:   string
  flag:          string
  tint:          string
  raizAmount:    number
  orderStatus:   string
}

// ── Helpers ───────────────────────────────────────────────────────────────

const NAME_ES: Record<string, string> = {
  'Mexico': 'México', 'Brazil': 'Brasil', 'Europe': 'Europa',
  'Spain': 'España', 'France': 'Francia', 'Germany': 'Alemania',
  'Italy': 'Italia', 'Portugal': 'Portugal', 'United Kingdom': 'Reino Unido',
  'Japan': 'Japón', 'Thailand': 'Tailandia', 'South Korea': 'Corea del Sur',
  'Colombia': 'Colombia', 'Argentina': 'Argentina', 'Chile': 'Chile',
  'Peru': 'Perú', 'Dominican Republic': 'Rep. Dominicana',
  'United States': 'Estados Unidos', 'Canada': 'Canadá',
}

const REGION_TINTS: Record<string, string> = {
  'Latin America': '#2f6f4e', 'North America': '#1a6e7e',
  'South America': '#357a55', 'Europe': '#0d3b54',
  'Asia': '#134b66', 'Caribbean': '#1f8a9e',
  'Middle East': '#2a4a5c', 'Africa': '#1a6e7e', 'Global': '#2a4a5c',
}

function countryFlag(code: string): string {
  return [...code.toUpperCase()].map(c =>
    String.fromCodePoint(0x1F1E0 + c.charCodeAt(0) - 0x41)
  ).join('')
}

function extractBase(pkgName: string): string {
  return pkgName.replace(/\s+\d+(\.\d+)?\s*(GB|MB).*$/i, '').trim()
}

function getDisplayName(pkgName: string): string {
  const base = extractBase(pkgName)
  return NAME_ES[base] ?? base
}

function getFlag(countries: string[] | null | undefined): string {
  if (!countries || countries.length === 0) return '🌍'
  if (countries.length > 10) return '🌍'
  return countryFlag(countries[0])
}

function getTint(regions: string[] | null | undefined): string {
  const r = regions?.[0]
  return (r && REGION_TINTS[r]) ?? '#1a6e7e'
}

const STATUS_BADGE: Record<string, { label: string; fg: string; bg: string }> = {
  active:    { label: 'Activa',     fg: '#1c6b3f', bg: '#dff0e4' },
  pending:   { label: 'Pendiente',  fg: '#8a5a00', bg: '#fbeccb' },
  inactive:  { label: 'Inactiva',   fg: '#7a8890', bg: '#eef1f0' },
  expired:   { label: 'Expirada',   fg: '#7a8890', bg: '#eef1f0' },
  used:      { label: 'Usada',      fg: '#7a8890', bg: '#eef1f0' },
  cancelled: { label: 'Cancelada',  fg: '#7a8890', bg: '#eef1f0' },
}

function isActiveTab(esim: FlatEsim): boolean {
  return esim.status === 'active' || esim.status === 'pending'
}
function isInactiveTab(esim: FlatEsim): boolean {
  return esim.status === 'inactive' || esim.status === 'expired'
    || esim.status === 'used' || esim.status === 'cancelled'
}

const TABS = ['Todas', 'Activas', 'Inactivas'] as const
type Tab = typeof TABS[number]

// ── Leaf SVG (inline, no lucide dependency) ───────────────────────────────

function LeafIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M12 21V11M12 11c0-3 2-5 5-5 0 3-2 5-5 5Zm0 0c0-3-2-5-5-5 0 3 2 5 5 5Z"
        stroke="#2f6f4e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── eSIM card ─────────────────────────────────────────────────────────────

function EsimCard({ esim }: { esim: FlatEsim }) {
  const badge = STATUS_BADGE[esim.status] ?? STATUS_BADGE.inactive
  const showUsage = esim.status === 'active' || esim.status === 'inactive'
  const idleNote = esim.status === 'pending'
    ? 'Aún sin activar · escanea tu QR para empezar'
    : 'Plan finalizado · recárgalo cuando vuelvas'

  return (
    <div style={{
      background: '#fff',
      border: '1.5px solid #ecdcc2',
      borderRadius: 22,
      overflow: 'hidden',
      display: 'flex',
      flexWrap: 'wrap',
    }}>
      {/* Left: identity */}
      <div style={{
        flex: '1 1 300px', minWidth: 280,
        padding: 'clamp(16px,2vw,22px)',
        borderRight: '1px solid #f1e8d8',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
          {/* Mini photo placeholder */}
          <div
            className="relative overflow-hidden"
            style={{ width: 56, height: 56, flexShrink: 0, borderRadius: 14, background: esim.tint }}
          >
            <div className="absolute inset-0" style={{
              backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.10) 0 2px, transparent 2px 11px)',
            }} />
            <span style={{
              position: 'absolute', left: 5, bottom: 4, zIndex: 2,
              fontFamily: 'var(--font-mono)', fontSize: 6.5,
              letterSpacing: '.03em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,.7)',
            }}>
              {esim.displayName}
            </span>
          </div>

          {/* Name + status + plan + ICCID */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 17 }}>{esim.flag}</span>
              <span style={{
                fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 18, color: '#0d3b54',
              }}>{esim.displayName}</span>
              <span style={{
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 700,
                letterSpacing: '.03em', textTransform: 'uppercase',
                padding: '4px 9px', borderRadius: 100,
                color: badge.fg, background: badge.bg,
              }}>{badge.label}</span>
            </div>
            <div style={{ fontSize: 12.5, color: '#7a8890', marginTop: 3 }}>
              {esim.packageName}
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 11, color: '#a08a6a', marginTop: 8,
            }}>
              ICCID {esim.iccid}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
          {esim.qr_url ? (
            <a
              href={esim.qr_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                background: '#0d3b54', color: '#fff', textDecoration: 'none',
                fontSize: 12.5, fontWeight: 700,
                padding: '10px 14px', borderRadius: 11,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="4" width="6" height="6" rx="1" stroke="#d3f00a" strokeWidth="1.8" />
                <rect x="14" y="4" width="6" height="6" rx="1" stroke="#fff" strokeWidth="1.8" />
                <rect x="4" y="14" width="6" height="6" rx="1" stroke="#fff" strokeWidth="1.8" />
                <rect x="14" y="14" width="2.5" height="2.5" fill="#d3f00a" />
              </svg>
              Ver QR
            </a>
          ) : (
            <button
              disabled
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                background: '#e4dcd0', color: '#a08a6a',
                fontSize: 12.5, fontWeight: 700,
                padding: '10px 14px', borderRadius: 11, border: 'none', cursor: 'not-allowed',
              }}
            >
              QR pendiente
            </button>
          )}
          <Link
            href="/planes"
            style={{
              background: '#fff', color: '#0d3b54',
              border: '1.5px solid #e4d9c5',
              fontSize: 12.5, fontWeight: 700,
              padding: '10px 14px', borderRadius: 11, textDecoration: 'none',
            }}
          >
            Recargar
          </Link>
        </div>
      </div>

      {/* Right: usage or idle */}
      <div style={{ flex: '1 1 260px', minWidth: 240, padding: 'clamp(16px,2vw,22px)' }}>
        {showUsage ? (
          <div>
            <EsimUsage iccid={esim.iccid} expiresAt={esim.expires_at} />
            <div style={{
              marginTop: 14, paddingTop: 13,
              borderTop: '1px dashed #e4d9c5',
              display: 'flex', alignItems: 'center', gap: 7,
              fontSize: 11.5, color: '#2f6f4e', fontWeight: 700,
            }}>
              <LeafIcon />
              ${esim.raizAmount.toFixed(2)} aportados a Raíz del Lugar
            </div>
          </div>
        ) : (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
            <div style={{ fontSize: 13, color: '#9aa6ac', fontWeight: 600 }}>{idleNote}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11.5, color: '#2f6f4e', fontWeight: 700 }}>
              <LeafIcon />
              ${esim.raizAmount.toFixed(2)} aportados a Raíz del Lugar
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Main component ─────────────────────────────────────────────────────────

interface Props {
  orders: any[]
}

export function AccountEsims({ orders }: Props) {
  const [tab, setTab] = useState<Tab>('Todas')

  // Flatten orders → individual eSIM cards
  const allEsims: FlatEsim[] = []

  for (const order of orders) {
    if (order.status !== 'paid' && order.status !== 'fulfilled') continue
    for (const item of (order.order_items ?? [])) {
      const pkg = item.esim_packages ?? {}
      const displayName = getDisplayName(pkg.name ?? '')
      const flag        = getFlag(pkg.countries)
      const tint        = getTint(pkg.regions)
      const esimCount   = (item.esims ?? []).length || 1
      const raizPerEsim = (item.unit_price_usd ?? (order.total_usd / esimCount)) * 0.05

      for (const esim of (item.esims ?? [])) {
        allEsims.push({
          id:          esim.id,
          iccid:       esim.iccid,
          qr_url:      esim.qr_url,
          status:      esim.status,
          expires_at:  esim.expires_at,
          packageName: pkg.name ?? '',
          displayName,
          flag,
          tint,
          raizAmount:  raizPerEsim,
          orderStatus: order.status,
        })
      }
    }
  }

  const filtered =
    tab === 'Activas'   ? allEsims.filter(isActiveTab) :
    tab === 'Inactivas' ? allEsims.filter(isInactiveTab) :
    allEsims

  return (
    <div>
      {/* Tab chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              fontSize: 13, fontWeight: 700,
              padding: '9px 17px', borderRadius: 100,
              transition: 'all .15s',
              ...(t === tab
                ? { background: '#0d3b54', color: '#fff', border: '1px solid #0d3b54' }
                : { background: '#fff', color: '#0d3b54', border: '1px solid #ecdcc2' }),
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* eSIM cards */}
      {filtered.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map(esim => <EsimCard key={esim.id} esim={esim} />)}
        </div>
      ) : (
        <div style={{
          background: '#fff', border: '1.5px solid #ecdcc2', borderRadius: 18,
          padding: '40px 24px', textAlign: 'center', color: '#9aa6ac', fontSize: 14,
        }}>
          {tab === 'Activas' ? 'No tienes eSIMs activas en este momento.' :
           tab === 'Inactivas' ? 'No tienes eSIMs inactivas.' :
           'Aún no tienes eSIMs. ¡Elige tu primer destino!'}
          {tab === 'Todas' && (
            <div style={{ marginTop: 12 }}>
              <a href="/planes" style={{ fontSize: 13, fontWeight: 700, color: '#f9100c', textDecoration: 'none' }}>
                Ver planes →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
