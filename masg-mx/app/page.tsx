import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import Carousel from '@/components/Carousel'
import PackageCard from '@/components/PackageCard'
import { BoltIcon, EyeIcon, CardIcon, PhoneIcon } from '@/components/icons/TrustIcons'
import { PACKAGES, SLIDES, TRUST_ITEMS, TRAVEL_COUNTRIES } from '@/lib/mock-data'
import type { TrustItem } from '@/lib/mock-data'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

const TRUST_ICON_MAP: Record<TrustItem['iconKey'], React.ReactNode> = {
  bolt:  <BoltIcon />,
  eye:   <EyeIcon />,
  card:  <CardIcon />,
  phone: <PhoneIcon />,
}

export default function HomePage() {
  return (
    <div style={{ fontFamily: `var(--font-body, Inter, sans-serif)`, background: '#FFFFFF', color: '#141310', minHeight: '100vh' }}>

      <Header />

      {/* ── CARRUSEL ───────────────────────────────────── */}
      <Carousel slides={SLIDES} />

      {/* ── HERO ───────────────────────────────────────── */}
      <section style={{ background: '#F4F4F4', padding: '56px 24px 0', overflow: 'hidden' }}>
        <div
          className="hero-grid"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Copy */}
          <div style={{ paddingBottom: '64px' }}>
            <h1
              className="hero-title"
              style={{
                fontFamily: H,
                fontWeight: 800,
                fontSize: 'clamp(40px, 5vw, 56px)',
                lineHeight: 1.05,
                letterSpacing: '-1.5px',
                margin: '0 0 20px',
                color: '#141310',
                textAlign: 'center',
              }}
            >
              Datos que se sienten con toda la{' '}
              <span style={{ color: '#E9004C' }}>garra</span>.
            </h1>
            <p style={{
              fontSize: '18px',
              lineHeight: 1.5,
              color: '#6F7271',
              margin: '0 0 32px',
              maxWidth: '460px',
            }}>
              Elige tu paquete, actívalo en segundos y quédate conectado sin sorpresas.
              Sin planes eternos, sin letra chica.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link
                href="#paquetes"
                style={{
                  fontFamily: H,
                  fontWeight: 700,
                  fontSize: '16px',
                  padding: '16px 32px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#E9004C',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-block',
                  boxShadow: '0 6px 14px -4px rgba(233,0,76,0.45)',
                }}
              >
                Activar mi paquete
              </Link>
              <Link
                href="#paquetes"
                style={{
                  fontFamily: H,
                  fontWeight: 700,
                  fontSize: '16px',
                  padding: '16px 32px',
                  borderRadius: '999px',
                  border: '1.5px solid #141310',
                  background: 'transparent',
                  color: '#141310',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                Ver planes
              </Link>
            </div>
          </div>

          {/* Imagen placeholder */}
          <div style={{ position: 'relative', height: '420px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
            <div style={{
              position: 'absolute',
              top: '20px',
              right: '10%',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: '#FF6B1A',
              opacity: 0.15,
            }} />
            <div style={{
              width: '100%',
              maxWidth: '340px',
              height: '400px',
              borderRadius: '28px 28px 0 0',
              background: 'repeating-linear-gradient(135deg, #EDEDED, #EDEDED 12px, #E4E4E4 12px, #E4E4E4 24px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '24px',
            }}>
              <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: '13px', color: '#8A8C8B' }}>
                [ foto de persona con celular ]
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAQUETES ──────────────────────────────────── */}
      <section id="paquetes" style={{ background: '#F4F4F4', padding: '64px 24px 88px', marginTop: '24px' }}>
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>

          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
          }}>
            <div>
              <div style={{
                fontFamily: H,
                fontWeight: 700,
                fontSize: '13px',
                color: '#FF6B1A',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '8px',
              }}>
                Paquetes
              </div>
              <h2 style={{
                fontFamily: H,
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 36px)',
                margin: 0,
                color: '#141310',
                letterSpacing: '-1px',
              }}>
                Elige cómo te conectas
              </h2>
            </div>
          </div>

          <div
            className="pkg-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '18px',
              paddingTop: '22px',
            }}
          >
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TRAVEL eSIM ──────────────────────────────── */}
      <section id="travel-esim" style={{ background: '#F4F4F4', padding: '88px 24px' }}>
        <div
          className="content-grid"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '56px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{
              fontFamily: H,
              fontWeight: 700,
              fontSize: '13px',
              color: '#FF6B1A',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '8px',
            }}>
              Travel eSIM · másGlobal
            </div>
            <h2 style={{
              fontFamily: H,
              fontWeight: 800,
              fontSize: 'clamp(26px, 3.5vw, 34px)',
              color: '#141310',
              margin: '0 0 16px',
              letterSpacing: '-1px',
              maxWidth: '520px',
            }}>
              Viaja y conéctate sin cambiar de chip.
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#6F7271',
              margin: '0 0 28px',
              maxWidth: '480px',
            }}>
              Activa tu eSIM de viaje en minutos y ten datos apenas aterrizas.
              Ideal para México, Estados Unidos, Canadá y Europa, sin roaming sorpresa.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
              {TRAVEL_COUNTRIES.map((c) => (
                <div
                  key={c}
                  style={{
                    fontFamily: H,
                    fontWeight: 700,
                    fontSize: '13px',
                    padding: '8px 16px',
                    borderRadius: '999px',
                    background: '#FFFFFF',
                    border: '1px solid #EDEDED',
                    color: '#141310',
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
            <a
              href="https://masglobal.mx"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: H,
                fontWeight: 700,
                fontSize: '16px',
                padding: '16px 32px',
                borderRadius: '999px',
                border: 'none',
                background: '#E9004C',
                color: '#FFFFFF',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Ver Travel eSIM
            </a>
          </div>

          {/* Imagen placeholder */}
          <div style={{
            height: '320px',
            borderRadius: '24px',
            background: 'repeating-linear-gradient(135deg, #EDEDED, #EDEDED 12px, #E4E4E4 12px, #E4E4E4 24px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
          }}>
            <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: '13px', color: '#8A8C8B' }}>
              [ ilustración Travel eSIM ]
            </span>
          </div>
        </div>
      </section>

      {/* ── PORTABILIDAD ─────────────────────────────── */}
      <section
        id="portabilidad"
        style={{
          background: 'linear-gradient(160deg, #141310 0%, #2A140E 55%, #3A1409 100%)',
          padding: '88px 24px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Blob decorativo */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '-60px',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,26,0.28), transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div
          className="content-grid-rev"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '56px',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Imagen placeholder */}
          <div style={{
            height: '320px',
            borderRadius: '24px',
            background: 'repeating-linear-gradient(135deg, #232019, #232019 12px, #1c1a15 12px, #1c1a15 24px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
          }}>
            <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: '13px', color: '#8A8C8B' }}>
              [ ilustración de portabilidad ]
            </span>
          </div>

          <div>
            <div style={{
              fontFamily: H,
              fontWeight: 700,
              fontSize: '13px',
              color: '#FF6B1A',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '8px',
            }}>
              Portabilidad
            </div>
            <h2 style={{
              fontFamily: H,
              fontWeight: 800,
              fontSize: 'clamp(26px, 3.5vw, 34px)',
              color: '#FFFFFF',
              margin: '0 0 16px',
              letterSpacing: '-1px',
              maxWidth: '520px',
            }}>
              Trae tu número. Conserva tu esencia.
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#B7B5AE',
              margin: '0 0 28px',
              maxWidth: '480px',
            }}>
              Sin perder tu número de siempre te subes a másG en minutos.
              Nosotros hacemos el trámite, tú solo sigues con tu vida.
            </p>
            <Link
              href="/portabilidad"
              style={{
                fontFamily: H,
                fontWeight: 700,
                fontSize: '16px',
                padding: '16px 32px',
                borderRadius: '999px',
                background: '#E9004C',
                color: '#FFFFFF',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Portar mi número
            </Link>
          </div>
        </div>
      </section>

      {/* ── SUSCRIPCIÓN ──────────────────────────────── */}
      <section id="suscripcion" style={{ background: '#F4F4F4', padding: '88px 24px' }}>
        <div
          className="content-grid"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '56px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{
              fontFamily: H,
              fontWeight: 700,
              fontSize: '13px',
              color: '#FF6B1A',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '8px',
            }}>
              Suscripción
            </div>
            <h2 style={{
              fontFamily: H,
              fontWeight: 800,
              fontSize: 'clamp(26px, 3.5vw, 34px)',
              color: '#141310',
              margin: '0 0 16px',
              letterSpacing: '-1px',
              maxWidth: '520px',
            }}>
              Que se renueve solo, no tú.
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#6F7271',
              margin: '0 0 28px',
              maxWidth: '480px',
            }}>
              Activa la renovación automática de tu paquete favorito y olvídate
              de quedarte sin datos a media semana.
            </p>
            <Link
              href="/suscripcion"
              style={{
                fontFamily: H,
                fontWeight: 700,
                fontSize: '16px',
                padding: '16px 32px',
                borderRadius: '999px',
                border: 'none',
                background: '#E9004C',
                color: '#FFFFFF',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Activar suscripción
            </Link>
          </div>

          {/* Imagen placeholder */}
          <div style={{
            height: '320px',
            borderRadius: '24px',
            background: 'repeating-linear-gradient(135deg, #EDEDED, #EDEDED 12px, #E4E4E4 12px, #E4E4E4 24px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
          }}>
            <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: '13px', color: '#8A8C8B' }}>
              [ ilustración de suscripción ]
            </span>
          </div>
        </div>
      </section>

      {/* ── AFILIADOS ────────────────────────────────── */}
      <section
        id="afiliados"
        style={{
          background: 'linear-gradient(160deg, #141310 0%, #2A140E 55%, #3A1409 100%)',
          padding: '88px 24px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Blob decorativo */}
        <div style={{
          position: 'absolute',
          bottom: '-100px',
          right: '-60px',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(233,0,76,0.3), transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div
          className="content-grid-rev"
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '56px',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Earnings card */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '24px',
            padding: '28px',
          }}>
            <div style={{
              fontFamily: H,
              fontWeight: 700,
              fontSize: '11px',
              color: '#B7B5AE',
              textTransform: 'uppercase',
              letterSpacing: '0.6px',
              marginBottom: '16px',
            }}>
              Con 20 referidos activos
            </div>
            <div style={{
              fontFamily: H,
              fontWeight: 800,
              fontSize: '48px',
              color: '#FF6B1A',
              letterSpacing: '-1px',
              lineHeight: 1,
              marginBottom: '6px',
            }}>
              $40<span style={{ fontSize: '16px', color: '#D8B79E' }}>/mes</span>
            </div>
            <div style={{ fontSize: '13px', color: '#D8D6CF', marginBottom: '20px' }}>
              Sin vender nada. Solo comparte tu enlace con tu gente.
            </div>
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', marginBottom: '20px' }} />

            {[
              'Comisión todos los meses, no solo una vez',
              'Retiras desde tu panel, sin mínimos raros',
            ].map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <div style={{
                  width: '22px', height: '22px', borderRadius: '50%',
                  background: 'rgba(255,107,26,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 12.5 9 17.5 20 6.5" stroke="#FF6B1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={{ fontSize: '13px', color: '#EDEBE4' }}>{item}</span>
              </div>
            ))}
          </div>

          {/* Copy */}
          <div>
            <div style={{
              fontFamily: H,
              fontWeight: 700,
              fontSize: '13px',
              color: '#FF6B1A',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '8px',
            }}>
              Programa de afiliados
            </div>
            <h2 style={{
              fontFamily: H,
              fontWeight: 800,
              fontSize: 'clamp(26px, 3.5vw, 34px)',
              color: '#FFFFFF',
              margin: '0 0 16px',
              letterSpacing: '-1.5px',
              maxWidth: '520px',
            }}>
              Comparte másG. Gana plata real cada mes.
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#B7B5AE',
              margin: '0 0 28px',
              maxWidth: '480px',
            }}>
              Ya recomiendas másG a tu compa. Ahora cóbralo: comparte tu enlace
              y gana comisión por cada persona que active su línea.
            </p>
            <Link
              href="/afiliados"
              style={{
                fontFamily: H,
                fontWeight: 700,
                fontSize: '16px',
                padding: '16px 32px',
                borderRadius: '999px',
                background: '#E9004C',
                color: '#FFFFFF',
                textDecoration: 'none',
                display: 'inline-block',
                boxShadow: '0 12px 30px rgba(233,0,76,0.3)',
              }}
            >
              Quiero ganar con másG
            </Link>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ──────────────────────────────── */}
      <section style={{ padding: '0 24px 88px', maxWidth: '1240px', margin: '0 auto' }}>
        <div
          className="trust-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            borderTop: '1px solid #EDEDED',
            borderBottom: '1px solid #EDEDED',
            padding: '40px 0',
          }}
        >
          {TRUST_ITEMS.map((item) => (
            <div key={item.iconKey} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'rgba(233,0,76,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {TRUST_ICON_MAP[item.iconKey]}
              </div>
              <div style={{
                fontFamily: H,
                fontWeight: 700,
                fontSize: '15px',
                color: '#141310',
              }}>
                {item.title}
              </div>
              <div style={{ fontSize: '13px', color: '#6F7271', lineHeight: 1.5 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />

      {/* Responsive grid breakpoints */}
      <style>{`
        @media (max-width: 1000px) {
          .pkg-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 880px) {
          .hero-grid       { grid-template-columns: 1fr !important; }
          .content-grid    { grid-template-columns: 1fr !important; }
          .content-grid-rev{ grid-template-columns: 1fr !important; }
          .trust-grid      { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-title      { font-size: 40px !important; }
        }
        @media (max-width: 640px) {
          .pkg-grid   { grid-template-columns: 1fr !important; }
          .trust-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

    </div>
  )
}
