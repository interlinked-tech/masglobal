'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import type { ReferralLink } from '@/types'

interface Props {
  link:   ReferralLink | null
  appUrl: string
}

export function LinkPanel({ link: initial, appUrl }: Props) {
  const [link, setLink]           = useState(initial)
  const [copied, setCopied]       = useState(false)
  const [generating, setGenerating] = useState(false)
  const router = useRouter()

  const referralUrl = link ? `${appUrl}/packages?ref=${link.slug}` : null

  async function handleGenerate() {
    setGenerating(true)
    try {
      const res  = await fetch('/api/partner/link', { method: 'POST' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setLink(data.link)
      router.refresh()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al generar el link')
    } finally {
      setGenerating(false)
    }
  }

  async function handleCopy() {
    if (!referralUrl) return
    await navigator.clipboard.writeText(referralUrl)
    setCopied(true)
    toast.success('¡Link copiado!')
    setTimeout(() => setCopied(false), 2000)
  }

  if (!link) {
    return (
      <div style={{
        background: '#fff', border: '1.5px dashed #D0D0D0', borderRadius: 20,
        padding: 'clamp(28px,3vw,40px)', textAlign: 'center',
      }}>
        <div style={{ fontSize: 36, marginBottom: 14 }}>🔗</div>
        <div style={{
          fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 20,
          color: '#1B1F3B', marginBottom: 8,
        }}>
          Aún no tienes un link de referido
        </div>
        <p style={{ fontSize: 14, color: '#6F7271', margin: '0 0 20px', lineHeight: 1.5 }}>
          Genera tu link único y empieza a ganar 10% de comisión por cada venta que refieras.
        </p>
        <button
          onClick={handleGenerate}
          disabled={generating}
          style={{
            cursor: generating ? 'not-allowed' : 'pointer',
            background: generating ? '#D0D0D0' : '#E9004C',
            color: generating ? '#a08a6a' : '#fff',
            fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 15,
            padding: '14px 28px', borderRadius: 100, border: 'none',
            boxShadow: generating ? 'none' : '0 6px 14px -4px rgba(249,16,12,.45)',
            transition: 'all .15s',
          }}
        >
          {generating ? 'Generando…' : 'Generar mi link de referido'}
        </button>
      </div>
    )
  }

  return (
    <div style={{
      background: 'linear-gradient(145deg,#1B1F3B,#252a4d)',
      borderRadius: 20, padding: 'clamp(20px,2.5vw,28px)',
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.12em',
        textTransform: 'uppercase', color: 'rgba(211,240,10,.85)', marginBottom: 14,
      }}>
        Tu link de referido
      </div>

      {/* URL row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div style={{
          flex: '1 1 260px', minWidth: 0,
          background: 'rgba(255,255,255,.10)', border: '1px solid rgba(255,255,255,.18)',
          borderRadius: 12, padding: '11px 14px',
          fontFamily: 'var(--font-mono)', fontSize: 12.5, color: '#fff',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          userSelect: 'all', cursor: 'text',
        }}>
          {referralUrl}
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          aria-label="Copiar link"
          style={{
            flexShrink: 0, cursor: 'pointer',
            width: 42, height: 42, borderRadius: 12,
            background: copied ? '#FFB100' : 'rgba(255,255,255,.15)',
            border: `1px solid ${copied ? '#FFB100' : 'rgba(255,255,255,.25)'}`,
            color: copied ? '#1B1F3B' : '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all .15s',
          }}
        >
          {copied ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>

        {/* Open link button */}
        <button
          aria-label="Abrir link"
          onClick={() => window.open(referralUrl!, '_blank')}
          style={{
            flexShrink: 0, cursor: 'pointer',
            width: 42, height: 42, borderRadius: 12,
            background: 'rgba(255,255,255,.15)',
            border: '1px solid rgba(255,255,255,.25)',
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M15 3h6v6M10 14L21 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,.68)', marginTop: 12 }}>
        Ganas <strong style={{ color: '#FFB100' }}>{link.commission_pct}%</strong> de comisión por cada pedido realizado a través de tu link. Tienes 90 días desde el primer clic para que se acredite la venta.
      </p>
    </div>
  )
}
