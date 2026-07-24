import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { GaPurchaseEvent } from '@/components/analytics/ga-purchase-event'
import { EsimCard } from './esim-card'

export const metadata = { title: 'Pedido confirmado' }

type Props = { searchParams: Promise<{ session_id?: string }> }

function LeafIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M12 21V11M12 11c0-3 2-5 5-5 0 3-2 5-5 5Zm0 0c0-3-2-5-5-5 0 3 2 5 5 5Z"
        stroke="#141310" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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
      background: '#F4F4F4', color: '#141310',
      fontFamily: 'var(--font-sans)', minHeight: '100vh',
    }}>
      <div style={{ maxWidth: 640, margin: '0 auto', padding: 'clamp(40px,6vw,80px) clamp(20px,5vw,40px)' }}>

        {/* Check + title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
          <div style={{
            width: 56, height: 56, flexShrink: 0, borderRadius: '50%',
            background: '#141310', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4 10-10" stroke="#FF6B1A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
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

        {/* eSIM detail card — polling client component */}
        {session_id && (
          <EsimCard
            sessionId={session_id}
            initial={esimData?.qr_url ? {
              name:   esimData.name,
              iccid:  esimData.iccid,
              qr_url: esimData.qr_url,
            } : null}
          />
        )}

        {/* Tip */}
        <div style={{
          marginTop: 16, padding: '13px 16px',
          background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 14,
          fontSize: 13, color: '#6F7271', lineHeight: 1.45,
        }}>
          <strong style={{ color: '#141310' }}>Tip:</strong>{' '}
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
                background: '#141310', color: '#fff',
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
              background: '#fff', border: '2px solid #141310',
              color: '#141310', fontWeight: 700, fontSize: 15,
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
              fontSize: 'clamp(16px,1.8vw,20px)', color: '#141310',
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
