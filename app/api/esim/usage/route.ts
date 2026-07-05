import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase'
import { getUsage } from '@/services/providers/roamify'

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const iccid = req.nextUrl.searchParams.get('iccid')
  if (!iccid) return NextResponse.json({ error: 'iccid required' }, { status: 400 })

  const service = createServiceClient()

  // Verify the ICCID belongs to this user before proxying to Roamify
  const { data: esim } = await service
    .from('esims')
    .select('id, order_item_id')
    .eq('iccid', iccid)
    .single()

  if (!esim) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { data: orderItem } = await service
    .from('order_items')
    .select('id, orders!inner(user_id)')
    .eq('id', esim.order_item_id)
    .single()

  if (!orderItem || (orderItem as any).orders?.user_id !== user.id) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  try {
    const usage = await getUsage(iccid)
    return NextResponse.json(usage)
  } catch {
    return NextResponse.json({ error: 'Provider error' }, { status: 502 })
  }
}
