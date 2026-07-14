'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useCart } from '@/hooks/use-cart'
import { useAuth } from '@/hooks/use-auth'
import { Logo } from '@/components/layout/logo'

const NAV_LINKS = [
  { href: '/planes',    label: 'Destinos' },
  { href: '/planes',    label: 'Planes' },
  { href: '/#negocios', label: 'Negocios' },
  { href: '/referidos', label: 'Afiliados' },
  { href: '/ayuda',     label: 'Ayuda' },
]

export function Navbar() {
  const router = useRouter()
  const { items, open } = useCart()
  const { user, signOut } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const cartCount = items.reduce((s, i) => s + i.quantity, 0)

  async function handleSignOut() {
    await signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        background: '#fff',
        borderBottom: '1px solid #eee',
      }}
    >
      <style>{`
        @media(max-width:768px){[data-nav-links]{display:none!important}}
        [data-nav-link]:hover{opacity:1!important}
        [data-btn-cart]:hover{background:rgba(27,31,59,.06)!important}
        [data-btn-user]:hover{background:rgba(27,31,59,.06)!important}
        [data-cta]:hover{filter:brightness(1.08)}
      `}</style>

      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '18px clamp(20px,5vw,64px)',
          display: 'flex',
          alignItems: 'center',
          gap: 40,
        }}
      >
        {/* Logo */}
        <Link href="/" aria-label="masGlobal inicio" style={{ flexShrink: 0, textDecoration: 'none' }}>
          <Logo size={20} />
        </Link>

        {/* Nav links — desktop */}
        <nav
          data-nav-links
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(18px,2.5vw,36px)',
            flex: 1,
          }}
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href + label}
              href={href}
              data-nav-link
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 14,
                fontWeight: 500,
                color: '#1B1F3B',
                textDecoration: 'none',
                opacity: 0.75,
                whiteSpace: 'nowrap',
                transition: 'opacity .15s',
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>

          {/* CTA */}
          <Link
            href="/planes"
            data-cta
            style={{
              background: '#E9004C',
              color: '#fff',
              fontFamily: 'var(--font-bricolage)',
              fontSize: 14,
              fontWeight: 600,
              padding: '12px 24px',
              borderRadius: 24,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              transition: 'filter .15s',
            }}
          >
            Comprar eSIM
          </Link>

          {/* Cart */}
          <button
            onClick={open}
            aria-label="Abrir carrito"
            data-btn-cart
            style={{
              position: 'relative',
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#1B1F3B',
              borderRadius: 8,
              flexShrink: 0,
              transition: 'background .15s',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            {mounted && cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: '#E9004C',
                  color: '#fff',
                  fontSize: 9,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth */}
          {mounted && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Menu de cuenta"
                data-btn-user
                style={{
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#1B1F3B',
                  borderRadius: 8,
                  flexShrink: 0,
                  transition: 'background .15s',
                  fontFamily: 'inherit',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" style={{ minWidth: 160, borderRadius: 12 }}>
                <DropdownMenuItem onClick={() => router.push('/cuenta')}>
                  Mis eSIMs
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="text-destructive focus:text-destructive"
                  style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  Cerrar sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            mounted && (
              <Link
                href="/login"
                aria-label="Iniciar sesión"
                data-btn-user
                style={{
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#1B1F3B',
                  textDecoration: 'none',
                  flexShrink: 0,
                  borderRadius: 8,
                  transition: 'background .15s',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </Link>
            )
          )}
        </div>
      </div>
    </header>
  )
}
