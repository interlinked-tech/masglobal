import Link from 'next/link'

export const metadata = { title: 'Pago cancelado' }

export default function CheckoutCancelPage() {
  return (
    <div style={{
      background: '#F4F4F4', color: '#1B1F3B',
      fontFamily: 'var(--font-sans)', minHeight: '100vh',
    }}>
      <div style={{ maxWidth: 540, margin: '0 auto', padding: 'clamp(60px,8vw,100px) clamp(20px,5vw,40px)', textAlign: 'center' }}>

        {/* Icon */}
        <div style={{
          width: 72, height: 72, margin: '0 auto 22px',
          borderRadius: '50%', border: '2px solid #E0E0E0',
          background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M6 18L18 6M6 6l12 12" stroke="#9aa6ac" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'var(--font-bricolage)', fontWeight: 800,
          fontSize: 'clamp(26px,3.5vw,38px)', letterSpacing: '-.03em', margin: '0 0 10px',
        }}>
          Pago no completado
        </h1>
        <p style={{ fontSize: 16, color: '#6F7271', margin: '0 0 30px', lineHeight: 1.5 }}>
          No se realizó ningún cargo. Puedes volver a elegir tu plan cuando quieras.
        </p>

        {/* Info cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left' }}>
          <div style={{
            background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 16,
            padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: 22 }}>🔒</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>Tu información está segura</div>
              <div style={{ fontSize: 13, color: '#6F7271', marginTop: 3 }}>
                No guardamos datos de pago ni realizamos cargos hasta que confirmas.
              </div>
            </div>
          </div>
          <div style={{
            background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 16,
            padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'flex-start',
          }}>
            <span style={{ fontSize: 22 }}>💬</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>¿Tuviste algún problema?</div>
              <div style={{ fontSize: 13, color: '#6F7271', marginTop: 3 }}>
                Escríbenos a{' '}
                <a href="mailto:hola@masglobal.mx" style={{ color: '#1B1F3B', fontWeight: 700 }}>
                  hola@masglobal.mx
                </a>{' '}
                y te ayudamos de inmediato.
              </div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
          <Link
            href="/planes"
            style={{
              flex: '1 1 200px', textAlign: 'center',
              background: '#E9004C', color: '#fff',
              fontWeight: 700, fontSize: 15.5,
              padding: 16, borderRadius: 14, textDecoration: 'none',
              boxShadow: '0 6px 14px -4px rgba(233,0,76,.45)',
            }}
          >
            Ver planes →
          </Link>
          <Link
            href="/"
            style={{
              flex: '1 1 160px', textAlign: 'center',
              background: '#fff', border: '2px solid #1B1F3B',
              color: '#1B1F3B', fontWeight: 700, fontSize: 14,
              padding: 14, borderRadius: 14, textDecoration: 'none',
            }}
          >
            Ir al inicio
          </Link>
        </div>

      </div>
    </div>
  )
}
