type LogoVariant = 'dark' | 'light'

interface LogoProps {
  variant?: LogoVariant
  size?: number
}

export function Logo({ variant = 'dark', size = 24 }: LogoProps) {
  if (variant === 'dark') {
    // PNG logo con mix-blend-mode: multiply — el fondo blanco desaparece sobre arena
    const imgSize = size * 2.4
    return (
      <img
        src="/logo-uaira.png"
        alt="UAIRA"
        style={{
          height: imgSize,
          width: imgSize,
          mixBlendMode: 'multiply',
          display: 'block',
          flexShrink: 0,
        }}
      />
    )
  }

  // Variante clara: ícono SVG + texto blanco para fondos oscuros (footer)
  return (
    <span className="inline-flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 9c3.5 0 4.5-3 8-3 2 0 3 1.4 3 3s-1.2 3-3 3"
          stroke="#d3f00a"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M3 15c5 0 7 0 11 0 2.2 0 3.4 1.3 3.4 3.1 0 1.7-1.2 2.9-2.8 2.9"
          stroke="#e7cfa9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        style={{
          fontFamily: 'var(--font-bricolage), sans-serif',
          fontWeight: 800,
          fontSize: size * 0.96,
          color: '#ffffff',
          letterSpacing: '-0.01em',
          lineHeight: 1,
        }}
      >
        uaira
      </span>
    </span>
  )
}
