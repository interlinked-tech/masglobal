import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

// ── Íconos inline ─────────────────────────────────────────────────────────────

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      width: '36px', height: '36px', borderRadius: '10px',
      background: 'rgba(233,0,76,0.1)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      {children}
    </div>
  )
}

const STEPS = [
  {
    title: '1. Regístrate',
    desc: 'Únete al programa y obtén tu enlace de referido personal.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M13.5 6.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm-9 14a5.5 5.5 0 0 1 11 0" stroke="#E9004C" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: '2. Comparte',
    desc: 'Envíalo a tus contactos, redes o comunidad. Cada activación cuenta.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 12.5 9 17.5 20 6.5" stroke="#E9004C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: '3. Registra tu cobro',
    desc: 'Añade tu cuenta o billetera para recibir tu comisión.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="6" width="18" height="13" rx="2" stroke="#E9004C" strokeWidth="1.6" />
        <path d="M3 10h18" stroke="#E9004C" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: '4. Cobra',
    desc: 'Recibe tu comisión mensual directo a tu cuenta.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 2v20M17 6H9.5a2.5 2.5 0 0 0 0 5H14a2.5 2.5 0 0 1 0 5H7" stroke="#E9004C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

// ── Página ────────────────────────────────────────────────────────────────────

export default function AfiliadosPage() {
  return (
    <div style={{ fontFamily: `var(--font-body, Inter, sans-serif)`, background: '#FFFFFF', color: '#141310', minHeight: '100vh' }}>
      <Header />

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section style={{
        background: 'linear-gradient(160deg,#141310 0%,#2A140E 55%,#3A1409 100%)',
        padding: 'clamp(60px,8vw,88px) 24px clamp(56px,7vw,80px)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Blobs decorativos */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: '340px', height: '340px', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(255,107,26,0.35),transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-100px', left: '-60px',
          width: '280px', height: '280px', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(233,0,76,0.3),transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div
          className="aff-hero-grid"
          style={{
            maxWidth: '1240px', margin: '0 auto', position: 'relative',
            display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '48px', alignItems: 'center',
          }}
        >
          {/* Columna izquierda — texto principal */}
          <div>
            {/* Badge eyebrow */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              whiteSpace: 'nowrap',
              background: 'rgba(255,107,26,0.14)', border: '1px solid rgba(255,107,26,0.4)',
              color: '#FF6B1A',
              fontFamily: H, fontWeight: 700, fontSize: '12px', letterSpacing: '0.6px',
              padding: '8px 16px', borderRadius: '999px', textTransform: 'uppercase',
              marginBottom: '20px',
            }}>
              🔥 Más Garra
            </div>

            <h1 style={{
              fontFamily: H, fontWeight: 800,
              fontSize: 'clamp(30px,4.5vw,48px)',
              lineHeight: 1.05, color: '#FFFFFF', margin: '0 0 18px', letterSpacing: '-1.5px',
            }}>
              Comparte másG.<br />
              Gana <span style={{ color: '#FF6B1A' }}>plata real</span> cada mes.
            </h1>

            <p style={{
              fontSize: '16px', lineHeight: 1.6, color: '#D8D6CF',
              margin: '0 0 28px', maxWidth: '480px',
            }}>
              Ya recomiendas másG a tu compa, a tu prima, al de la tienda. Ahora cóbralo. Comparte tu enlace y gana comisión por cada persona que active su línea.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link
                href="/mi-masg"
                style={{
                  display: 'inline-block',
                  fontFamily: H, fontWeight: 700, fontSize: '16px',
                  padding: '16px 34px', borderRadius: '999px',
                  background: '#E9004C', color: '#FFFFFF',
                  boxShadow: '0 12px 30px rgba(233,0,76,0.35)',
                  textDecoration: 'none',
                }}
              >
                Quiero ganar con másG
              </Link>
              <Link
                href="/mi-masg"
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  fontFamily: H, fontWeight: 700, fontSize: '15px',
                  color: '#FFFFFF', textDecoration: 'none',
                  padding: '16px 8px',
                }}
              >
                Ver mi panel →
              </Link>
            </div>
          </div>

          {/* Columna derecha — calculadora estática */}
          <div style={{
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '24px', padding: '28px',
          }}>
            <div style={{
              fontFamily: H, fontWeight: 700, fontSize: '12px',
              color: '#B7B5AE', textTransform: 'uppercase', letterSpacing: '0.6px',
              marginBottom: '16px',
            }}>
              Calcula lo que puedes ganar
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* 5 referidos */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(255,255,255,0.05)', borderRadius: '14px', padding: '16px 18px',
              }}>
                <span style={{ fontSize: '14px', color: '#D8D6CF' }}>5 referidos activos</span>
                <span style={{ fontFamily: H, fontWeight: 800, fontSize: '18px', color: '#FFFFFF' }}>
                  $10<span style={{ fontSize: '12px', color: '#8A8C8B', fontWeight: 400 }}>/mes</span>
                </span>
              </div>

              {/* 20 referidos — destacado */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(255,107,26,0.12)', border: '1px solid rgba(255,107,26,0.3)',
                borderRadius: '14px', padding: '16px 18px',
              }}>
                <span style={{ fontSize: '14px', color: '#FFFFFF', fontWeight: 700 }}>20 referidos activos</span>
                <span style={{ fontFamily: H, fontWeight: 800, fontSize: '20px', color: '#FF6B1A' }}>
                  $40<span style={{ fontSize: '12px', color: '#D8B79E', fontWeight: 400 }}>/mes</span>
                </span>
              </div>

              {/* 50 referidos */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                background: 'rgba(255,255,255,0.05)', borderRadius: '14px', padding: '16px 18px',
              }}>
                <span style={{ fontSize: '14px', color: '#D8D6CF' }}>50 referidos activos</span>
                <span style={{ fontFamily: H, fontWeight: 800, fontSize: '18px', color: '#FFFFFF' }}>
                  $100<span style={{ fontSize: '12px', color: '#8A8C8B', fontWeight: 400 }}>/mes</span>
                </span>
              </div>
            </div>

            <p style={{ fontSize: '11.5px', color: '#8A8C8B', margin: '14px 0 0', lineHeight: 1.5 }}>
              $2 MXN de comisión por cada línea activa, todos los meses que siga activa.
            </p>
          </div>
        </div>
      </section>

      {/* ── CÓMO FUNCIONA ──────────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(52px,7vw,80px) 24px clamp(52px,7vw,88px)', maxWidth: '960px', margin: '0 auto' }}>

        {/* Encabezado de sección */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{
            fontFamily: H, fontWeight: 700, fontSize: '13px',
            color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px',
          }}>
            Así de fácil
          </div>
          <h2 style={{
            fontFamily: H, fontWeight: 800, fontSize: 'clamp(22px,3vw,30px)',
            color: '#141310', margin: 0,
          }}>
            Cuatro pasos y ya estás ganando
          </h2>
        </div>

        {/* Grid de 4 pasos */}
        <div
          className="aff-steps-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '18px', marginBottom: '56px' }}
        >
          {STEPS.map(({ title, desc, icon }) => (
            <div key={title} style={{
              background: '#F4F4F4', borderRadius: '16px', padding: '22px',
              display: 'flex', flexDirection: 'column', gap: '10px',
            }}>
              <IconBox>{icon}</IconBox>
              <div style={{ fontFamily: H, fontWeight: 700, fontSize: '15px', color: '#141310' }}>
                {title}
              </div>
              <div style={{ fontSize: '13.5px', color: '#6F7271', lineHeight: 1.5 }}>
                {desc}
              </div>
            </div>
          ))}
        </div>

        {/* CTA final */}
        <div style={{
          background: 'linear-gradient(135deg,#141310 0%,#2A140E 60%,#3A1409 100%)',
          borderRadius: '24px', padding: 'clamp(36px,5vw,52px) clamp(24px,4vw,48px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
          gap: '20px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: '-60px', right: '-60px',
            width: '220px', height: '220px', borderRadius: '50%',
            background: 'radial-gradient(circle,rgba(255,107,26,0.25),transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            fontFamily: H, fontWeight: 700, fontSize: '12px',
            color: '#FF6B1A', textTransform: 'uppercase', letterSpacing: '1px',
          }}>
            Empieza ahora
          </div>
          <h3 style={{
            fontFamily: H, fontWeight: 800, fontSize: 'clamp(20px,3vw,28px)',
            color: '#FFFFFF', margin: 0, letterSpacing: '-0.5px', maxWidth: '480px',
          }}>
            Tu red ya existe. Ahora ponla a trabajar.
          </h3>
          <p style={{ fontSize: '15px', color: '#B7B5AE', margin: 0, maxWidth: '400px', lineHeight: 1.6 }}>
            Únete al programa, comparte tu enlace y recibe comisión cada mes sin hacer nada extra.
          </p>
          <Link
            href="/mi-masg"
            style={{
              display: 'inline-block',
              fontFamily: H, fontWeight: 700, fontSize: '16px',
              padding: '16px 36px', borderRadius: '999px',
              background: '#E9004C', color: '#FFFFFF',
              boxShadow: '0 12px 30px rgba(233,0,76,0.4)',
              textDecoration: 'none',
            }}
          >
            Quiero ganar con másG
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />

      {/* Responsive */}
      <style>{`
        @media (max-width:900px) {
          .aff-hero-grid  { grid-template-columns: 1fr !important; }
          .aff-steps-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width:560px) {
          .aff-steps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
