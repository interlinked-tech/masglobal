export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase'
import { LinkPanel } from '@/components/partner/link-panel'
import type { ReferralLink, ReferralBalance, Referral } from '@/types'

export const metadata = { title: 'Programa de referidos' }

interface ReferralWithOrder extends Referral {
  orders: { total_usd: number; created_at: string } | null
}

const STATUS_BADGE: Record<string, { label: string; fg: string; bg: string }> = {
  paid:    { label: 'Pagado',    fg: '#1c6b3f', bg: '#dff0e4' },
  pending: { label: 'Pendiente', fg: '#8a5a00', bg: '#fbeccb' },
}

export default async function PartnerPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?next=/afiliados')

  const service = createServiceClient()

  const [{ data: linkData }, { data: balanceData }] = await Promise.all([
    service
      .from('referral_links')
      .select('*')
      .eq('owner_user_id', user.id)
      .eq('is_active', true)
      .single(),
    service
      .from('referral_balance')
      .select('*')
      .eq('user_id', user.id)
      .single(),
  ])

  const link    = linkData    as ReferralLink    | null
  const balance = balanceData as ReferralBalance | null

  const referrals: ReferralWithOrder[] = []
  if (link) {
    const { data } = await service
      .from('referrals')
      .select('*, orders(total_usd, created_at)')
      .eq('link_id', link.id)
      .order('created_at', { ascending: false })
      .limit(20)
    if (data) referrals.push(...(data as ReferralWithOrder[]))
  }

  const conversionRate =
    link && link.click_count > 0
      ? ((referrals.length / link.click_count) * 100).toFixed(1)
      : '0.0'

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://masglobal.mx'

  const STATS = [
    { label: 'Clics',       value: link?.click_count ?? 0 },
    { label: 'Conversiones', value: referrals.length },
    { label: 'Tasa conv.',  value: `${conversionRate}%` },
    { label: 'Pendiente',   value: `$${(balance?.pending ?? 0).toFixed(2)}` },
  ]

  return (
    <div style={{
      background: '#F4F4F4', color: '#141310',
      fontFamily: 'var(--font-sans)', minHeight: '100vh',
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: 'clamp(28px,3.5vw,48px) clamp(20px,5vw,40px) 72px' }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: 28 }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#6F7271', marginBottom: 8,
          }}>
            Referidos
          </div>
          <h1 style={{
            fontFamily: 'var(--font-bricolage)', fontWeight: 800,
            fontSize: 'clamp(28px,4vw,44px)', letterSpacing: '-.03em', margin: '0 0 8px',
          }}>
            Programa de referidos
          </h1>
          <p style={{ fontSize: 15, color: '#6F7271', margin: 0 }}>
            Comparte tu link y gana <strong style={{ color: '#141310' }}>10% de comisión</strong> por cada venta que refieras.
          </p>
        </div>

        {/* ── Link panel ── */}
        <div style={{ marginBottom: 22 }}>
          <LinkPanel link={link} appUrl={appUrl} />
        </div>

        {/* ── How it works (compact) ── */}
        <div style={{
          background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 18,
          padding: '16px 20px', marginBottom: 28,
          display: 'flex', flexWrap: 'wrap', gap: 16,
        }}>
          {[
            {
              icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E9004C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
              text: 'Comparte tu link con amigos o audiencia',
            },
            {
              icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E9004C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
              text: 'Ellos compran una eSIM en los 90 días siguientes',
            },
            {
              icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E9004C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
              text: 'Recibes el 10% del pedido en tu saldo',
            },
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 200px' }}>
              <span style={{ flexShrink: 0 }}>{step.icon}</span>
              <span style={{ fontSize: 13, color: '#6F7271', lineHeight: 1.4, fontWeight: 600 }}>{step.text}</span>
            </div>
          ))}
        </div>

        {/* ── Stat cards ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
          {STATS.map(({ label, value }) => (
            <div key={label} style={{
              flex: '1 1 160px',
              background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 20,
              padding: 'clamp(16px,2vw,22px)',
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.1em',
                textTransform: 'uppercase', color: '#6F7271', marginBottom: 10,
              }}>
                {label}
              </div>
              <div style={{
                fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                fontSize: 'clamp(26px,3vw,36px)', lineHeight: .9, color: '#141310',
              }}>
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* ── Balance breakdown ── */}
        {balance && (
          <>
            <div style={{
              background: 'linear-gradient(150deg,#E9004C,#24563d)',
              borderRadius: 20, padding: 'clamp(18px,2.5vw,28px)',
              display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center',
              marginBottom: 14,
            }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.1em',
                  textTransform: 'uppercase', color: 'rgba(255,107,26,.8)', marginBottom: 8,
                }}>
                  Saldo acumulado
                </div>
                <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'flex-end' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,.65)', fontWeight: 600, marginBottom: 4 }}>
                      Por cobrar
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                      fontSize: 'clamp(28px,3.5vw,42px)', lineHeight: .9,
                      color: '#d99000',
                    }}>
                      ${balance.pending.toFixed(2)}
                    </div>
                  </div>
                  <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,.15)', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,.65)', fontWeight: 600, marginBottom: 4 }}>
                      Cobrado
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-bricolage)', fontWeight: 800,
                      fontSize: 'clamp(28px,3.5vw,42px)', lineHeight: .9,
                      color: '#FF6B1A',
                    }}>
                      ${balance.paid.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.65)', margin: 0, maxWidth: 260, lineHeight: 1.5 }}>
                Las comisiones se marcan como pagadas una vez procesado el pago a tu método de cobro.
              </p>
            </div>

          </>
        )}

        {/* ── Conversions table ── */}
        <div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em',
            textTransform: 'uppercase', color: '#6F7271', marginBottom: 14,
          }}>
            Conversiones recientes
          </div>

          {referrals.length === 0 ? (
            <div style={{
              background: '#fff', border: '1.5px dashed #e4d9c5', borderRadius: 18,
              padding: '36px 24px', textAlign: 'center',
            }}>
              <div style={{ marginBottom: 10 }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9aa6ac" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
              </svg>
            </div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: '#9aa6ac', marginBottom: 6 }}>
                Aún no hay conversiones
              </div>
              <div style={{ fontSize: 13.5, color: '#bdb5aa' }}>
                Comparte tu link para comenzar. Tienes 90 días desde el primer clic para que se acredite la venta.
              </div>
            </div>
          ) : (
            <div style={{ background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 20, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
                <thead>
                  <tr style={{ background: '#f5ede0' }}>
                    <th style={{ textAlign: 'left',  padding: '13px 18px', fontWeight: 700, color: '#6F7271', fontSize: 12 }}>Fecha</th>
                    <th style={{ textAlign: 'right', padding: '13px 14px', fontWeight: 700, color: '#6F7271', fontSize: 12 }}>Pedido</th>
                    <th style={{ textAlign: 'right', padding: '13px 14px', fontWeight: 700, color: '#6F7271', fontSize: 12 }}>Comisión</th>
                    <th style={{ textAlign: 'right', padding: '13px 18px', fontWeight: 700, color: '#6F7271', fontSize: 12 }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {referrals.map((r, i) => {
                    const badge = STATUS_BADGE[r.status] ?? STATUS_BADGE.pending
                    return (
                      <tr key={r.id} style={{ borderTop: '1px solid #f1e8d8', background: i % 2 === 0 ? '#fff' : '#fdf8f0' }}>
                        <td style={{ padding: '12px 18px', color: '#6F7271', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                          {new Date(r.created_at).toLocaleDateString('es-MX', {
                            month: 'short', day: 'numeric', year: 'numeric',
                          })}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'right', fontWeight: 700 }}>
                          {r.orders ? `$${Number(r.orders.total_usd).toFixed(2)}` : '-'}
                        </td>
                        <td style={{ padding: '12px 14px', textAlign: 'right', fontWeight: 800, color: '#E9004C' }}>
                          {r.commission_amount != null
                            ? `$${Number(r.commission_amount).toFixed(2)}`
                            : '-'}
                        </td>
                        <td style={{ padding: '12px 18px', textAlign: 'right' }}>
                          <span style={{
                            fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 700,
                            letterSpacing: '.05em', textTransform: 'uppercase',
                            padding: '4px 9px', borderRadius: 100,
                            color: badge.fg, background: badge.bg,
                          }}>
                            {badge.label}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Help nudge ── */}
        <div style={{
          marginTop: 28, background: '#fff', border: '1.5px solid #E0E0E0', borderRadius: 18,
          padding: '16px 20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14,
        }}>
          <span style={{ flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E9004C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </span>
          <div style={{ flex: '1 1 200px' }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>¿Dudas sobre tu saldo o comisiones?</div>
            <div style={{ fontSize: 12.5, color: '#6F7271', marginTop: 2 }}>
              Escríbenos a{' '}
              <a href="mailto:hola@masglobal.mx" style={{ color: '#141310', fontWeight: 700 }}>
                hola@masglobal.mx
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
