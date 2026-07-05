import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { sendWhatsAppText } from '@/lib/whatsapp'

export const maxDuration = 60

type Message = { role: string; content: string }

function detectLanguage(messages: Message[]): 'es' | 'en' {
  const recent = messages.filter(m => m.role === 'user').slice(-3)
  const text = recent.map(m => m.content).join(' ').toLowerCase()
  const englishPattern = /\b(the|is|are|have|has|don't|didn't|can't|won't|please|thanks|hello|hi|help|my|your|i'm|i've|what|how|when|why|not|get|got|need|want)\b/
  return englishPattern.test(text) ? 'en' : 'es'
}

function closingMessage(lang: 'es' | 'en', includeMarketing: boolean): string {
  if (lang === 'en') {
    return [
      `It's been a while since we last heard from you, so I'm going to close this conversation for now. If you need anything else, we're here. Just write to us again.`,
      ``,
      `Before I go, two quick questions:`,
      `1. Did we resolve your question today? (yes/no)`,
      `2. On a scale of 1 to 5, how easy was your experience with us?`,
      ...(includeMarketing ? [
        ``,
        `One last thing: do you give us permission to reach out occasionally with news, promotions, and travel tips? You can say no, and we won't ask again.`,
      ] : []),
      ``,
      `Thanks for traveling with masGlobal! ✈️`,
    ].join('\n')
  }

  return [
    `Ha pasado un rato sin novedades de tu parte, así que voy a cerrar esta conversación por ahora. Si necesitas algo más, aquí seguimos, solo escríbenos de nuevo.`,
    ``,
    `Antes de irme, dos preguntas rápidas:`,
    `1. ¿Resolvimos tu duda hoy? (sí/no)`,
    `2. Del 1 al 5, ¿qué tan fácil fue tu experiencia con nosotros?`,
    ...(includeMarketing ? [
      ``,
      `Una última cosa: ¿nos das permiso de escribirte de vez en cuando con noticias, promociones y tips de viaje? Puedes decir que no, y no te lo volveremos a preguntar.`,
    ] : []),
    ``,
    `¡Gracias por viajar con masGlobal! ✈️`,
  ].join('\n')
}

export async function GET(request: NextRequest) {
  // Vercel automatically sends Authorization: Bearer <CRON_SECRET> for cron invocations.
  // Allow unauthenticated access only when CRON_SECRET is not set (local dev).
  const cronSecret = process.env.CRON_SECRET
  if (cronSecret && request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = createServiceClient()
  const now = new Date()
  const cutoff = new Date(now.getTime() - 10 * 60 * 1000).toISOString()

  // 1. 'closing' conversations with no reply after 10 min → close definitively
  const { data: timedOut } = await db
    .from('whatsapp_conversations')
    .select('id')
    .eq('status', 'closing')
    .lt('closed_at', cutoff)

  if (timedOut?.length) {
    await db
      .from('whatsapp_conversations')
      .update({ status: 'closed', updated_at: now.toISOString() })
      .in('id', timedOut.map((c: { id: string }) => c.id))
  }

  // 2. 'open' conversations inactive for 10+ min → send closing message
  const { data: inactive } = await db
    .from('whatsapp_conversations')
    .select('id, phone_number, messages, marketing_optin')
    .eq('status', 'open')
    .lt('last_message_at', cutoff)
    .not('last_message_at', 'is', null)

  if (!inactive?.length) {
    return NextResponse.json({
      closed: timedOut?.length ?? 0,
      closing: 0,
    })
  }

  const results = await Promise.allSettled(
    inactive.map(async (conv: {
      id: string
      phone_number: string
      messages: Message[]
      marketing_optin: boolean | null
    }) => {
      const messages: Message[] = Array.isArray(conv.messages) ? conv.messages : []
      const lang = detectLanguage(messages)
      // marketing_optin !== null means the question was already asked (and answered) before
      const includeMarketing = conv.marketing_optin === null
      const msg = closingMessage(lang, includeMarketing)

      await sendWhatsAppText(conv.phone_number, msg)

      await db
        .from('whatsapp_conversations')
        .update({
          status: 'closing',
          closed_at: now.toISOString(),
          updated_at: now.toISOString(),
          ...(includeMarketing
            ? { marketing_optin_asked_at: now.toISOString() }
            : {}),
        })
        .eq('id', conv.id)
    })
  )

  const succeeded = results.filter(r => r.status === 'fulfilled').length
  const failed    = results.filter(r => r.status === 'rejected').length

  return NextResponse.json({
    closed:  timedOut?.length ?? 0,
    closing: succeeded,
    errors:  failed,
  })
}
