import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { GaPurchaseEvent } from '@/components/analytics/ga-purchase-event'

export const metadata = { title: 'Pedido confirmado' }

type Props = { searchParams: Promise<{ session_id?: string }> }

function LeafIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M12 21V11M12 11c0-3 2-5 5-5 0 3-2 5-5 5Zm0 0c0-3-2-5-5-5 0 3 2 5 5 5Z"
        stroke="#1B1F3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// QR placeholder pattern (CSS-generated, matches prototype aesthetic)
function QrPlaceholder() {
  return (
    <div style={{
      width: 128, height: 128, flexShrink: 0, borderRadius: 16,
      background: '#1B1F3B',
      backgroundImage: 'repeating-linear-gradient(0deg,#1B1F3B 0 6px,#fff 6px 12px), repeating-linear-gradient(90deg,#1B1F3B 0 6px,transparent 6px 12px)',
    }} />
  )
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Fetch order by Stripe session ID to display eSIM details
  let esimData: {
    name: string; iccid: string; qr_url: string | null; raiz: number
  } | null = null

  let purchaseData: {
    transactionId: string; value: number; itemName: string; itemPrice: number
  } | null = null

  if (session_id) {
    const { data: order } = await supabase
      .from('orders')
      .select(`
        id, total_usd,
        order_items (
          unit_price_usd,
          esim_packages (name),
          esims (iccid, qr_url, status)
        )
      `)
      .eq('stripe_session_id', session_id)
      .single()

    if (order) {
      const firstItem = order.order_items?.[0]
      const firstEsim = firstItem?.esims?.[0]
      const pkg       = Array.isArray(firstItem?.esim_packages)
        ? firstItem?.esim_packages[0]
        : firstItem?.esim_packages
      const pkgName   = (pkg as { name?: string } | null)?.name ?? 'eSIM'
      const raiz      = (firstItem?.unit_price_usd ?? order.total_usd) * 0.05
      const itemPrice = firstItem?.unit_price_usd ?? order.total_usd

      purchaseData = {
        transactionId: order.id,
        value:         order.total_usd,
        itemName:      pkgName,
        itemPrice,
      }

      if (firstEsim) {
        esimData = {
          name:    pkgName,
          iccid:   firstEsim.iccid,
          qr_url:  firstEsim.qr_url,
          raiz,
        }
      }
    }
  }

  const userName = user?.email?.split('@')[0]

  return (
    <>
    <div style={{
      background: '#F4F4F4', color: '#1B1F3B',
      fontFamily: 'var(--font-sans)', minHeight: '100vh',
    }}>
      <div style={{ maxWidth: 640, margin: '0 auto', padding: 'clamp(40px,6vw,80px) clamp(20px,5vw,40px)' }}>

        {/* Check + title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
          <div style={{
            width: 56, height: 56, flexShrink: 0, borderRadius: '50%',
            background: '#1B1F3B', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4 10-10" stroke="#FFB100" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h1 style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(24px,3.2vw,34px)', letterSpacing: '-.025em', margin: 0,
            }}>
              {userName ? `¡Listo, ${userName}!` : '¡Pedido confirmado!'}
            </h1>
            <p style={{ fontSize: 14, color: '#6F7271', margin: '4px 0 0' }}>
              Tu eSIM va en camino a tu correo.
            </p>
          </div>
        </div>

        {/* eSIM detail card */}
        <div style={{
          background: '#fff', border: '1.5px solid #E0E0E0',
          borderRadius: 20, padding: 'clamp(18px,2vw,26px)',
          display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center',
        }}>
          {esimData?.qr_url ? (
            /* Real QR when available */
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={esimData.qr_url}
              alt="QR de instalación de tu eSIM"
              style={{ width: 128, height: 128, borderRadius: 16, flexShrink: 0 }}
            />
          ) : (
            <QrPlaceholder />
          )}

          <div style={{ flex: '1 1 200px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5,
              letterSpacing: '.06em', textTransform: 'uppercase', color: '#6F7271',
            }}>
              Escanea para instalar
            </div>
            <div style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 19,
              margin: '6px 0 2px',
            }}>
              {esimData?.name ?? 'Tu eSIM masGlobal'}
            </div>
            {esimData?.iccid && (
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 12.5, color: '#7a8890',
              }}>
                ICCID {esimData.iccid}
              </div>
            )}
            {/* TODO: programa social masGlobal — restaurar badge de impacto cuando esté definido */}
            {!esimData && (
              <p style={{ fontSize: 13.5, color: '#6F7271', marginTop: 8 }}>
                Revisa tu correo: el QR de instalación ya está en camino.
              </p>
            )}
          </div>
        </div>

        {/* Tip */}
        <div style={{
          marginTop: 16, padding: '13px 16px',
          background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 14,
          fontSize: 13, color: '#6F7271', lineHeight: 1.45,
        }}>
          <strong style={{ color: '#1B1F3B' }}>Tip:</strong>{' '}
          Instala la eSIM ahora con WiFi. Los datos solo empiezan a contar cuando la activas en tu destino.
          ¿Dudas? Ve nuestra guía de instalación.
        </div>

        {/* CTAs — condicional según estado de sesión */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20 }}>
          {user && (
            <Link
              href="/cuenta"
              style={{
                flex: '1 1 200px', textAlign: 'center',
                background: '#1B1F3B', color: '#fff',
                fontWeight: 700, fontSize: 15, padding: 15,
                borderRadius: 14, textDecoration: 'none',
              }}
            >
              Ver mis eSIMs
            </Link>
          )}
          <Link
            href="/que-es-esim"
            style={{
              flex: '1 1 200px', textAlign: 'center',
              background: '#fff', border: '2px solid #1B1F3B',
              color: '#1B1F3B', fontWeight: 700, fontSize: 15,
              padding: 13, borderRadius: 14, textDecoration: 'none',
            }}
          >
            ¿Cómo la instalo?
          </Link>
        </div>

        {/* Invite de cuenta — visible solo para compras como invitado */}
        {!user && (
          <div style={{
            marginTop: 20,
            background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 18,
            padding: 'clamp(18px,2vw,26px)',
          }}>
            <div style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(16px,1.8vw,20px)', color: '#1B1F3B',
              margin: '0 0 8px',
            }}>
              Crea tu cuenta para ver todas tus eSIMs en un solo lugar
            </div>
            <p style={{ fontSize: 13.5, color: '#6F7271', margin: '0 0 16px', lineHeight: 1.55 }}>
              Accede a tu historial, gestiona tus eSIMs activas y recibe soporte personalizado, sin costo.
            </p>
            <Link
              href="/signup"
              style={{
                display: 'inline-block',
                background: '#E9004C', color: '#fff',
                fontWeight: 700, fontSize: 14.5, padding: '11px 24px',
                borderRadius: 100, textDecoration: 'none',
                boxShadow: '0 6px 14px -4px rgba(233,0,76,.45)',
              }}
            >
              Crear cuenta gratis →
            </Link>
          </div>
        )}

      </div>
    </div>
    {purchaseData && <GaPurchaseEvent {...purchaseData} />}
    </>
  )
}
