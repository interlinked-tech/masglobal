import Link from 'next/link'

const FOOTER_COLS = [
  {
    heading: 'Producto',
    links: [
      { label: 'Paquetes',     href: '/#paquetes' },
      { label: 'Portabilidad', href: '/portabilidad' },
      { label: 'Recarga',      href: '/recarga' },
      { label: 'Suscripción',  href: '/suscripcion' },
    ],
  },
  {
    heading: 'Ayuda',
    links: [
      { label: 'Centro de ayuda', href: '/ayuda' },
      { label: 'Cobertura',       href: '/ayuda#cobertura' },
      { label: 'Puntos de venta', href: '/ayuda#puntos' },
      { label: 'Contacto',        href: 'https://wa.me/521XXXXXXXXXX', external: true },
    ],
  },
  {
    heading: 'Mi másG',
    links: [
      { label: 'Iniciar sesión', href: '/mi-masg' },
      { label: 'Crear cuenta',   href: '/mi-masg?modo=registro' },
      { label: 'Consumo',        href: '/mi-masg#consumo' },
    ],
  },
]

const LEGAL_LINKS = [
  { label: 'Términos y Condiciones',        href: '/legal/terminos' },
  { label: 'Política de Privacidad',        href: '/legal/privacidad' },
  { label: 'Registro de ofertas',           href: '/legal/ofertas' },
  { label: 'Colaboración con la justicia',  href: '/legal/justicia' },
]

const LEGALES_LINKS = [
  { label: 'Política de Uso Justo',            href: '/legal/uso-justo' },
  { label: 'Código de Prácticas Comerciales',  href: '/legal/practicas' },
  { label: 'Contrato de Adhesión',             href: '/legal/contrato' },
]

const linkStyle: React.CSSProperties = {
  fontSize: '14px',
  color: '#8A8C8B',
  textDecoration: 'none',
  lineHeight: '1',
}

const headingStyle: React.CSSProperties = {
  fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)",
  fontWeight: 700,
  fontSize: '13px',
  color: '#FFFFFF',
  marginBottom: '4px',
}

export default function Footer() {
  return (
    <footer style={{ background: '#141310', padding: '64px 24px 32px' }}>

      {/* Grid principal: 5 columnas */}
      <div
        className="footer-grid"
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1.1fr',
          gap: '28px',
          paddingBottom: '40px',
          borderBottom: '1px solid #2A2820',
        }}
      >
        {/* Columna 1 — Marca */}
        <div>
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)",
              fontWeight: 800,
              fontSize: '22px',
              color: '#FFFFFF',
              textDecoration: 'none',
              display: 'inline-block',
              marginBottom: '12px',
            }}
          >
            más<span style={{ color: '#E9004C' }}>G</span>
          </Link>
          <p style={{ fontSize: '14px', color: '#8A8C8B', lineHeight: '1.6', maxWidth: '260px', margin: '0 0 12px' }}>
            Conectividad prepago con toda la garra. Sin vueltas, sin letra chica.
          </p>
          <p style={{ fontSize: '12px', color: '#6F6D64', margin: 0 }}>
            Una marca de másGlobal.
          </p>
        </div>

        {/* Columnas 2-4 — Producto / Ayuda / Mi másG */}
        {FOOTER_COLS.map((col) => (
          <div key={col.heading} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={headingStyle}>{col.heading}</div>
            {col.links.map((link) =>
              'external' in link && link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                >
                  {link.label}
                </a>
              ) : (
                <Link key={link.href} href={link.href} style={linkStyle}>
                  {link.label}
                </Link>
              )
            )}
          </div>
        ))}

        {/* Columna 5 — Legal */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={headingStyle}>Legal</div>
          {LEGAL_LINKS.map((link) => (
            <Link key={link.href} href={link.href} style={linkStyle}>
              {link.label}
            </Link>
          ))}
          <div style={{ ...headingStyle, marginTop: '6px' }}>Legales</div>
          {LEGALES_LINKS.map((link) => (
            <Link key={link.href} href={link.href} style={linkStyle}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Barra inferior */}
      <div style={{
        maxWidth: '1240px',
        margin: '0 auto',
        paddingTop: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <span style={{ fontSize: '13px', color: '#6F6D64' }}>
          © 2026 másG. Todos los derechos reservados.
        </span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/legal/terminos"   style={{ fontSize: '13px', color: '#6F6D64', textDecoration: 'none' }}>Términos</Link>
          <Link href="/legal/privacidad" style={{ fontSize: '13px', color: '#6F6D64', textDecoration: 'none' }}>Privacidad</Link>
          <Link href="/legal/practicas"  style={{ fontSize: '13px', color: '#6F6D64', textDecoration: 'none' }}>Legales</Link>
        </div>
      </div>

      {/* Responsive: ≤880px → 2 cols, ≤640px → 1 col */}
      <style>{`
        @media (max-width: 880px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

    </footer>
  )
}
