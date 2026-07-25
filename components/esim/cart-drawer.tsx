'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { useCart } from '@/hooks/use-cart'

type Currency = 'USD' | 'MXN'

const qtyBtnStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 28,
  height: 28,
  borderRadius: '50%',
  border: '1.5px solid #E0E0E0',
  background: '#fff',
  color: '#6F7271',
  cursor: 'pointer',
  flexShrink: 0,
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LeafIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M12 21V11M12 11c0-3 2-5 5-5 0 3-2 5-5 5Zm0 0c0-3-2-5-5-5 0 3 2 5 5 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const MXN_DISPLAY_RATE_TTL = 5 * 60 * 1000 // 5 min cache for display-only rate

export function CartDrawer() {
  const { items, isOpen, close, removeItem, updateQuantity, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [whatsappOptin, setWhatsappOptin] = useState(false)
  const [currency, setCurrency] = useState<Currency>('USD')
  const [displayRate, setDisplayRate] = useState<number | null>(null)
  const [rateLoadedAt, setRateLoadedAt] = useState<number>(0)

  // Auto-detect country on mount, fetch display rate if MXN
  useEffect(() => {
    fetch('/api/geo')
      .then(r => r.json())
      .then(({ country }: { country: string | null }) => {
        if (country === 'MX') setCurrency('MXN')
      })
      .catch(() => {})
  }, [])

  // Fetch display rate when currency switches to MXN (cached 5 min)
  useEffect(() => {
    if (currency !== 'MXN') return
    const now = Date.now()
    if (displayRate !== null && now - rateLoadedAt < MXN_DISPLAY_RATE_TTL) return
    fetch('/api/fx/rate')
      .then(r => r.json())
      .then(({ rate }: { rate: number }) => {
        setDisplayRate(rate)
        setRateLoadedAt(Date.now())
      })
      .catch(() => setDisplayRate(null))
  }, [currency])

  const totalUsd = items.reduce((s, i) => s + i.package.price_usd * i.quantity, 0)
  const displayTotal = currency === 'MXN' && displayRate
    ? totalUsd * displayRate
    : totalUsd

  function getReferralSlug(): string | undefined {
    const match = document.cookie.match(/(?:^|;\s*)ref_slug=([^;]*)/)
    return match?.[1] || undefined
  }

  async function handleCheckout() {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(i => ({ packageId: i.package.id, quantity: i.quantity })),
          referralSlug: getReferralSlug(),
          whatsappOptin,
          currency,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        const msg = typeof data.error === 'string' ? data.error : JSON.stringify(data.error)
        throw new Error(msg)
      }
      clearCart()
      window.location.href = data.url
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Ocurrió un error')
      setLoading(false)
    }
  }

  return (
    <>
      {/* Overlay */}
      <div
        onClick={close}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(20,19,16,0.4)',
          zIndex: 49,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 0.25s ease',
        }}
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        style={{
          position: 'fixed',
          right: 0,
          top: 0,
          bottom: 0,
          width: 'min(440px, 100vw)',
          background: '#fff',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.25s ease',
          boxShadow: '-4px 0 32px rgba(20,19,16,.13)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid #E0E0E0',
          flexShrink: 0,
        }}>
          <div style={{
            fontFamily: 'var(--font-bricolage)',
            fontWeight: 800,
            fontSize: 18,
            color: '#141310',
          }}>
            Carrito{items.length > 0 ? ` (${items.length})` : ''}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Currency toggle */}
            <div
              role="group"
              aria-label="Moneda"
              style={{
                display: 'flex',
                background: '#141310',
                borderRadius: 100,
                padding: 3,
                gap: 2,
              }}
            >
              {(['USD', 'MXN'] as Currency[]).map(c => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  style={{
                    padding: '3px 10px',
                    borderRadius: 100,
                    border: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '.06em',
                    cursor: 'pointer',
                    background: currency === c ? '#E9004C' : 'transparent',
                    color: currency === c ? '#fff' : 'rgba(255,255,255,0.5)',
                    transition: 'background 0.15s, color 0.15s',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              onClick={close}
              aria-label="Cerrar carrito"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1.5px solid #E0E0E0',
                background: 'transparent',
                color: '#6F7271',
                cursor: 'pointer',
              }}
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          /* Empty state */
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            padding: '0 24px',
          }}>
            <div style={{ color: '#141310', opacity: 0.18 }}>
              <BagIcon />
            </div>
            <p style={{ fontSize: 14.5, color: '#6F7271', margin: 0 }}>Tu carrito está vacío</p>
            <button
              onClick={close}
              style={{
                padding: '8px 18px',
                borderRadius: 100,
                border: '1.5px solid #E0E0E0',
                background: '#fff',
                color: '#141310',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: 13.5,
                cursor: 'pointer',
              }}
            >
              Ver planes
            </button>
          </div>
        ) : (
          <>
            {/* Items list */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
              {items.map(({ package: pkg, quantity }, i) => (
                <div
                  key={pkg.id}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: '14px 0',
                    borderBottom: i < items.length - 1 ? '1px solid #E0E0E0' : 'none',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{
                      fontWeight: 600,
                      fontSize: 13.5,
                      color: '#141310',
                      margin: 0,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}>
                      {pkg.name}
                    </p>
                    <p style={{
                      fontSize: 11.5,
                      color: '#6F7271',
                      margin: '3px 0 0',
                      fontFamily: 'var(--font-mono)',
                      letterSpacing: '.04em',
                    }}>
                      {pkg.data_gb === 0 ? 'Ilimitado' : `${pkg.data_gb} GB`} · {pkg.validity_days} días
                    </p>
                    <p style={{
                      fontFamily: 'var(--font-bricolage)',
                      fontWeight: 800,
                      fontSize: 17,
                      color: '#141310',
                      margin: '5px 0 0',
                      letterSpacing: '-.02em',
                    }}>
                      {currency === 'MXN' && displayRate
                        ? `$${(pkg.price_usd * quantity * displayRate).toFixed(0)}`
                        : `$${(pkg.price_usd * quantity).toFixed(2)}`}
                      <span style={{
                        fontFamily: 'var(--font-mono)', fontWeight: 500,
                        fontSize: 10, color: '#6F7271',
                        letterSpacing: '.08em', marginLeft: 4, verticalAlign: 'middle',
                      }}>{currency}</span>
                    </p>
                  </div>

                  {/* Qty controls */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 4, paddingTop: 2, flexShrink: 0 }}>
                    <button
                      onClick={() => updateQuantity(pkg.id, quantity - 1)}
                      aria-label="Reducir cantidad"
                      style={qtyBtnStyle}
                    >
                      <MinusIcon />
                    </button>
                    <span style={{
                      width: 22,
                      textAlign: 'center',
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: '#141310',
                      lineHeight: '28px',
                    }}>
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(pkg.id, quantity + 1)}
                      aria-label="Aumentar cantidad"
                      style={qtyBtnStyle}
                    >
                      <PlusIcon />
                    </button>
                    <button
                      onClick={() => removeItem(pkg.id)}
                      aria-label="Eliminar del carrito"
                      style={{ ...qtyBtnStyle, color: '#E9004C', borderColor: '#fddad9', marginLeft: 2 }}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{
              borderTop: '1.5px solid #E0E0E0',
              background: '#F4F4F4',
              padding: '16px 20px 22px',
              flexShrink: 0,
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}>
                <div>
                  <span style={{ fontSize: 13.5, color: '#6F7271', fontWeight: 600 }}>Total</span>
                  {currency === 'MXN' && displayRate && (
                    <div style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      color: '#FF6B1A',
                      letterSpacing: '.05em',
                      marginTop: 1,
                    }}>
                      ${totalUsd.toFixed(2)} USD × {displayRate.toFixed(2)}
                    </div>
                  )}
                </div>
                <span style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 800,
                  fontSize: 26,
                  color: '#141310',
                  letterSpacing: '-.03em',
                }}>
                  {currency === 'MXN' && displayRate
                    ? `$${displayTotal.toFixed(0)}`
                    : `$${totalUsd.toFixed(2)}`}
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontWeight: 500,
                    fontSize: '0.42em', color: '#6F7271',
                    letterSpacing: '.08em', marginLeft: 4, verticalAlign: 'middle',
                  }}>{currency}</span>
                </span>
              </div>

              {/* Opt-in WhatsApp */}
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 9,
                  marginBottom: 12,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={whatsappOptin}
                  onChange={e => setWhatsappOptin(e.target.checked)}
                  style={{
                    width: 16,
                    height: 16,
                    marginTop: 1,
                    flexShrink: 0,
                    accentColor: '#25D366',
                    cursor: 'pointer',
                  }}
                />
                <span style={{ fontSize: 12, color: '#6F7271', lineHeight: 1.45, fontFamily: 'var(--font-sans)' }}>
                  Quiero recibir mi eSIM y actualizaciones por{' '}
                  <span style={{ color: '#25D366', fontWeight: 600 }}>WhatsApp</span>
                </span>
              </label>

              <button
                onClick={handleCheckout}
                disabled={loading}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#E9004C',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: 15.5,
                  padding: '14px',
                  borderRadius: 100,
                  border: 'none',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 6px 14px -4px rgba(233,0,76,.45)',
                  opacity: loading ? 0.75 : 1,
                  transition: 'opacity 0.15s',
                  marginBottom: 12,
                }}
              >
                {loading ? 'Redirigiendo…' : 'Pagar'}
              </button>

              {/* TODO: programa social masGlobal — restaurar badge de impacto cuando esté definido */}

              <p style={{
                textAlign: 'center',
                fontSize: 11,
                color: '#6F7271',
                margin: 0,
                fontFamily: 'var(--font-mono)',
                letterSpacing: '.06em',
                textTransform: 'uppercase',
              }}>
                Pago seguro con Stripe
              </p>
            </div>
          </>
        )}
      </div>
    </>
  )
}
