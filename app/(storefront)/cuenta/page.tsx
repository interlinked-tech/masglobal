import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { AccountEsims } from '@/components/account/account-esims'

export const metadata = { title: 'Mis eSIMs' }

function LeafIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
      <path d="M12 21V11M12 11c0-3 2-5 5-5 0 3-2 5-5 5Zm0 0c0-3-2-5-5-5 0 3 2 5 5 5Z"
        stroke="#d3f00a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default async function AccountPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login?next=/cuenta')

  const { data: orders } = await supabase
    .from('orders')
    .select(`
      id, status, total_usd, created_at,
      order_items (
        id, quantity, unit_price_usd,
        esim_packages (name, countries, regions),
        esims (id, iccid, qr_url, status, expires_at)
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(40)

  const totalImpact = (orders ?? [])
    .filter(o => o.status === 'paid' || o.status === 'fulfilled')
    .reduce((sum, o) => sum + (o.total_usd ?? 0) * 0.05, 0)

  const initial = (user.email?.[0] ?? '?').toUpperCase()

  return (
    <div style={{
      background: '#fbf3e4',
      color: '#0d3b54',
      fontFamily: 'var(--font-sans)',
      minHeight: '100vh',
      overflowX: 'hidden',
    }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'clamp(24px,3vw,40px) clamp(20px,5vw,40px) 60px' }}>

        {/* Page header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14, marginBottom: 22 }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
              textTransform: 'uppercase', color: '#a08a6a',
            }}>
              Hola, {user.email?.split('@')[0]} 👋
            </div>
            <h1 style={{
              fontFamily: 'var(--font-bricolage)', fontWeight: 800,
              fontSize: 'clamp(28px,4vw,44px)', letterSpacing: '-.03em', margin: '6px 0 0',
            }}>
              Mis eSIMs
            </h1>
          </div>
          {/* Avatar + CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link
              href="/planes"
              style={{
                display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap',
                background: '#f9100c', color: '#fff',
                fontSize: 13.5, fontWeight: 700,
                padding: '9px 16px', borderRadius: 100, textDecoration: 'none',
                boxShadow: '0 6px 14px -4px rgba(249,16,12,.5)',
              }}
            >
              + Nueva eSIM
            </Link>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: '#0d3b54', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#d3f00a', fontFamily: 'var(--font-bricolage)', fontWeight: 800, fontSize: 15,
              flexShrink: 0,
            }}>
              {initial}
            </div>
          </div>
        </div>

        {/* Impact banner */}
        {totalImpact > 0 && (
          <>
            <div style={{
              borderRadius: 24, overflow: 'hidden',
              background: 'linear-gradient(150deg,#2f6f4e,#24563d)',
              display: 'flex', flexWrap: 'wrap', alignItems: 'stretch',
              marginBottom: 14,
            }}>
              <div style={{ flex: '1 1 340px', padding: 'clamp(20px,2.6vw,30px)' }}>
                {/* Badge */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.08em',
                  textTransform: 'uppercase', color: '#d3f00a',
                  border: '1px solid rgba(211,240,10,.4)',
                  padding: '5px 11px', borderRadius: 100,
                }}>
                  <LeafIcon />
                  Tu impacto Raíz del Lugar
                </div>

                {/* Amount */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 14 }}>
                  <span style={{
                    fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                    fontSize: 'clamp(42px,6vw,64px)', lineHeight: .85, color: '#d3f00a',
                  }}>
                    ${totalImpact.toFixed(2)}
                  </span>
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,.82)', fontWeight: 600, marginBottom: 6 }}>
                    aportados en total
                  </span>
                </div>
                <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,.78)', margin: '12px 0 0', maxWidth: 380, lineHeight: 1.45 }}>
                  Cada viaje que hiciste dejó una raíz. Gracias por viajar con propósito.
                </p>
              </div>
            </div>
            <Link
              href="/raiz-del-lugar"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                fontSize: 13, fontWeight: 700, color: '#2f6f4e',
                textDecoration: 'none', marginBottom: 30,
              }}
            >
              Conoce el programa →
            </Link>
          </>
        )}

        {/* eSIM list with tabs */}
        <AccountEsims orders={orders ?? []} />

        {/* Help nudge */}
        <div style={{
          marginTop: 30, background: '#fff',
          border: '1.5px solid #ecdcc2', borderRadius: 18,
          padding: 18, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14,
        }}>
          <div style={{ fontSize: 24 }}>💬</div>
          <div style={{ flex: '1 1 220px' }}>
            <div style={{ fontSize: 14.5, fontWeight: 700 }}>¿Algo no funciona como esperabas?</div>
            <div style={{ fontSize: 12.5, color: '#6a7a82', marginTop: 2 }}>
              Te ayudamos a instalar, activar o resolver tu QR.
            </div>
          </div>
          <Link
            href="/ayuda"
            style={{
              whiteSpace: 'nowrap', background: '#0d3b54', color: '#fff',
              fontWeight: 700, fontSize: 13.5, padding: '12px 18px',
              borderRadius: 12, textDecoration: 'none',
            }}
          >
            Centro de ayuda →
          </Link>
        </div>

      </div>
    </div>
  )
}
