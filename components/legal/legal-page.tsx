import Link from 'next/link'

interface Props {
  eyebrow:     string
  title:       string
  lastUpdated: string
  children:    React.ReactNode
}

export function LegalPage({ eyebrow, title, lastUpdated, children }: Props) {
  return (
    <div style={{ background: '#F4F4F4', color: '#141310', fontFamily: 'var(--font-sans)' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(160deg,#141310,#1e1b17)',
        color: '#fff',
        padding: 'clamp(40px,5vw,64px) clamp(20px,5vw,40px)',
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '.14em',
            textTransform: 'uppercase', color: 'rgba(211,240,10,.85)', marginBottom: 14,
          }}>
            {eyebrow}
          </div>
          <h1 style={{
            fontFamily: 'var(--font-bricolage)', fontWeight: 800,
            fontSize: 'clamp(26px,4vw,42px)', letterSpacing: '-.03em', margin: '0 0 12px',
          }}>
            {title}
          </h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,.5)', margin: 0 }}>
            Última actualización: {lastUpdated}
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(32px,4vw,52px) clamp(20px,5vw,40px) 72px' }}>
        {children}
      </div>

      {/* Bottom nav */}
      <div style={{
        borderTop: '1px solid #E0E0E0',
        padding: '22px clamp(20px,5vw,40px)',
        maxWidth: 720, margin: '0 auto',
        display: 'flex', flexWrap: 'wrap', gap: 14,
      }}>
        <Link href="/" style={{ fontSize: 13, color: '#6F7271', textDecoration: 'none', fontWeight: 600 }}>← Inicio</Link>
        <Link href="/politica-de-reembolsos"  style={{ fontSize: 13, color: '#6F7271', textDecoration: 'none' }}>Política de Reembolsos</Link>
        <Link href="/politica-de-privacidad"  style={{ fontSize: 13, color: '#6F7271', textDecoration: 'none' }}>Privacidad</Link>
        <Link href="/terminos-y-condiciones"  style={{ fontSize: 13, color: '#6F7271', textDecoration: 'none' }}>Términos</Link>
        <Link href="/politica-de-cookies"     style={{ fontSize: 13, color: '#6F7271', textDecoration: 'none' }}>Cookies</Link>
      </div>

    </div>
  )
}

/* ── Shared prose primitives ─────────────────────────────────────────────── */

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-bricolage)', fontWeight: 800,
      fontSize: 'clamp(18px,2.2vw,22px)', letterSpacing: '-.02em',
      color: '#141310', margin: '36px 0 12px',
    }}>
      {children}
    </h2>
  )
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 15, color: '#6F7271', lineHeight: 1.7, margin: '0 0 14px' }}>
      {children}
    </p>
  )
}

export function UL({ children }: { children: React.ReactNode }) {
  return (
    <ul style={{ paddingLeft: 22, margin: '0 0 14px', fontSize: 15, color: '#6F7271', lineHeight: 1.7 }}>
      {children}
    </ul>
  )
}

export function LI({ children }: { children: React.ReactNode }) {
  return <li style={{ marginBottom: 6 }}>{children}</li>
}

export function CalloutBox({ children, color = '#141310' }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{
      background: '#fff', border: `1.5px solid #E0E0E0`,
      borderLeft: `4px solid ${color}`,
      borderRadius: 14, padding: '14px 18px',
      fontSize: 14, color: '#6F7271', lineHeight: 1.65,
      margin: '16px 0',
    }}>
      {children}
    </div>
  )
}

export function DataTable({ rows }: { rows: [string, string, string][] }) {
  return (
    <div style={{ overflowX: 'auto', margin: '16px 0' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
        <thead>
          <tr style={{ background: '#f5ede0' }}>
            {(['Tercero', 'Dato compartido', 'Finalidad'] as const).map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '10px 14px', fontWeight: 700, color: '#6F7271', fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b, c], i) => (
            <tr key={i} style={{ borderTop: '1px solid #f1e8d8', background: i % 2 === 0 ? '#fff' : '#fdf8f0' }}>
              <td style={{ padding: '10px 14px', fontWeight: 700, color: '#141310' }}>{a}</td>
              <td style={{ padding: '10px 14px', color: '#6F7271' }}>{b}</td>
              <td style={{ padding: '10px 14px', color: '#6F7271' }}>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function CookieTable({ rows }: { rows: [string, string, string][] }) {
  return (
    <div style={{ overflowX: 'auto', margin: '16px 0' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
        <thead>
          <tr style={{ background: '#f5ede0' }}>
            {(['Cookie', 'Qué hace', 'Duración'] as const).map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '10px 14px', fontWeight: 700, color: '#6F7271', fontSize: 12 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b, c], i) => (
            <tr key={i} style={{ borderTop: '1px solid #f1e8d8', background: i % 2 === 0 ? '#fff' : '#fdf8f0' }}>
              <td style={{ padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#141310' }}>{a}</td>
              <td style={{ padding: '10px 14px', color: '#6F7271' }}>{b}</td>
              <td style={{ padding: '10px 14px', color: '#6F7271', whiteSpace: 'nowrap' }}>{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
