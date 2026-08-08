import type { Package } from '@/lib/mock-data'
import {
  InstagramIcon,
  FacebookIcon,
  MessengerIcon,
  WhatsAppIcon,
  XIcon,
  SnapchatIcon,
} from '@/components/icons/SocialIcons'

const SOCIAL_ICONS = [
  { Icon: InstagramIcon, label: 'Instagram' },
  { Icon: FacebookIcon,  label: 'Facebook' },
  { Icon: MessengerIcon, label: 'Messenger' },
  { Icon: WhatsAppIcon,  label: 'WhatsApp' },
  { Icon: XIcon,         label: 'X' },
  { Icon: SnapchatIcon,  label: 'Snapchat' },
]

const H = "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"

export default function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <div style={{
      position: 'relative',
      background: '#141310',
      border: `1.5px solid ${pkg.cardBorderColor}`,
      borderRadius: '24px',
      padding: '24px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
    }}>

      {/* "Más popular" badge — floats above the card */}
      {pkg.popular && (
        <div style={{
          position: 'absolute',
          top: '-14px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#E9004C',
          color: '#FFFFFF',
          fontFamily: H,
          fontWeight: 700,
          fontSize: '11px',
          padding: '6px 16px',
          borderRadius: '999px',
          letterSpacing: '0.3px',
          whiteSpace: 'nowrap',
        }}>
          Más popular
        </div>
      )}

      {/* Promo badge pill */}
      <div style={{
        display: 'inline-flex',
        alignSelf: 'flex-start',
        background: 'rgba(255,107,26,0.12)',
        border: '1px solid rgba(255,107,26,0.4)',
        color: '#FF6B1A',
        fontFamily: H,
        fontWeight: 700,
        fontSize: '9.5px',
        letterSpacing: '0.5px',
        padding: '6px 10px',
        borderRadius: '999px',
        textTransform: 'uppercase',
      }}>
        {pkg.badge}
      </div>

      {/* Plan name */}
      <div style={{
        fontFamily: H,
        fontWeight: 700,
        fontSize: '11px',
        letterSpacing: '1.5px',
        color: '#B7B5AE',
        textTransform: 'uppercase',
        marginTop: '4px',
      }}>
        {pkg.name}
      </div>

      {/* GB display */}
      <div style={{
        fontFamily: H,
        fontWeight: 800,
        fontSize: '40px',
        color: '#FF6B1A',
        letterSpacing: '-1px',
        lineHeight: 1,
      }}>
        {pkg.gb}
      </div>

      {/* Portabilidad label */}
      <div style={{
        fontFamily: H,
        fontWeight: 700,
        fontSize: '13px',
        color: '#FFFFFF',
        letterSpacing: '0.2px',
      }}>
        CON PORTABILIDAD
      </div>

      {/* Gift line */}
      <div style={{ fontSize: '13px', color: '#8A8C8B', lineHeight: 1.4 }}>
        {pkg.giftLine}
      </div>

      {/* Price */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '2px' }}>
        <span style={{
          fontFamily: H,
          fontWeight: 800,
          fontSize: '30px',
          color: '#FFFFFF',
          letterSpacing: '-1px',
        }}>
          {pkg.price}
        </span>
        <span style={{ fontSize: '12px', color: '#8A8C8B' }}>/{pkg.period}</span>
      </div>

      {/* New-line bonus box */}
      <div style={{
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '12px',
        padding: '12px 14px',
        fontSize: '12.5px',
        color: '#D8D6CF',
      }}>
        ¿Línea nueva? Recibes{' '}
        <span style={{ color: '#FF6B1A', fontWeight: 700 }}>{pkg.newLineGb}</span>{' '}
        al mes.
      </div>

      {/* Features */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginTop: '2px' }}>
        {pkg.features.map((feat) => (
          <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#EDEBE4' }}>
            <span style={{ color: '#FF6B1A', fontWeight: 700, flexShrink: 0 }}>✓</span>
            {feat}
          </div>
        ))}
      </div>

      {/* Social networks */}
      <div style={{
        fontSize: '10.5px',
        fontWeight: 600,
        color: '#8A8C8B',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
      }}>
        Redes incluidas
      </div>
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
        {SOCIAL_ICONS.map(({ Icon, label }) => (
          <div
            key={label}
            title={label}
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '7px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon size={13} />
          </div>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', marginTop: '6px' }} />

      {/* SIM choice label */}
      <div style={{
        fontSize: '10.5px',
        fontWeight: 600,
        color: '#8A8C8B',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginTop: '-2px',
      }}>
        Elige tu SIM
      </div>

      {/* CTA buttons */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          type="button"
          data-pkg={pkg.id}
          data-sim="esim"
          style={{
            flex: 1,
            fontFamily: H,
            fontWeight: 700,
            fontSize: '13px',
            padding: '12px 8px',
            borderRadius: '999px',
            border: 'none',
            background: '#E9004C',
            color: '#FFFFFF',
            cursor: 'pointer',
          }}
        >
          eSIM
        </button>
        <button
          type="button"
          data-pkg={pkg.id}
          data-sim="fisica"
          style={{
            flex: 1,
            fontFamily: H,
            fontWeight: 700,
            fontSize: '13px',
            padding: '12px 8px',
            borderRadius: '999px',
            border: '1.5px solid rgba(255,255,255,0.3)',
            background: 'transparent',
            color: '#FFFFFF',
            cursor: 'pointer',
          }}
        >
          SIM Física
        </button>
      </div>

    </div>
  )
}
