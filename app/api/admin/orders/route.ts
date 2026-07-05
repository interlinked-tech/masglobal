import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase'

async function assertAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const service = createServiceClient()
  const { data: profile } = await service
    .from('users').select('is_admin').eq('id', user.id).single()
  return profile?.is_admin ? user : null
}

export async function GET(req: NextRequest) {
  const user = await assertAdmin()
  if (!user) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const service = createServiceClient()
  const id = req.nextUrl.searchParams.get('id')

  if (id) {
    const { data: order } = await service
      .from('orders')
      .select('id, status, total_usd, created_at, users(email, full_name)')
      .eq('id', id)
      .single()
    return NextResponse.json({ order: order ?? null })
  }

  const { data: orders } = await service
    .from('orders')
    .select('id, status, total_usd, created_at, users(email, full_name)')
    .order('created_at', { ascending: false })
    .limit(50)

  return NextResponse.json({ orders: orders ?? [] })
}
