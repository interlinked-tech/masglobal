import { after } from 'next/server'
import { processWhatsAppMessage } from '@/services/whatsapp-agent'

// Allow extra time for Claude + Supabase + Twilio round-trips
export const maxDuration = 60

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

  const text = await request.text()
  const params = new URLSearchParams(text)

  const from        = params.get('From')        // "whatsapp:+521234567890"
  const body        = params.get('Body')        // texto del mensaje
  const messageSid  = params.get('MessageSid') // "SMxxxxxxxxxxxxxxxx" — usado para dedup
  const profileName = params.get('ProfileName') ?? ''  // nombre del perfil de WhatsApp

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
