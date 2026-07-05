import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const service = createServiceClient()
  const { data: link } = await service
    .from('referral_links')
    .select('*')
    .eq('owner_user_id', user.id)
    .eq('is_active', true)
    .single()

  return NextResponse.json({ link: link ?? null })
}

export async function POST() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const service = createServiceClient()

  // Return existing active link if present
  const { data: existing } = await service
    .from('referral_links')
    .select('*')
    .eq('owner_user_id', user.id)
    .eq('is_active', true)
    .single()

  if (existing) return NextResponse.json({ link: existing })

  // Use referral_code as slug, fall back to first 8 chars of uid
  const { data: profile } = await service
    .from('users')
    .select('referral_code')
    .eq('id', user.id)
    .single()

  const slug = profile?.referral_code ?? user.id.slice(0, 8)

  const { data: link, error } = await service
    .from('referral_links')
    .insert({ owner_user_id: user.id, slug, commission_pct: 10 })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ link }, { status: 201 })
}
