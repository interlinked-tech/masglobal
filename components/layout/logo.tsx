type LogoVariant = 'dark' | 'light'

interface LogoProps {
  variant?: LogoVariant
  size?: number
}

export function Logo({ variant = 'dark', size = 20 }: LogoProps) {
  const textColor    = variant === 'dark' ? '#141310' : '#fff'
  const subtitleColor = variant === 'dark' ? '#6F7271' : 'rgba(255,255,255,0.5)'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div
        style={{
          fontFamily: 'var(--font-bricolage)',
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1,
          letterSpacing: '-0.02em',
          display: 'flex',
          alignItems: 'baseline',
        }}
      >
        <span style={{ color: textColor }}>más</span>
        <span
          style={{
            background: 'linear-gradient(90deg, #E9004C, #FF6B1A)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          G
        </span>
        <span style={{ color: textColor }}>lobal</span>
      </div>
      <div
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 9,
          color: subtitleColor,
          letterSpacing: '0.06em',
          lineHeight: 1,
        }}
      >
        by interlinked
      </div>
    </div>
  )
}
