'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { ShoppingCart, User, LogOut, ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useCart } from '@/hooks/use-cart'
import { useAuth } from '@/hooks/use-auth'

const MAS_LINKS = [
  { href: '/que-es-esim', label: '¿Qué es una eSIM?' },
  { href: '/ayuda',       label: 'Ayuda' },
]

export function Navbar() {
  const pathname = usePathname()
  const router   = useRouter()
  const { items, open } = useCart()
  const { user, signOut } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const cartCount = items.reduce((s, i) => s + i.quantity, 0)
  const isHome    = pathname === '/'

  async function handleSignOut() {
    await signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{
        background: 'rgba(251,243,228,.86)',
        borderColor: 'rgba(236,220,194,.9)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <div
        className="mx-auto flex h-[64px] items-center px-[clamp(16px,4vw,40px)]"
        style={{ maxWidth: 1120 }}
      >

        {/* Logo */}
        <Link href="/" aria-label="UAIRA inicio" style={{ flexShrink: 0 }}>
          <Image
            src="/logo-uaira.png"
            alt="UAIRA"
            width={1446}
            height={534}
            style={{ height: 44, width: 'auto', display: 'block' }}
          />
        </Link>

        {/* Centro — visible >= 820 px, distribuido a lo ancho */}
        <nav
          className="hidden items-center text-sm"
          style={{ display: 'none' }}
          data-nav-links
        >
          <style>{`
            @media(min-width:820px){
              [data-nav-links]{
                display:flex !important;
                flex:1;
                align-items:center;
                justify-content:center;
                gap:clamp(18px,2.8vw,44px);
                padding:0 clamp(10px,2vw,28px);
              }
            }
          `}</style>

          {/* Planes — único botón sólido del header */}
          <Link
            href="/planes"
            className="inline-flex items-center whitespace-nowrap font-bold rounded-full transition-all hover:brightness-105 hover:-translate-y-px"
            style={{
              background: '#f9100c',
              color: '#fbf3e4',
              fontSize: 13.5,
              padding: '7px 18px',
              boxShadow: '0 6px 14px -4px rgba(249,16,12,.48)',
            }}
          >
            Planes
          </Link>

          {/* Raíz del Lugar */}
          <Link
            href="/raiz-del-lugar"
            className="font-semibold whitespace-nowrap hover:opacity-80 transition-opacity"
            style={{ color: '#2f6f4e' }}
          >
            Raíz del Lugar
          </Link>

          {/* Referidos */}
          <Link
            href="/referidos"
            className="font-semibold whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity"
            style={{ color: '#0d3b54' }}
          >
            Referidos
          </Link>

          {/* Más — dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className="inline-flex items-center gap-0.5 font-semibold opacity-80 hover:opacity-100 transition-opacity cursor-pointer select-none"
              style={{
                color: '#0d3b54', background: 'none', border: 'none',
                fontFamily: 'var(--font-sans)', fontSize: 'inherit',
              }}
            >
              Más
              <ChevronDown className="h-3.5 w-3.5 mt-px" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" sideOffset={8} style={{ minWidth: 190, borderRadius: 12 }}>
              <DropdownMenuItem onClick={() => router.push(isHome ? '#como' : '/#como')} className="cursor-pointer">
                ¿Cómo funciona?
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {MAS_LINKS.map(({ href, label }) => (
                <DropdownMenuItem key={href} onClick={() => router.push(href)} className="cursor-pointer">
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Derecha */}
        <div className="flex items-center gap-2 ml-auto">

          {/* Planes pill — solo mobile (el nav centro se oculta en mobile) */}
          <Link
            href="/planes"
            data-mobile-cta
            className="inline-flex items-center whitespace-nowrap font-bold rounded-full transition-all hover:brightness-105"
            style={{
              background: '#f9100c',
              color: '#fbf3e4',
              fontSize: 13,
              padding: '6px 14px',
              boxShadow: '0 4px 10px -3px rgba(249,16,12,.45)',
            }}
          >
            <style>{`@media(min-width:820px){[data-mobile-cta]{display:none!important}}`}</style>
            Planes
          </Link>

          {/* Carrito */}
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 text-[#0d3b54] hover:bg-[#ecdcc2]/60"
            onClick={open}
            aria-label="Abrir carrito"
          >
            <ShoppingCart className="h-5 w-5" />
            {mounted && cartCount > 0 && (
              <Badge
                className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-[9px] pointer-events-none"
                style={{ background: '#f9100c', color: '#fff', border: 'none' }}
              >
                {cartCount}
              </Badge>
            )}
          </Button>

          {/* Auth */}
          {mounted && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex h-9 w-9 items-center justify-center rounded-md text-[#0d3b54] hover:bg-[#ecdcc2]/60 transition-colors"
                aria-label="Menu de cuenta"
              >
                <User className="h-5 w-5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" style={{ minWidth: 160, borderRadius: 12 }}>
                <DropdownMenuItem onClick={() => router.push('/cuenta')}>
                  Mis eSIMs
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Cerrar sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            mounted && (
              <>
                {/* Mobile: ícono siempre visible */}
                <Link
                  href="/login"
                  className="sm:hidden flex h-9 w-9 items-center justify-center rounded-md text-[#0d3b54] hover:bg-[#ecdcc2]/60 transition-colors"
                  aria-label="Iniciar sesion"
                >
                  <User className="h-5 w-5" />
                </Link>

                {/* Desktop: Regístrate | Iniciar sesión (solo texto, sin botón) */}
                <Link
                  href="/signup"
                  className="hidden sm:inline-flex font-semibold text-sm opacity-75 hover:opacity-100 transition-opacity whitespace-nowrap"
                  style={{ color: '#0d3b54' }}
                >
                  Regístrate
                </Link>
                <span
                  className="hidden sm:inline text-sm select-none"
                  style={{ color: '#c4b49a' }}
                  aria-hidden="true"
                >
                  |
                </span>
                <Link
                  href="/login"
                  className="hidden sm:inline-flex font-semibold text-sm opacity-75 hover:opacity-100 transition-opacity whitespace-nowrap"
                  style={{ color: '#0d3b54' }}
                >
                  Iniciar sesión
                </Link>
              </>
            )
          )}
        </div>

      </div>
    </header>
  )
}
