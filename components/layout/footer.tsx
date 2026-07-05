import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer style={{ background: '#0a2e42' }}>
      <div className="mx-auto px-[clamp(20px,5vw,40px)] py-7" style={{ maxWidth: 1120 }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/" aria-label="UAIRA inicio">
              <Image
                src="/logo-uaira.png"
                alt="UAIRA"
                width={1446}
                height={534}
                style={{ height: 28, width: 'auto', display: 'block', filter: 'brightness(0) invert(1)' }}
              />
            </Link>
            <p
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontSize: 12,
                fontWeight: 500,
                color: 'rgba(255,255,255,.45)',
                margin: '5px 0 0',
                letterSpacing: '0.01em',
              }}
            >
              Viaja, Conecta y Deja Huella.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span
              className="font-mono text-[11px] tracking-wider uppercase"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,.5)', fontFamily: 'var(--font-mono)' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.7" />
              </svg>
              Hecho en LatAm
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/somos.uaira"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UAIRA en Instagram"
                style={{ color: 'rgba(255,255,255,.5)' }}
                className="hover:text-white transition-colors"
              >
                <svg role="img" viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-3 pt-3 text-[11.5px] leading-relaxed"
          style={{
            borderTop: '1px solid rgba(255,255,255,.1)',
            color: 'rgba(255,255,255,.4)',
            maxWidth: 560,
          }}
        >
          eSIM de viaje con causa · Raíz del Lugar destina el 5% de cada compra a comunidades y conservación.{' '}
          <Link href="/raiz-del-lugar" className="underline underline-offset-2 hover:text-white/70 transition-colors">
            Conoce el programa →
          </Link>
        </div>

        <div
          className="mt-4 pt-4 flex flex-wrap gap-x-5 gap-y-2 text-[11px]"
          style={{
            borderTop: '1px solid rgba(255,255,255,.07)',
            color: 'rgba(255,255,255,.3)',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '.04em',
          }}
        >
          <span style={{ color: 'rgba(255,255,255,.2)', textTransform: 'uppercase', letterSpacing: '.1em' }}>Legal</span>
          <Link href="/politica-de-reembolsos" className="hover:text-white/60 transition-colors" style={{ color: 'rgba(255,255,255,.3)' }}>
            Política de Reembolsos
          </Link>
          <Link href="/politica-de-privacidad" className="hover:text-white/60 transition-colors" style={{ color: 'rgba(255,255,255,.3)' }}>
            Privacidad
          </Link>
          <Link href="/terminos-y-condiciones" className="hover:text-white/60 transition-colors" style={{ color: 'rgba(255,255,255,.3)' }}>
            Términos y Condiciones
          </Link>
          <Link href="/politica-de-cookies" className="hover:text-white/60 transition-colors" style={{ color: 'rgba(255,255,255,.3)' }}>
            Cookies
          </Link>
        </div>
      </div>
    </footer>
  )
}
