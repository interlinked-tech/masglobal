import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '¿Cómo funciona? | masGlobal',
  description: 'Elige tu plan, paga seguro y recibe tu QR. En 3 pasos estás conectado en cualquier parte del mundo.',
}

const STEPS = [
  {
    n: '01',
    bg: '#FF6B1A',
    fg: '#141310',
    fgSub: 'rgba(20,19,16,.72)',
    title: 'Elige tu plan',
    sub: 'Por país o región. Filtra por duración y datos hasta encontrar el plan que se ajuste a tu viaje.',
  },
  {
    n: '02',
    bg: '#141310',
    fg: '#FF6B1A',
    fgSub: 'rgba(255,255,255,.65)',
    title: 'Paga seguro',
    sub: 'Cifrado de extremo a extremo. Paga con tu tarjeta de crédito o débito, sin vueltas ni letras chiquitas.',
  },
  {
    n: '03',
    bg: '#E9004C',
    fg: '#fff',
    fgSub: 'rgba(255,255,255,.82)',
    title: 'Recibe tu QR',
    sub: 'Llega a tu correo y llega a tu WhatsApp. Escanéalo, activa tu eSIM y listo. Conectado antes de aterrizar.',
  },
]

export default function ComoFuncionaPage() {
  return (
    <div style={{ color: '#141310', fontFamily: 'var(--font-sans)', background: '#F4F4F4', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <div
        style={{
          background: 'linear-gradient(160deg, #141310, #1e1b17)',
          padding: 'clamp(52px,7vw,88px) clamp(20px,5vw,40px)',
        }}
      >
        <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '.16em',
              textTransform: 'uppercase',
              color: 'rgba(255,107,26,.9)',
              marginBottom: 16,
            }}
          >
            Guía rápida
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontWeight: 700,
              fontSize: 'clamp(28px,4.5vw,52px)',
              letterSpacing: '-.035em',
              color: '#fff',
              margin: '0 0 16px',
              lineHeight: 1.1,
            }}
          >
            3 pasos y ya.
          </h1>
          <p
            style={{
              fontSize: 'clamp(14px,1.5vw,17px)',
              color: 'rgba(255,255,255,.65)',
              margin: 0,
              lineHeight: 1.6,
              maxWidth: 520,
              marginInline: 'auto',
            }}
          >
            Del clic al avión, sin complicarte. Tu eSIM llega antes de que hagas la maleta.
          </p>
        </div>
      </div>

      {/* ── Steps ── */}
      <div style={{ maxWidth: 1040, margin: '0 auto', padding: 'clamp(40px,6vw,72px) clamp(20px,5vw,40px)' }}>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}
        >
          {STEPS.map(({ n, bg, fg, fgSub, title, sub }) => (
            <div
              key={n}
              style={{
                background: bg,
                borderRadius: 22,
                padding: 'clamp(22px,2.5vw,32px)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 800,
                  fontSize: 32,
                  color: fg,
                  letterSpacing: '-.02em',
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontSize: 'clamp(16px,1.5vw,20px)',
                  fontWeight: 700,
                  color: fg,
                  marginTop: 14,
                  lineHeight: 1.2,
                }}
              >
                {title}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: fgSub,
                  marginTop: 8,
                  lineHeight: 1.5,
                }}
              >
                {sub}
              </div>
            </div>
          ))}
        </div>

        {/* ── CTA ── */}
        <div style={{ textAlign: 'center', marginTop: 'clamp(40px,5vw,64px)' }}>
          <p
            style={{
              fontFamily: 'var(--font-bricolage)',
              fontSize: 'clamp(18px,2.2vw,24px)',
              fontWeight: 700,
              color: '#141310',
              margin: '0 0 20px',
              letterSpacing: '-.02em',
            }}
          >
            ¿Listo para conectarte?
          </p>
          <Link
            href="/planes"
            style={{
              display: 'inline-block',
              background: '#E9004C',
              color: '#fff',
              fontFamily: 'var(--font-bricolage)',
              fontSize: 16,
              fontWeight: 700,
              padding: '16px 40px',
              borderRadius: 100,
              textDecoration: 'none',
              boxShadow: '0 6px 14px -4px rgba(233,0,76,.45)',
            }}
          >
            Ver planes
          </Link>
          <div style={{ marginTop: 14 }}>
            <Link
              href="/que-es-esim"
              style={{
                fontSize: 14,
                color: '#6F7271',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              ¿Qué es una eSIM? →
            </Link>
          </div>
        </div>
      </div>

    </div>
  )
}
