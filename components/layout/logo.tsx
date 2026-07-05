type LogoVariant = 'dark' | 'light'

interface LogoProps {
  variant?: LogoVariant
  size?: number
}

export function Logo({ variant = 'dark', size = 24 }: LogoProps) {
  if (variant === 'dark') {
    const imgSize = size * 2.4
    return (
      <img
        src="/logo-masglobal.png"
        alt="masGlobal"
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

  // Variante clara: logo blanco para fondos oscuros
  const imgSize = size * 2.4
  return (
    <img
      src="/logo-masglobal-blanco.png"
      alt="masGlobal"
      style={{
        height: imgSize,
        width: 'auto',
        display: 'block',
        flexShrink: 0,
      }}
    />
  )
}
