import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('session_id')
  if (!sessionId) return NextResponse.json({ ready: false }, { status: 400 })

  const db = createServiceClient()
  const { data: order } = await db
    .from('orders')
    .select(`
      status,
      order_items (
        unit_price_usd,
        esim_packages (name),
        esims (iccid, qr_url)
      )
    `)
    .eq('stripe_session_id', sessionId)
    .single()

  if (!order) return NextResponse.json({ ready: false })

  const firstItem = order.order_items?.[0]
  const firstEsim = (firstItem?.esims as { iccid: string; qr_url: string | null }[] | undefined)?.[0]
  const pkg = Array.isArray(firstItem?.esim_packages)
    ? firstItem.esim_packages[0]
    : firstItem?.esim_packages

  if (!firstEsim?.qr_url) {
    return NextResponse.json({ ready: false, status: order.status })
  }

  return NextResponse.json({
    ready: true,
    name: (pkg as { name?: string } | null)?.name ?? 'eSIM',
    iccid: firstEsim.iccid,
    qr_url: firstEsim.qr_url,
  })
}
