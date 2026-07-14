import Link from 'next/link'
import { Logo } from '@/components/layout/logo'

const LEGAL_LINKS = [
  { href: '/politica-de-reembolsos', label: 'Política de Reembolsos' },
  { href: '/politica-de-privacidad', label: 'Privacidad' },
  { href: '/terminos-y-condiciones', label: 'Términos y Condiciones' },
  { href: '/politica-de-cookies',    label: 'Cookies' },
]

export function Footer() {
  return (
    <footer style={{ background: '#F4F4F4' }}>
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '40px clamp(20px,5vw,64px)',
        }}
      >
        {/* Main row: logo + copyright */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <Link href="/" style={{ textDecoration: 'none' }} aria-label="masGlobal inicio">
            <Logo size={16} />
          </Link>
          <p style={{ fontSize: 12, color: '#6F7271', margin: 0 }}>
            © 2026 másGlobal · Todos los derechos reservados
          </p>
        </div>

        {/* Legal links */}
        <div
          style={{
            marginTop: 20,
            paddingTop: 16,
            borderTop: '1px solid #E0E0E0',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px 20px',
          }}
        >
          {LEGAL_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontSize: 11,
                color: '#9AA0A3',
                textDecoration: 'none',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.04em',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
