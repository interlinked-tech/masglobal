export const dynamic = 'force-dynamic'

import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { LandingPlanes } from '@/components/landing/landing-planes'
import { LandingFaq } from '@/components/landing/landing-faq'
import type { EsimPackage } from '@/types'

// ── Shared layout helpers ──────────────────────────────────────────────────

const SECTION = {
  padding: 'clamp(40px,6vw,88px) clamp(20px,5vw,40px)',
  maxWidth: 1280,
  margin: '0 auto',
} as const

// ── Page ──────────────────────────────────────────────────────────────────

const CURATED_CODES  = ['MX', 'US', 'ES', 'BR', 'FR', 'JP', 'CO', 'IT']
const REGIONAL_CODES = ['Europe', 'Asia', 'Africa', 'Oceania', 'Caribbean Islands', 'North America', 'South America']

function flagEmoji(code: string): string {
  return [...code.toUpperCase()].map(c =>
    String.fromCodePoint(0x1F1E6 + c.charCodeAt(0) - 0x41)
  ).join('')
}

export default async function HomePage() {
  const supabase = await createClient()

  const [curatedResults, regionalResults] = await Promise.all([
    Promise.all(
      CURATED_CODES.map(code =>
        supabase
          .from('esim_packages')
          .select('*')
          .eq('is_active', true)
          .contains('countries', [code])
          .gt('data_gb', 0)
          .order('price_usd', { ascending: true })
          .limit(1)
      )
    ),
    Promise.all(
      REGIONAL_CODES.map(code =>
        supabase
          .from('esim_packages')
          .select('*')
          .eq('is_active', true)
          .contains('countries', [code])
          .gt('data_gb', 0)
          .order('price_usd', { ascending: true })
          .limit(1)
      )
    ),
  ])

  const packages = curatedResults
    .map(r => r.data?.[0])
    .filter((p): p is EsimPackage => p != null)

  const regionalPackages = regionalResults
    .map(r => r.data?.[0])
    .filter((p): p is EsimPackage => p != null)

  const heroPkg = packages[0]

  return (
    <div style={{ color: '#1B1F3B', overflowX: 'hidden', fontFamily: 'var(--font-sans)' }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <div style={{ background: '#F4F4F4', padding: '56px clamp(20px,5vw,64px) 0' }}>
        <style>{`@media(max-width:768px){[data-hero-layout]{grid-template-columns:1fr!important;gap:28px!important}}`}</style>
        <div
          data-hero-layout
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 0.85fr',
            gap: 48,
            alignItems: 'center',
          }}
        >

          {/* Left col */}
          <div>

            {/* Kicker */}
            <div
              style={{
                fontSize: 12,
                color: '#E9004C',
                letterSpacing: '0.1em',
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 600,
                marginBottom: 16,
                textTransform: 'uppercase',
              }}
            >
              MÁS GENIAL, EN CUALQUIER PARTE
            </div>

            {/* H1 */}
            <h1
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 600,
                fontSize: 'clamp(30px,3.8vw,50px)',
                color: '#1B1F3B',
                lineHeight: 1.14,
                letterSpacing: '-0.01em',
                margin: '0 0 18px',
                maxWidth: 520,
              }}
            >
              Tu eSIM lista antes de que abordes.
            </h1>

            {/* Subcopy */}
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(14px,1.3vw,16px)',
                color: '#6F7271',
                lineHeight: 1.6,
                maxWidth: 440,
                margin: '0 0 28px',
                fontWeight: 400,
              }}
            >
              Conéctate al instante en más de 200 destinos. La eSIM de confianza, ahora sin fronteras.
            </p>

            {/* Destination search */}
            <form
              action="/planes"
              method="get"
              style={{
                background: '#fff',
                borderRadius: 16,
                padding: 8,
                display: 'flex',
                gap: 8,
                boxShadow: '0 6px 20px rgba(27,31,59,0.10)',
                maxWidth: 440,
              }}
            >
              <input
                name="destino"
                placeholder="¿A dónde viajas?"
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  fontSize: 14,
                  color: '#1B1F3B',
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontFamily: 'var(--font-sans)',
                  minWidth: 0,
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#1B1F3B',
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 600,
                  padding: '12px 22px',
                  borderRadius: 10,
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-bricolage)',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                Buscar
              </button>
            </form>

            {/* Trust strip */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'clamp(14px,2.5vw,28px)',
                marginTop: 32,
                paddingBottom: 'clamp(32px,4vw,52px)',
              }}
            >
              <span style={{ fontSize: 13, color: '#6F7271', display: 'flex', alignItems: 'center', gap: 5 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#FFB100" stroke="#FFB100" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                4.8/5 valoración
              </span>
              <span style={{ fontSize: 13, color: '#6F7271', display: 'flex', alignItems: 'center', gap: 5 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6F7271" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Pago seguro
              </span>
              <span style={{ fontSize: 13, color: '#6F7271', display: 'flex', alignItems: 'center', gap: 5 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#6F7271" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                Activación instantánea
              </span>
            </div>
          </div>

          {/* Right col — hero photo + price badge */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                height: 'clamp(260px,42vw,460px)',
                borderRadius: 24,
                overflow: 'hidden',
              }}
            >
              <Image
                src="/images/jeshoots-com-mSESwdMZr-A-unsplash.jpg"
                alt="Viajero revisando su teléfono listo para el siguiente destino"
                fill
                style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                sizes="(max-width:768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Price badge */}
            {heroPkg && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 20,
                  left: 20,
                  background: '#fff',
                  borderRadius: 14,
                  padding: '12px 16px',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  zIndex: 1,
                }}
              >
                <span style={{ fontSize: 22, lineHeight: 1 }}>
                  {flagEmoji(heroPkg.countries[0] ?? 'MX')}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-bricolage)',
                      fontWeight: 600,
                      fontSize: 13.5,
                      color: '#1B1F3B',
                      lineHeight: 1.2,
                    }}
                  >
                    {heroPkg.data_gb} GB · {heroPkg.validity_days} días
                  </div>
                  <div
                    style={{
                      color: '#E9004C',
                      fontWeight: 700,
                      fontSize: 13,
                      fontFamily: 'var(--font-bricolage)',
                    }}
                  >
                    desde ${heroPkg.price_usd.toFixed(2)} USD
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ── FRANJA EDITORIAL (CO₂) ────────────────────────────────────── */}
      <div style={{ background: '#1B1F3B', marginTop: 'clamp(24px,3vw,40px)' }}>
        <div
          style={{
            ...SECTION,
            padding: 'clamp(32px,4vw,56px) clamp(20px,5vw,40px)',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(22px,3.4vw,40px)',
              letterSpacing: '-.025em',
              color: '#fff',
              margin: '0 0 10px',
            }}
          >
            Conectarte también cuida el planeta
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(13px,1.3vw,16px)',
              color: 'rgba(255,255,255,.72)',
              margin: 0,
              fontWeight: 400,
            }}
          >
            106g menos de CO₂ por cada eSIM. Sin plástico, sin envíos, sin residuo.
          </p>
        </div>
      </div>

      {/* ── CÓMO FUNCIONA ─────────────────────────────────────────────── */}
      <div id="como" style={{ background: '#F4F4F4', scrollMarginTop: 74 }}>
        <div style={{ ...SECTION, paddingBottom: 0 }}>
          <h2
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(24px,3.4vw,40px)',
              letterSpacing: '-.02em',
              color: '#1B1F3B',
              margin: '0 0 4px',
            }}
          >
            3 pasos y ya. ✦
          </h2>
          <p style={{ fontSize: 'clamp(13.5px,1.4vw,16px)', color: '#6F7271', margin: '0 0 24px', fontWeight: 400 }}>
            Del clic al avión, sin complicarte.
          </p>
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}
          >
            {[
              { n: '01', bg: '#FFB100', fg: '#1B1F3B', fgSub: 'rgba(27,31,59,.72)', title: 'Elige tu plan',  sub: 'Por país o región. Filtra por duración y datos hasta encontrar el plan que se ajuste a tu viaje.' },
              { n: '02', bg: '#1B1F3B', fg: '#FFB100', fgSub: 'rgba(255,255,255,.65)', title: 'Paga seguro', sub: 'Cifrado de extremo a extremo. Paga con tu tarjeta de crédito o débito, sin vueltas ni letras chiquitas.' },
              { n: '03', bg: '#E9004C', fg: '#fff', fgSub: 'rgba(255,255,255,.82)', title: 'Recibe tu QR',  sub: 'Llega a tu correo y llega a tu WhatsApp. Escanéalo, activa tu eSIM y listo. Conectado antes de aterrizar.' },
            ].map(({ n, bg, fg, fgSub, title, sub }) => (
              <div
                key={n}
                style={{
                  background: bg,
                  borderRadius: 20,
                  padding: 'clamp(18px,2vw,26px)',
                  minHeight: 150,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 28, color: fg }}>
                  {n}
                </div>
                <div style={{ fontSize: 'clamp(15px,1.4vw,18px)', fontWeight: 700, color: fg, marginTop: 10 }}>
                  {title}
                </div>
                <div style={{ fontSize: 12.5, color: fgSub, marginTop: 4, lineHeight: 1.35 }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PLANES (populares + regional) ─────────────────────────────── */}
      <div id="planes" style={{ background: '#fff', scrollMarginTop: 74 }}>
        <div style={{ ...SECTION, paddingBottom: 'clamp(40px,6vw,80px)' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: 18,
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 600,
                  fontSize: 'clamp(22px,3.2vw,30px)',
                  letterSpacing: '-.015em',
                  color: '#1B1F3B',
                  margin: 0,
                }}
              >
                Los más pedidos
              </h2>
              <p style={{ fontSize: 'clamp(13.5px,1.4vw,16px)', color: '#6F7271', margin: '6px 0 0', fontWeight: 400 }}>
                Elige destino. Conectividad garantizada.
              </p>
            </div>
            <Link
              href="/planes"
              style={{ fontSize: 14, fontWeight: 700, color: '#E9004C', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              Ver todos los planes →
            </Link>
          </div>
          <LandingPlanes packages={packages} regionalPackages={regionalPackages} />
        </div>
      </div>

      {/* ── B2B ───────────────────────────────────────────────────────── */}
      <div id="negocios" style={{ background: '#1B1F3B' }}>
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: 'clamp(48px,6.5vw,80px) clamp(20px,5vw,40px)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 40,
          }}
        >
          {/* Copy block */}
          <div style={{ flex: '1 1 360px', minWidth: 280 }}>
            <div
              style={{
                fontSize: 11,
                color: '#FFB100',
                letterSpacing: '0.1em',
                fontWeight: 600,
                fontFamily: 'var(--font-bricolage)',
                marginBottom: 12,
                textTransform: 'uppercase',
              }}
            >
              PARA EMPRESAS
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 600,
                fontSize: 'clamp(22px,2.8vw,32px)',
                color: '#fff',
                lineHeight: 1.2,
                margin: '0 0 12px',
                maxWidth: 480,
              }}
            >
              Conectividad para equipos que viajan.
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(13px,1.3vw,15px)',
                color: '#C8CAD8',
                margin: '0 0 24px',
                maxWidth: 440,
                lineHeight: 1.6,
                fontWeight: 400,
              }}
            >
              Un panel, todas las eSIMs de tu empresa, una sola factura, soporte prioritario.
            </p>
            <Link
              href="/ayuda"
              style={{
                display: 'inline-block',
                background: '#fff',
                color: '#1B1F3B',
                fontSize: 14,
                fontWeight: 600,
                padding: '13px 26px',
                borderRadius: 24,
                textDecoration: 'none',
                fontFamily: 'var(--font-bricolage)',
              }}
            >
              Hablar con ventas
            </Link>
          </div>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, flexShrink: 0 }}>
            {[
              { stat: '1 factura', label: 'para todo el equipo' },
              { stat: '24/7',      label: 'soporte prioritario'  },
            ].map(({ stat, label }) => (
              <div
                key={stat}
                style={{
                  background: '#262b4a',
                  borderRadius: 16,
                  padding: 22,
                  textAlign: 'center',
                  minWidth: 130,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-bricolage)',
                    fontSize: 22,
                    fontWeight: 700,
                    color: '#fff',
                  }}
                >
                  {stat}
                </div>
                <div style={{ fontSize: 12, color: '#9EA1B5', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ¿POR QUÉ masGlobal? ──────────────────────────────────────── */}
      <div style={{ background: '#F4F4F4' }}>
        <div style={{ ...SECTION, paddingBottom: 0 }}>
          <h2
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(24px,3.4vw,40px)',
              letterSpacing: '-.02em',
              color: '#1B1F3B',
              margin: '0 0 22px',
              maxWidth: 620,
            }}
          >
            Dile adiós al roaming 🙄
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>

            {/* Roaming card */}
            <div
              style={{
                background: '#fff',
                border: '1.5px solid #E0E0E0',
                borderRadius: 20,
                padding: 'clamp(18px,2vw,26px)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '.06em',
                  textTransform: 'uppercase',
                  color: '#6F7271',
                  marginBottom: 14,
                }}
              >
                Roaming tradicional
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {['Cobros sorpresa al volver', 'Activar líneas, llamar al operador', 'Sin control ni transparencia'].map(t => (
                  <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: '#6F7271' }}>
                    <span
                      style={{
                        width: 20, height: 20, flex: 'none',
                        borderRadius: '50%', background: '#F0F0F0', color: '#9AA0A3',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 800,
                      }}
                    >✕</span>
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* masGlobal card */}
            <div
              style={{
                background: '#1B1F3B',
                borderRadius: 20,
                padding: 'clamp(18px,2vw,26px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute', right: -24, top: -24,
                  width: 120, height: 120, borderRadius: '50%',
                  background: 'rgba(255,177,0,.12)',
                }}
              />
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '.06em',
                  textTransform: 'uppercase',
                  color: '#FFB100',
                  marginBottom: 14,
                }}
              >
                Con masGlobal
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11, position: 'relative' }}>
                {['Precio fijo, sin sorpresas', 'Activas con un QR en 60s', 'Conectividad garantizada al instante'].map(t => (
                  <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: '#fff', fontWeight: 600 }}>
                    <span
                      style={{
                        width: 20, height: 20, flex: 'none',
                        borderRadius: '50%', background: '#FFB100', color: '#1B1F3B',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 800,
                      }}
                    >✓</span>
                    {t}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── TESTIMONIAL ───────────────────────────────────────────────── */}
      <div style={{ background: '#F4F4F4' }}>
        <div
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding: '0 clamp(20px,5vw,40px) clamp(40px,6vw,80px)',
          }}
        >
          <div
            style={{
              background: '#fff',
              border: '1.5px solid #E0E0E0',
              borderRadius: 24,
              padding: 'clamp(22px,3vw,40px)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontSize: 54,
                lineHeight: 0.5,
                color: '#E9004C',
                height: 26,
              }}
            >
              "
            </div>
            <p
              style={{
                fontSize: 'clamp(17px,2.2vw,24px)',
                lineHeight: 1.4,
                color: '#1B1F3B',
                fontWeight: 600,
                margin: '10px 0 20px',
                letterSpacing: '-.01em',
              }}
            >
              Aterricé en Lisboa con internet antes de salir del avión. La activación fue tan rápida que ni lo sentí.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {/* Avatar placeholder */}
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: '50%',
                  flex: 'none',
                  background: '#1B1F3B',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.10) 0 2px, transparent 2px 11px)',
                  }}
                />
              </div>
              <div>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: '#1B1F3B' }}>Valeria M.</div>
                <div style={{ fontSize: 12, color: '#6F7271' }}>CDMX → Portugal 🇵🇹</div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 14, color: '#E9004C', letterSpacing: 1 }}>★★★★★</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <div style={{ background: '#F4F4F4' }}>
        <div
          style={{
            maxWidth: 900,
            margin: '0 auto',
            padding: '0 clamp(20px,5vw,40px) clamp(40px,6vw,80px)',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(24px,3.4vw,40px)',
              letterSpacing: '-.02em',
              color: '#1B1F3B',
              margin: '0 0 22px',
            }}
          >
            Dudas rápidas
          </h2>
          <LandingFaq />
        </div>
      </div>

      {/* ── FINAL CTA ─────────────────────────────────────────────────── */}
      <div style={{ background: '#1B1F3B' }}>
        <div
          style={{
            maxWidth: 1000,
            margin: '0 auto',
            padding: 'clamp(40px,6vw,80px) clamp(20px,5vw,40px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 28,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 340px', minWidth: 280 }}>
            <h2
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 700,
                fontSize: 'clamp(30px,4.2vw,52px)',
                lineHeight: 0.98,
                letterSpacing: '-.03em',
                color: '#fff',
                margin: 0,
              }}
            >
              Empaca. Nosotros te{' '}
              <span style={{ color: '#FFB100' }}>conectamos.</span>
            </h2>
            <p style={{ fontSize: 'clamp(14px,1.5vw,16px)', color: 'rgba(255,255,255,.72)', margin: '16px 0 0', fontWeight: 400 }}>
              Activa tu eSIM antes de despegar y aterriza en línea.
            </p>
          </div>
          <div style={{ flex: '0 1 300px', minWidth: 240 }}>
            <Link
              href="/planes"
              style={{
                display: 'block',
                textAlign: 'center',
                background: '#E9004C',
                color: '#fff',
                fontWeight: 700,
                fontSize: 16,
                padding: 17,
                borderRadius: 24,
                textDecoration: 'none',
                boxShadow: '0 8px 18px -6px rgba(233,0,76,.5)',
                fontFamily: 'var(--font-bricolage)',
              }}
              className="hover:brightness-105 hover:-translate-y-px transition-all"
            >
              Ver planes →
            </Link>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: 8,
                marginTop: 16,
              }}
            >
              {[
                {
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                  label: 'Pago seguro',
                },
                {
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                  label: 'QR en 60s',
                },
                {
                  icon: (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                  label: '24/7',
                },
              ].map(({ icon, label }, i, a) => (
                <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ display: 'inline-flex', color: 'rgba(255,255,255,.6)' }}>{icon}</span>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,.6)' }}>{label}</span>
                  {i < a.length - 1 && <span style={{ color: 'rgba(255,255,255,.25)', marginLeft: 3 }}>·</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
