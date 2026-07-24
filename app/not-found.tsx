import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{
      background: '#F4F4F4',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-sans)',
      color: '#141310',
      position: 'relative',
      overflow: 'hidden',
      padding: 'clamp(40px,6vw,80px) clamp(20px,5vw,40px)',
    }}>
      <style>{`
        .nf-btn-primary:hover  { transform: translateY(-1px); opacity: .88; }
        .nf-btn-secondary:hover { transform: translateY(-1px); }
      `}</style>

      {/* 3 dots top-left — same pattern as navbar */}
      <div style={{ position: 'absolute', top: 32, left: 32, display: 'flex', gap: 6 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#E9004C' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#141310' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#141310' }} />
      </div>

      {/* Accent: green dot top-right */}
      <div style={{
        position: 'absolute', top: 36, right: 36,
        width: 9, height: 9, borderRadius: '50%', background: '#141310',
      }} />

      {/* Accent: lime dot bottom-right */}
      <div style={{
        position: 'absolute', bottom: 32, right: 40,
        width: 16, height: 16, borderRadius: '50%', background: '#FF6B1A',
      }} />

      {/* Accent: circle outline bottom-left */}
      <div style={{
        position: 'absolute', bottom: 28, left: 40,
        width: 24, height: 24, borderRadius: '50%',
        border: '2px solid #141310', opacity: 0.25,
      }} />

      {/* Content */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center',
      }}>

        {/* 404 — middle "0" rotated 15° */}
        <div style={{
          fontFamily: 'var(--font-bricolage)',
          fontWeight: 800,
          fontSize: 'clamp(96px,13vw,140px)',
          letterSpacing: '-4px',
          color: '#141310',
          lineHeight: 1,
          userSelect: 'none',
          marginBottom: 4,
        }}>
          4<span style={{ display: 'inline-block', transform: 'rotate(15deg)' }}>0</span>4
        </div>

        {/* Eyebrow */}
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: '#E9004C',
          marginBottom: 32,
        }}>
          Sin cobertura en esta ruta
        </div>

        {/* Title */}
        <h1 style={{
          fontFamily: 'var(--font-bricolage)',
          fontWeight: 700,
          fontSize: 'clamp(26px,4vw,38px)',
          letterSpacing: '-.03em',
          color: '#141310',
          maxWidth: 520,
          margin: '0 0 16px',
          lineHeight: 1.15,
        }}>
          Te perdiste… pero no te preocupes 🧭
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 18,
          color: '#141310',
          opacity: 0.75,
          maxWidth: 420,
          margin: '0 0 44px',
          lineHeight: 1.6,
        }}>
          Esta página no existe. Tu próximo destino sí.
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link
            href="/planes"
            className="nf-btn-primary"
            style={{
              display: 'inline-block',
              padding: '15px 34px',
              borderRadius: 100,
              background: '#E9004C',
              color: '#F4F4F4',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 15,
              textDecoration: 'none',
              transition: 'transform .15s, opacity .15s',
              boxShadow: '0 6px 14px -4px rgba(249,16,12,.45)',
            }}
          >
            Ver planes
          </Link>
          <Link
            href="/"
            className="nf-btn-secondary"
            style={{
              display: 'inline-block',
              padding: '15px 34px',
              borderRadius: 100,
              background: 'transparent',
              color: '#141310',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 15,
              textDecoration: 'none',
              border: '2px solid #141310',
              transition: 'transform .15s',
            }}
          >
            Volver al inicio
          </Link>
        </div>

        {/* Footer label */}
        <div style={{
          marginTop: 72,
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          color: '#141310',
          opacity: 0.5,
        }}>
          Error 404 · Donde vayas, lleva algo de aquí
        </div>
      </div>
    </div>
  )
}
