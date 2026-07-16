'use client'

import { useState, useEffect, useRef } from 'react'

type EsimData = { name: string; iccid: string; qr_url: string }

const POLL_INTERVAL_MS = 2500
const MAX_POLLS = 14 // 14 × 2.5 s ≈ 35 s

function Spinner() {
  return (
    <div style={{ width: 128, height: 128, flexShrink: 0, borderRadius: 16, background: '#F4F4F4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style={{ animation: 'spin 1s linear infinite' }}>
        <style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
        <circle cx="18" cy="18" r="14" stroke="#E0E0E0" strokeWidth="3" />
        <path d="M18 4 A14 14 0 0 1 32 18" stroke="#1B1F3B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export function EsimCard({
  sessionId,
  initial,
}: {
  sessionId: string
  initial: EsimData | null
}) {
  const [data, setData]       = useState<EsimData | null>(initial)
  const [timedOut, setTimedOut] = useState(false)
  const attempts = useRef(0)

  useEffect(() => {
    if (data?.qr_url || !sessionId) return

    const timer = setInterval(async () => {
      attempts.current += 1
      if (attempts.current > MAX_POLLS) {
        clearInterval(timer)
        setTimedOut(true)
        return
      }
      try {
        const res  = await fetch(`/api/orders/esim-status?session_id=${encodeURIComponent(sessionId)}`)
        const json = await res.json() as { ready: boolean; name?: string; iccid?: string; qr_url?: string }
        if (json.ready && json.qr_url) {
          clearInterval(timer)
          setData({ name: json.name ?? 'eSIM', iccid: json.iccid ?? '', qr_url: json.qr_url })
        }
      } catch {
        // red flakey — seguir intentando
      }
    }, POLL_INTERVAL_MS)

    return () => clearInterval(timer)
  }, [sessionId, data?.qr_url])

  return (
    <div style={{
      background: '#fff', border: '1.5px solid #E0E0E0',
      borderRadius: 20, padding: 'clamp(18px,2vw,26px)',
      display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center',
    }}>
      {data?.qr_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.qr_url}
          alt="QR de instalación de tu eSIM"
          style={{ width: 128, height: 128, borderRadius: 16, flexShrink: 0 }}
        />
      ) : timedOut ? (
        <div style={{
          width: 128, height: 128, flexShrink: 0, borderRadius: 16,
          background: '#F4F4F4', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#6F7271" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <Spinner />
      )}

      <div style={{ flex: '1 1 200px' }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 10.5,
          letterSpacing: '.06em', textTransform: 'uppercase', color: '#6F7271',
        }}>
          Escanea para instalar
        </div>

        {data?.qr_url ? (
          <>
            <div style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 19, margin: '6px 0 2px' }}>
              {data.name}
            </div>
            {data.iccid && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: '#7a8890' }}>
                ICCID {data.iccid}
              </div>
            )}
          </>
        ) : timedOut ? (
          <p style={{ fontSize: 13.5, color: '#6F7271', margin: '8px 0 0' }}>
            Tu eSIM está en camino — revisa tu correo en unos momentos.
          </p>
        ) : (
          <>
            <div style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 19, margin: '6px 0 2px', color: '#C0C0C0' }}>
              Activando tu eSIM…
            </div>
            <p style={{ fontSize: 13, color: '#6F7271', margin: '4px 0 0' }}>
              Esto toma unos segundos.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
