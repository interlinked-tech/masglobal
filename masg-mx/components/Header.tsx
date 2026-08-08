'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { label: 'Paquetes',    href: '/#paquetes' },
  { label: 'Portabilidad', href: '/portabilidad' },
  { label: 'Suscripción', href: '/suscripcion' },
  { label: 'Travel eSIM', href: '/#travel-esim' },
  { label: 'Afiliados',   href: '/afiliados' },
  { label: 'Ayuda',       href: '/ayuda' },
]

export default function Header() {
  const pathname = usePathname()
  const showRecarga = pathname !== '/recarga'

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: '#FFFFFF',
      borderBottom: '1px solid #EDEDED',
    }}>
      <div style={{
        maxWidth: '1320px',
        margin: '0 auto',
        padding: '14px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '20px',
      }}>

        {/* Logo */}
        <Link href="/" style={{
          fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)",
          fontWeight: 800,
          fontSize: '22px',
          letterSpacing: '-0.5px',
          color: '#141310',
          flexShrink: 0,
          textDecoration: 'none',
        }}>
          más<span style={{ color: '#E9004C' }}>G</span>
        </Link>

        {/* Nav — scroll horizontal en pantallas angostas */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '22px',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        } as React.CSSProperties}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)",
                fontWeight: 600,
                fontSize: '14px',
                color: '#141310',
                flexShrink: 0,
                textDecoration: 'none',
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Botones de acción fijos */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {showRecarga && (
            <Link
              href="/recarga"
              style={{
                fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)",
                fontWeight: 700,
                fontSize: '14px',
                padding: '10px 18px',
                borderRadius: '999px',
                background: '#E9004C',
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Recarga
            </Link>
          )}
          <Link
            href="/mi-masg"
            style={{
              fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)",
              fontWeight: 700,
              fontSize: '14px',
              padding: '10px 18px',
              borderRadius: '999px',
              border: '1.5px solid #141310',
              background: 'transparent',
              color: '#141310',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
              display: 'inline-block',
            }}
          >
            Mi másG
          </Link>
        </div>

      </div>
    </header>
  )
}
