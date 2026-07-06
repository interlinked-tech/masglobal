'use client'
import { useEffect, useState } from 'react'

interface UsageData {
  isUnlimited: boolean
  allowedMb:   number
  remainingMb: number
}

interface Props {
  iccid:     string
  expiresAt: string | null
}

function daysRemaining(expiresAt: string | null): number | null {
  if (!expiresAt) return null
  const diff = new Date(expiresAt).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

function semanticColor(remainingPct: number): string {
  if (remainingPct <= 20) return '#f9100c'
  if (remainingPct <= 50) return '#d99000'
  return '#1c6b3f'
}

function semanticLabel(remainingPct: number): string {
  if (remainingPct <= 20) return 'Casi sin datos'
  if (remainingPct <= 50) return 'Vas por buen camino'
  return 'Buen saldo'
}

export function EsimUsage({ iccid, expiresAt }: Props) {
  const [usage, setUsage]     = useState<UsageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(`/api/esim/usage?iccid=${encodeURIComponent(iccid)}`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then((data: UsageData) => { if (!cancelled) { setUsage(data); setLoading(false) } })
      .catch(() => { if (!cancelled) { setError(true); setLoading(false) } })
    return () => { cancelled = true }
  }, [iccid])

  const days = daysRemaining(expiresAt)

  if (loading) {
    return (
      <div style={{ marginTop: 9 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 9 }}>
          <div style={{ height: 12, width: 100, borderRadius: 6, background: '#ede3d2', animation: 'pulse 1.5s ease-in-out infinite' }} />
          <div style={{ height: 12, width: 80, borderRadius: 6, background: '#ede3d2', animation: 'pulse 1.5s ease-in-out infinite' }} />
        </div>
        <div style={{ height: 10, borderRadius: 100, background: '#ede3d2', animation: 'pulse 1.5s ease-in-out infinite' }} />
      </div>
    )
  }

  if (error) {
    return (
      <p style={{ marginTop: 8, fontSize: 12, color: '#9aa6ac', fontStyle: 'italic' }}>
        No se pudo cargar el consumo
      </p>
    )
  }

  const usedMb       = usage!.allowedMb - usage!.remainingMb
  const usedPct      = usage!.isUnlimited ? 0 : Math.min(100, (usedMb / usage!.allowedMb) * 100)
  const remainingPct = Math.round(100 - usedPct)
  const allowedGb    = (usage!.allowedMb / 1024).toFixed(1)
  const remainingGb  = usage!.remainingMb >= 1024
    ? `${(usage!.remainingMb / 1024).toFixed(1)} GB`
    : `${usage!.remainingMb.toFixed(0)} MB`

  const color = usage!.isUnlimited ? '#1c6b3f' : semanticColor(remainingPct)
  const label = usage!.isUnlimited ? 'Ilimitado' : semanticLabel(remainingPct)

  return (
    <div>
      {/* Amount row */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 9 }}>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: '#6F7271' }}>Datos restantes</span>
        <span>
          <span style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 20, color }}>
            {usage!.isUnlimited ? '∞' : remainingGb}
          </span>
          {!usage!.isUnlimited && (
            <span style={{ fontSize: 12, color: '#7a8890' }}> / {allowedGb} GB</span>
          )}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 10, borderRadius: 100, background: '#ede3d2', overflow: 'hidden' }}>
        <div
          style={{
            width: usage!.isUnlimited ? '100%' : `${remainingPct}%`,
            height: '100%',
            background: color,
            borderRadius: 100,
            transition: 'width .4s ease',
          }}
        />
      </div>

      {/* Status + days row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: color, flexShrink: 0 }} />
          {label}
        </span>
        {days !== null && (
          <span style={{ fontSize: 12, color: '#7a8890', fontWeight: 600 }}>
            {days === 0 ? 'Expira hoy' : `${days} día${days !== 1 ? 's' : ''} restante${days !== 1 ? 's' : ''}`}
          </span>
        )}
      </div>
    </div>
  )
}
