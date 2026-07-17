import { createHmac, timingSafeEqual } from 'node:crypto'
import { after } from 'next/server'
import { processWhatsAppMessage } from '@/services/whatsapp-agent'

// Allow extra time for Claude + Supabase + Twilio round-trips
export const maxDuration = 60

function validateTwilioSignature(
  authToken: string,
  signature: string,
  url: string,
  params: Record<string, string>,
): boolean {
  const sortedKeys = Object.keys(params).sort()
  const str = url + sortedKeys.map(k => k + params[k]).join('')
  const expected = createHmac('sha1', authToken).update(str, 'utf8').digest('base64')
  try {
    return timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  } catch {
    return false
  }
}

// Liveness check — Twilio no requiere verificación GET
export function GET() {
  return new Response('OK', { status: 200 })
}

// Incoming messages from Twilio (application/x-www-form-urlencoded)
export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') ?? ''
  if (!contentType.includes('application/x-www-form-urlencoded')) {
    return new Response('Unsupported Media Type', { status: 415 })
  }

  const authToken = process.env.TWILIO_AUTH_TOKEN
  const twilioSig = request.headers.get('x-twilio-signature') ?? ''
  if (!authToken) {
    console.error('[whatsapp/webhook] TWILIO_AUTH_TOKEN not set')
    return new Response('Internal Server Error', { status: 500 })
  }

  const text = await request.text()
  const params = new URLSearchParams(text)

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://masglobal.mx'
  const webhookUrl = `${appUrl}/api/whatsapp/webhook`
  const paramMap = Object.fromEntries(params.entries())

  if (!validateTwilioSignature(authToken, twilioSig, webhookUrl, paramMap)) {
    console.warn('[whatsapp/webhook] Invalid Twilio signature — rejected')
    return new Response('Forbidden', { status: 403 })
  }

  const from        = params.get('From')
  const body        = params.get('Body')
  const messageSid  = params.get('MessageSid')
  const profileName = params.get('ProfileName') ?? ''

  if (!from || !body || !messageSid) {
    return new Response('Bad Request', { status: 400 })
  }

  after(async () => {
    try {
      await processWhatsAppMessage(from, body, messageSid, profileName)
    } catch (err) {
      console.error('[whatsapp/webhook] Unhandled error:', err)
    }
  })

  // Twilio reintenta si no recibe 200 rápido
  return new Response('', { status: 200 })
}
