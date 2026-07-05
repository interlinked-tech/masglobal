import { createServiceClient } from '@/lib/supabase'
import type { ReferralLink, ReferralBalance } from '@/types'

export async function resolveCommissionRate(ownerUserId: string): Promise<number | null> {
  const supabase = createServiceClient()
  const { data, error } = await supabase.rpc('resolve_commission_pct', {
    p_owner_user_id: ownerUserId,
    p_at: new Date().toISOString(),
  })
  if (error) throw new Error(error.message)
  return data ?? null
}

export async function getReferralLinkBySlug(slug: string): Promise<ReferralLink | null> {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('referral_links')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()
  return data as ReferralLink | null
}

export async function createReferralLink(userId: string, slug: string, commissionPct = 10): Promise<ReferralLink> {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('referral_links')
    .insert({ slug, owner_user_id: userId, commission_pct: commissionPct })
    .select()
    .single()
  if (error) throw new Error(error.message)
  return data as ReferralLink
}

export async function recordClick(linkId: string): Promise<void> {
  const supabase = createServiceClient()
  await supabase.rpc('increment_referral_clicks', { link_id: linkId })
}

export async function recordConversion(
  linkId: string,
  referredUserId: string,
  orderId: string,
  orderTotal: number,
  commissionPct: number
): Promise<void> {
  const supabase = createServiceClient()
  const commission = parseFloat(((orderTotal * commissionPct) / 100).toFixed(2))

  const { error: referralError } = await supabase.from('referrals').insert({
    link_id: linkId,
    referred_user_id: referredUserId,
    converted_order_id: orderId,
    commission_amount: commission,
    commission_pct_used: commissionPct,
    status: 'pending',
  })
  if (referralError) throw new Error(referralError.message)

  const { error: balanceError } = await supabase.rpc('add_referral_balance', {
    p_user_id: (await supabase.from('referral_links').select('owner_user_id').eq('id', linkId).single()).data?.owner_user_id,
    p_amount: commission,
  })
  if (balanceError) throw new Error(balanceError.message)
}

export async function getBalance(userId: string): Promise<ReferralBalance | null> {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('referral_balance')
    .select('*')
    .eq('user_id', userId)
    .single()
  return data as ReferralBalance | null
}
