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
      background: '#F4F4F4', color: '#1B1F3B',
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
            Comparte tu link y gana <strong style={{ color: '#1B1F3B' }}>10% de comisión</strong> por cada venta que refieras.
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
            { icon: '🔗', text: 'Comparte tu link con amigos o audiencia' },
            { icon: '🛒', text: 'Ellos compran una eSIM en los 90 días siguientes' },
            { icon: '💵', text: 'Recibes el 10% del pedido en tu saldo' },
          ].map(step => (
            <div key={step.text} style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 200px' }}>
              <span style={{ fontSize: 20, flexShrink: 0 }}>{step.icon}</span>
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
                fontSize: 'clamp(26px,3vw,36px)', lineHeight: .9, color: '#1B1F3B',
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
                  textTransform: 'uppercase', color: 'rgba(255,177,0,.8)', marginBottom: 8,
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
                      color: '#FFB100',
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

            {/* Raíz impact strip — 5% of sales = 50% of total commission */}
            <div style={{
              background: '#FFB100', borderRadius: 18,
              padding: 'clamp(14px,2vw,20px) clamp(16px,2.5vw,24px)',
              marginBottom: 28,
              display: 'flex', flexWrap: 'wrap', alignItems: 'center',
              justifyContent: 'space-between', gap: 14,
            }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '.1em',
                  textTransform: 'uppercase', color: '#E9004C', marginBottom: 6,
                }}>
                  Tu impacto
                </div>
                <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600, color: '#1B1F3B', lineHeight: 1.5 }}>
                  Generaste{' '}
                  <strong style={{ fontFamily: 'var(--font-bricolage)', fontSize: 18, fontWeight: 800 }}>
                    ${(balance.pending + balance.paid).toFixed(2)}
                  </strong>
                  {' '}en comisiones, y{' '}
                  <strong style={{ fontFamily: 'var(--font-bricolage)', fontSize: 18, fontWeight: 800, color: '#E9004C' }}>
                    ${((balance.pending + balance.paid) * 0.5).toFixed(2)}
                  </strong>
                  {' '}para comunidades reales
                </p>
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '.05em',
                textTransform: 'uppercase', color: '#E9004C', fontWeight: 700,
                flexShrink: 0,
              }}>
                {/* TODO: programa social masGlobal */}
              </div>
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
              <div style={{ fontSize: 32, marginBottom: 10 }}>🎯</div>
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
          <span style={{ fontSize: 22 }}>💬</span>
          <div style={{ flex: '1 1 200px' }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>¿Dudas sobre tu saldo o comisiones?</div>
            <div style={{ fontSize: 12.5, color: '#6F7271', marginTop: 2 }}>
              Escríbenos a{' '}
              <a href="mailto:hola@masglobal.mx" style={{ color: '#1B1F3B', fontWeight: 700 }}>
                hola@masglobal.mx
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
