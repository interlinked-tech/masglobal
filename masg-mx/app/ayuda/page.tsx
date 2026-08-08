'use client'

import { useState, useMemo } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

// ── Datos de FAQ — contenido exacto del .dc.html ─────────────────────────────

type FaqItem = { q: string; a: string }
type FaqCategory = {
  id: string
  title: string
  subtitle: string
  icon: React.ReactNode
  items: FaqItem[]
}

const FAQ_DATA: FaqCategory[] = [
  {
    id: 'paquetes',
    title: 'Paquetes y activación',
    subtitle: 'eSIM, SIM física, gigas, redes incluidas',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="4" y="2" width="16" height="20" rx="3" stroke="#E9004C" strokeWidth="1.6" />
        <circle cx="12" cy="18" r="1" fill="#E9004C" />
      </svg>
    ),
    items: [
      {
        q: '¿Cuál es la diferencia entre eSIM y SIM física?',
        a: 'La eSIM se activa al instante escaneando un código QR, sin esperar envío. La SIM física llega a tu dirección y la activas insertándola en tu equipo.',
      },
      {
        q: '¿Cuánto tardan en activarse mis gigas?',
        a: 'La activación es inmediata una vez confirmado el pago. Si no ves tus gigas después de 10 minutos, reinicia tu equipo.',
      },
      {
        q: '¿Qué redes sociales están incluidas sin consumir datos?',
        a: 'Instagram, Facebook, Messenger, WhatsApp, X y Snapchat corren fuera de tu paquete de datos en todos los planes másG.',
      },
    ],
  },
  {
    id: 'recarga',
    title: 'Recargas y pagos',
    subtitle: 'Métodos de pago, comprobantes, errores',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="4" y="10" width="16" height="10" rx="2" stroke="#E9004C" strokeWidth="1.6" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#E9004C" strokeWidth="1.6" />
      </svg>
    ),
    items: [
      {
        q: 'Hice una recarga y no la veo reflejada, ¿qué hago?',
        a: 'Espera 10 minutos y revisa tu correo de comprobante. Si no llega, escríbenos por WhatsApp con tu número y el monto pagado.',
      },
      {
        q: '¿Las recargas tienen reembolso?',
        a: 'Una vez procesada y confirmada, la recarga no es reembolsable. Por eso te pedimos confirmar los datos antes de pagar.',
      },
      {
        q: '¿Qué métodos de pago aceptan?',
        a: 'Tarjeta de crédito o débito, procesadas de forma segura por Stripe.',
      },
    ],
  },
  {
    id: 'portabilidad',
    title: 'Portabilidad',
    subtitle: 'NIP, número temporal, trámite',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6.6 10.8c1.4 2.7 3.6 4.9 6.3 6.3l2.1-2.1c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1z" stroke="#E9004C" strokeWidth="1.6" />
      </svg>
    ),
    items: [
      {
        q: '¿Necesito tener línea másG antes de portar?',
        a: 'Sí. Activa tu eSIM o SIM física másG primero; sin eso no podemos iniciar el trámite de portabilidad.',
      },
      {
        q: '¿Cómo consigo mi NIP?',
        a: 'Llama o envía un SMS al 611 desde tu línea actual. El NIP es válido por 5 días.',
      },
      {
        q: '¿Cuánto tarda el trámite completo?',
        a: 'Entre unos minutos y 24 horas, dependiendo de tu operador actual.',
      },
    ],
  },
  {
    id: 'suscripcion',
    title: 'Suscripción',
    subtitle: 'Renovación automática, cancelación',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 2v20M17 6H9.5a2.5 2.5 0 0 0 0 5H14a2.5 2.5 0 0 1 0 5H7" stroke="#E9004C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    items: [
      {
        q: '¿Cómo cancelo mi suscripción?',
        a: 'Desde tu panel Mi másG, en la sección Suscripción, puedes desactivar la renovación automática cuando quieras.',
      },
      {
        q: '¿Qué pasa si mi tarjeta es rechazada?',
        a: 'Te avisamos por correo y SMS. Tienes 48 horas para actualizar tu método de pago antes de perder el beneficio.',
      },
    ],
  },
  {
    id: 'afiliados',
    title: 'Programa de afiliados',
    subtitle: 'Comisiones, cobros, panel',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M13.5 6.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm-9 14a5.5 5.5 0 0 1 11 0" stroke="#E9004C" strokeWidth="1.6" />
      </svg>
    ),
    items: [
      {
        q: '¿Cuánto gano por cada referido?',
        a: '$2 MXN de comisión por cada línea activa, todos los meses que siga activa.',
      },
      {
        q: '¿Cómo recibo mi pago?',
        a: 'Registra tu cuenta o billetera en tu panel de afiliado y recibirás el pago automáticamente cada mes.',
      },
    ],
  },
  {
    id: 'cuenta',
    title: 'Mi másG',
    subtitle: 'Cuenta, consumo, contraseña',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="8" r="3.5" stroke="#E9004C" strokeWidth="1.6" />
        <path d="M5 20a7 7 0 0 1 14 0" stroke="#E9004C" strokeWidth="1.6" />
      </svg>
    ),
    items: [
      {
        q: '¿Dónde veo mi consumo de datos?',
        a: 'Inicia sesión en Mi másG y revisa la sección Consumo, actualizada en tiempo real.',
      },
      {
        q: 'Olvidé mi contraseña, ¿cómo la recupero?',
        a: 'En la pantalla de inicio de sesión, toca "¿Olvidaste tu contraseña?" y sigue las instrucciones enviadas a tu correo.',
      },
    ],
  },
]

// ── Icono del acordeón ────────────────────────────────────────────────────────

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24" fill="none"
      style={{ flexShrink: 0, transition: 'transform .2s ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" stroke="#6F7271" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── Página ────────────────────────────────────────────────────────────────────

export default function AyudaPage() {
  const [query, setQuery]     = useState('')
  const [openKey, setOpenKey] = useState<string | null>(null)  // `${categoryId}-${itemIdx}`

  function toggle(key: string) {
    setOpenKey(prev => prev === key ? null : key)
  }

  // Filtro client-side — busca en pregunta y respuesta, case-insensitive
  const filtered = useMemo<FaqCategory[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) return FAQ_DATA
    return FAQ_DATA
      .map(cat => ({
        ...cat,
        items: cat.items.filter(
          item => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
        ),
      }))
      .filter(cat => cat.items.length > 0)
  }, [query])

  const hasResults = filtered.length > 0

  return (
    <div style={{ fontFamily: `var(--font-body, Inter, sans-serif)`, background: '#FFFFFF', color: '#141310', minHeight: '100vh' }}>
      <Header />

      {/* ── HERO + BUSCADOR ──────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg,#141310 0%,#2A140E 55%,#3A1409 100%)',
        padding: 'clamp(48px,7vw,72px) 24px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '-100px', right: '-60px',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(255,107,26,0.28),transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{
            fontFamily: H, fontWeight: 700, fontSize: '13px',
            color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px',
          }}>
            Centro de ayuda
          </div>
          <h1 style={{
            fontFamily: H, fontWeight: 800, fontSize: 'clamp(26px,4vw,36px)',
            color: '#FFFFFF', margin: '0 auto 22px', letterSpacing: '-1px',
          }}>
            ¿En qué te ayudamos?
          </h1>

          {/* Buscador */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: '#FFFFFF', borderRadius: '999px',
            padding: '6px 6px 6px 20px', maxWidth: '520px', margin: '0 auto',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }} aria-hidden>
              <circle cx="11" cy="11" r="7" stroke="#6F7271" strokeWidth="1.8" />
              <path d="m20 20-3.5-3.5" stroke="#6F7271" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Busca por palabra clave, ej. NIP, recarga, eSIM"
              value={query}
              onChange={e => { setQuery(e.target.value); setOpenKey(null) }}
              style={{
                flex: 1, border: 'none', outline: 'none',
                fontSize: '14px', color: '#141310', background: 'transparent',
                fontFamily: 'inherit',
              }}
            />
            <button
              type="button"
              onClick={() => setOpenKey(null)}
              style={{
                fontFamily: H, fontWeight: 700, fontSize: '13px',
                padding: '12px 20px', borderRadius: '999px', border: 'none',
                background: '#E9004C', color: '#FFFFFF', cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              Buscar
            </button>
          </div>
        </div>
      </section>

      {/* ── CATEGORÍAS ───────────────────────────────────────────────── */}
      {!query && (
        <section style={{ padding: '52px 24px 0', maxWidth: '1080px', margin: '0 auto' }}>
          <div
            className="help-cats"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '52px' }}
          >
            {FAQ_DATA.map(cat => (
              <a
                key={cat.id}
                href={`#${cat.id}-faq`}
                style={{
                  display: 'flex', flexDirection: 'column', gap: '10px',
                  background: '#F4F4F4', borderRadius: '16px', padding: '22px',
                  color: '#141310', textDecoration: 'none',
                }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: 'rgba(233,0,76,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {cat.icon}
                </div>
                <span style={{ fontFamily: H, fontWeight: 700, fontSize: '15px', color: '#141310' }}>
                  {cat.title}
                </span>
                <span style={{ fontSize: '12.5px', color: '#6F7271' }}>
                  {cat.subtitle}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* ── FAQs EN ACORDEÓN ─────────────────────────────────────────── */}
      <section style={{ padding: `${query ? '52px' : '0'} 24px 32px`, maxWidth: '800px', margin: '0 auto' }}>

        {query && !hasResults && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#6F7271', fontSize: '15px' }}>
            Sin resultados para <strong style={{ color: '#141310' }}>"{query}"</strong> — prueba con otro término.
          </div>
        )}

        {filtered.map(cat => (
          <div
            key={cat.id}
            id={`${cat.id}-faq`}
            style={{ marginBottom: '44px', scrollMarginTop: '88px' }}
          >
            <h2 style={{ fontFamily: H, fontWeight: 800, fontSize: '22px', color: '#141310', margin: '0 0 16px' }}>
              {cat.title}
            </h2>

            {/* Acordeón — solo un item abierto a la vez en toda la página */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: '#EDEDED', borderRadius: '16px', overflow: 'hidden' }}>
              {cat.items.map((item, idx) => {
                const key = `${cat.id}-${idx}`
                const open = openKey === key
                return (
                  <div key={idx} style={{ background: '#FFFFFF' }}>
                    <button
                      type="button"
                      onClick={() => toggle(key)}
                      aria-expanded={open}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center',
                        justifyContent: 'space-between', gap: '12px',
                        padding: '18px 20px', border: 'none', background: 'transparent',
                        cursor: 'pointer', textAlign: 'left',
                      }}
                    >
                      <span style={{ fontFamily: H, fontWeight: 700, fontSize: '14.5px', color: '#141310', lineHeight: 1.35 }}>
                        {item.q}
                      </span>
                      <ChevronIcon open={open} />
                    </button>
                    {open && (
                      <div style={{ padding: '0 20px 18px' }}>
                        <p style={{ fontSize: '13.5px', color: '#6F7271', lineHeight: 1.6, margin: 0 }}>
                          {item.a}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      {/* ── BANDA DE CONTACTO POR WHATSAPP ───────────────────────────── */}
      <section style={{ padding: '0 24px 88px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          background: '#141310', borderRadius: '24px', padding: '36px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '24px', flexWrap: 'wrap',
        }}>
          <div>
            <div style={{ fontFamily: H, fontWeight: 800, fontSize: '19px', color: '#FFFFFF', marginBottom: '6px' }}>
              ¿No encontraste tu respuesta?
            </div>
            <div style={{ fontSize: '14px', color: '#B7B5AE' }}>
              Escríbenos por WhatsApp, respondemos rápido.
            </div>
          </div>
          <a
            href="https://wa.me/521XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: H, fontWeight: 700, fontSize: '15px',
              padding: '14px 28px', borderRadius: '999px',
              background: '#25D366', color: '#FFFFFF',
              textDecoration: 'none', whiteSpace: 'nowrap',
            }}
          >
            Chatear por WhatsApp
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />

      {/* Responsive */}
      <style>{`
        @media (max-width:880px) {
          .help-cats { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width:560px) {
          .help-cats { grid-template-columns: 1fr !important; }
        }
        input[type=search]::-webkit-search-cancel-button { display: none; }
        input::placeholder { color: #B7B5AE; }
      `}</style>
    </div>
  )
}
