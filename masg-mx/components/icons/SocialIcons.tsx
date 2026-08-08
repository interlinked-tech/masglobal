type IconProps = { size?: number; color?: string }

export function InstagramIcon({ size = 13, color = '#EDEBE4' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="6" stroke={color} strokeWidth="2" />
      <circle cx="12" cy="12" r="4.5" stroke={color} strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill={color} />
    </svg>
  )
}

export function FacebookIcon({ size = 13, color = '#EDEBE4' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2C16.5 3.1 15.5 3 14.4 3c-2.5 0-4.2 1.5-4.2 4.3v2.5H7.5v3.2h2.7v8h3.3z" fill={color} />
    </svg>
  )
}

export function MessengerIcon({ size = 13, color = '#EDEBE4' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2C6.5 2 2 6.1 2 11.4c0 3 1.5 5.7 3.9 7.4v3.2l3-1.7c.8.2 1.7.3 2.6.3 5.5 0 10.5-4.1 10.5-9.2S17.5 2 12 2m1.1 12.3-2.7-2.9-5.2 2.9 5.8-6.1 2.7 2.9 5.2-2.9z" fill={color} />
    </svg>
  )
}

export function WhatsAppIcon({ size = 13, color = '#EDEBE4' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2m5.8 14.2c-.2.7-1.4 1.3-1.9 1.4-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.5-4-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.2.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.2.1.4 0 .6-.1.2-.2.3-.4.5-.2.2-.4.4-.5.6-.2.2-.3.4-.1.7.2.3.9 1.5 1.9 2.4 1.3 1.2 2.4 1.5 2.7 1.7.3.2.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.7.8 2 .9.3.2.5.2.6.4.1.2.1.9-.2 1.6" fill={color} />
    </svg>
  )
}

export function XIcon({ size = 13, color = '#EDEBE4' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 3h4l4.2 5.7L16.7 3H20l-6.4 8.1L20.4 21H16l-4.5-6.1L6.5 21H3l6.9-8.7z" fill={color} />
    </svg>
  )
}

export function SnapchatIcon({ size = 13, color = '#EDEBE4' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2.5c3.6 0 6 2.6 6 6.3 0 1.9-.4 3.1-.4 3.1s1.1.2 1.1 1.2c0 .8-.9 1.6-1.5 2 0 0 .1 1-.9 1.6-.6.4-.7.5-.7 1 0 .8-1.4 2.3-3.6 2.3s-3.6-1.5-3.6-2.3c0-.5-.1-.6-.7-1-1-.6-.9-1.6-.9-1.6-.6-.4-1.5-1.2-1.5-2 0-1 1.1-1.2 1.1-1.2s-.4-1.2-.4-3.1c0-3.7 2.4-6.3 6-6.3z"
        stroke={color}
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  )
}
