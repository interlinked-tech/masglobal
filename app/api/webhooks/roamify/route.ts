import { createHmac, timingSafeEqual } from 'crypto'
import { after } from 'next/server'
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import type { EsimStatus, RoamifyOrderStatus } from '@/types'

const STATUS_MAP: Record<RoamifyOrderStatus, EsimStatus> = {
  COMPLETED:      'active',
  READY:          'inactive',
  PENDING:        'inactive',
  REQUIRE_ACTION: 'inactive',
  ARCHIVED:       'expired',
  CANCELLED:      'cancelled',
  REFUNDED:       'cancelled',
}

type RoamifyEsimEvent = {
  iccid:               string
  lpaCode:             string
  qrCodeUrl:           string | null
  iosQuickInstall:     string | null
  androidQuickInstall: string | null
  status:              RoamifyOrderStatus
}

type RoamifyWebhookPayload = {
  event:   string
  orderId: string
  status:  RoamifyOrderStatus
  esims?:  RoamifyEsimEvent[]
}

function verifySignature(rawBody: string, signature: string): boolean {
  // In mock mode (local dev) there is no real Roamify account sending webhooks,
  // so skip verification to allow manual testing of the handler.
  if (process.env.ROAMIFY_MOCK === 'true') return true

  const secret = process.env.ROAMIFY_WEBHOOK_SECRET
  if (!secret) return false
  const digest = createHmac('sha256', secret).update(rawBody).digest('hex')
  try {
    return timingSafeEqual(Buffer.from(digest), Buffer.from(signature))
  } catch {
    return false
  }
}

async function handleRoamifyEvent(payload: RoamifyWebhookPayload) {
  if (!payload.esims?.length) return
  const supabase = createServiceClient()

  for (const esim of payload.esims) {
    await supabase
      .from('esims')
      .update({
        status:                STATUS_MAP[esim.status] ?? 'inactive',
        lpa_code:              esim.lpaCode,
        qr_url:                esim.qrCodeUrl,
        ios_quick_install:     esim.iosQuickInstall,
        android_quick_install: esim.androidQuickInstall,
      })
      .eq('iccid', esim.iccid)
  }
}

export async function POST(req: NextRequest) {
  const rawBody  = await req.text()
  const signature = req.headers.get('x-roamify-signature') ?? ''

  if (!verifySignature(rawBody, signature)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  // Respond immediately — Roamify retries if it doesn't receive 200 within 2 s
  after(() => handleRoamifyEvent(JSON.parse(rawBody) as RoamifyWebhookPayload))
  return NextResponse.json({ received: true })
}
