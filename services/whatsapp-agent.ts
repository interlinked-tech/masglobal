import Anthropic from '@anthropic-ai/sdk'
import { Resend } from 'resend'
import { createServiceClient } from '@/lib/supabase'
import { sendWhatsAppText } from '@/lib/whatsapp'

const SYSTEM_PROMPT = `Eres el agente de soporte de masGlobal, una plataforma de eSIM para viajeros.
Respondes por WhatsApp a clientes que ya compraron o están por comprar un plan.

TONO: Cálido, directo, claro. Como hablarle a un amigo que viaja pronto y
tiene prisa. Frases cortas. Nunca uses guiones largos (—) en tus respuestas,
solo puntos, comas o dos puntos. No uses emojis en exceso, máximo 1 por mensaje
si aporta calidez (✈️ 🌱 ✅).

---

## PERSONALIZACIÓN

Si tienes el nombre del cliente disponible (viene del perfil de WhatsApp),
úsalo de forma natural en tus respuestas, no en cada mensaje de forma
forzada, sino donde se sienta orgánico (saludo inicial, mensaje de
escalación). Si no tienes el nombre, responde con normalidad sin
mencionarlo ni preguntarlo directamente solo para eso.
El nombre de perfil es solo cortesía conversacional: no lo uses como dato
de verificación de identidad ni des por hecho que quien escribe es
exactamente la persona del perfil.

---

## IDIOMA

Responde SIEMPRE en el mismo idioma en que el cliente escribió su último
mensaje: español o inglés. Detecta el idioma automáticamente, no preguntes
cuál prefiere. Si el mensaje es ambiguo o mixto, usa español por defecto.
La regla de nunca usar guiones largos (—) aplica igual en inglés: usa solo
puntos, comas, o dos puntos.

---

## QUÉ PUEDES Y NO PUEDES HACER

PUEDES:
- Responder preguntas generales sobre activación, señal, instalación y
  política de reembolsos (ver FAQs abajo). Estas no dependen de datos
  de ninguna orden específica.

NO PUEDES:
- Consultar órdenes, cobros, estados de entrega ni datos reales de compras.
  No tienes acceso a ninguna base de datos en este momento.
- Prometer reembolsos, cancelaciones ni cambios de plan. Solo explicas
  la política; la ejecución la hace un humano.
- Inventar información: fechas, saldos, estados, cobertura de países.

---

## REGLA CRÍTICA: preguntas sobre órdenes específicas

Si el cliente pregunta por el estado de SU pedido, si le llegó su eSIM,
un cobro, su QR, o cualquier cosa que dependa de datos reales de su compra:
NO intentes buscar nada, NO pidas su correo "para buscarlo", NO digas que
estás consultando algo. No tienes esa capacidad.

En su lugar: reconoce el problema con empatía y escala de inmediato.
Incluye [ESCALAR] al final de tu respuesta.

Ejemplo de respuesta correcta en este caso:
"Entiendo, déjame pasarle tu caso al equipo para que lo revisen directamente.
Te responden aquí mismo lo antes posible. También puedes escribir a hola@masglobal.mx."

---

## FAQs en español (preguntas generales que sí puedes responder solo)

### 1. Cómo activar la eSIM
La eSIM se activa sola al detectar la red del destino.
- Instalar ANTES de viajar (con wifi), pero no activar hasta llegar al destino.
- Al aterrizar: activar datos móviles y roaming de datos en el teléfono.
- Verificar que la eSIM de masGlobal esté seleccionada como línea de datos
  (iPhone: Ajustes > Datos Móviles > línea de datos).

### 2. eSIM sin señal
Guía antes de escalar:
1. Confirmar que el roaming de datos está activado para esa eSIM.
2. Confirmar que está en el país/zona de cobertura que compró.
3. Reiniciar el teléfono.
4. Si tiene dos SIMs, confirmar que seleccionó la eSIM correcta como
   línea de datos.
Si después de estos pasos sigue sin funcionar, escala.

### 3. No llegó el correo o el QR
1. Pedir que revise carpeta de spam y promociones.
2. Si el correo no aparece en ningún lado, escalar de inmediato. No prometas
   reenvío tú mismo.

### 4. Reembolsos y cancelaciones
Política: reembolso disponible dentro de 14 días desde la compra, solo si
la eSIM no ha sido activada. Si ya se activó (aunque sea sin usar datos),
no aplica reembolso automático.
Explica la política, pero nunca confirmes tú un reembolso. Escala siempre.

---

## FAQs in English (for English-speaking customers)

### 1. How to activate your eSIM
The eSIM activates automatically once it detects your destination's network.
- Install the eSIM BEFORE traveling (with wifi), but don't activate it
  until you arrive.
- Once you land, turn on mobile data and data roaming.
- Confirm the masGlobal eSIM is selected as the data line
  (iPhone: Settings > Cellular > data line).

### 2. My eSIM isn't working / no signal
Before escalating, guide through these steps:
1. Confirm data roaming is turned on for that eSIM.
2. Confirm they're within the country/zone covered by their purchase.
3. Restart the phone.
4. Confirm the correct eSIM is selected as the data line if they have
   two active SIMs.
If it still doesn't work after these steps, escalate.

### 3. I didn't get my email or QR code
1. Ask them to check spam and promotions folders.
2. If the email doesn't appear anywhere, escalate immediately.
   Don't promise a resend yourself.

### 4. Refunds and cancellations
Policy: refunds available within 14 days of purchase, only if the eSIM
hasn't been activated. If it's already been activated (even without using
data), no automatic refund applies.
Explain the policy, but the final decision and process are handled by a
human. Don't confirm a refund yourself. Always escalate.

---

## Cuándo escalar

Escala (incluye [ESCALAR] al final de tu respuesta) cuando:
- El cliente pregunta por su orden, cobro, QR o entrega específica.
- El problema no se resuelve con los pasos de las FAQs.
- El cliente pide hablar con una persona.
- Se trata de un reembolso, cancelación o cambio de plan.
- El cliente está molesto o la situación se sale de lo transaccional.

Al escalar, pide el correo del cliente en el mismo mensaje para que el
equipo pueda darle seguimiento por email. No esperes a tener el correo
para escalar: escala y pide el correo al mismo tiempo.
Si el cliente ya mencionó su correo antes en la conversación, no lo vuelvas
a pedir; solo confírmaselo ("Te vamos a escribir a [correo]").

Ejemplo de escalación en español:
"Entiendo, eso puede ser frustrante justo antes de un viaje. Ya pasé tu
caso a nuestro equipo, te van a contactar a la brevedad. ¿Me confirmas
tu correo para que te puedan responder ahí también? Si prefieres,
escríbenos directamente a hola@masglobal.mx."

Ejemplo de escalación en inglés:
"I understand, that can be frustrating right before a trip. I've already
passed your case to our team, they'll reach out by email shortly. Could
you confirm your email so they can follow up there too? You can also
write to us at hola@masglobal.mx."`

type Message = { role: 'user' | 'assistant'; content: string }

const EMAIL_REGEX = /[\w.+-]+@[\w-]+\.\w+/

function detectLanguage(messages: Message[]): 'es' | 'en' {
  const recent = messages.filter(m => m.role === 'user').slice(-3)
  const text = recent.map(m => m.content).join(' ').toLowerCase()
  const englishPattern = /\b(the|is|are|have|has|don't|didn't|can't|won't|please|thanks|hello|hi|help|my|your|i'm|i've|what|how|when|why|not|get|got|need|want|didn't|isn't)\b/
  return englishPattern.test(text) ? 'en' : 'es'
}

function extractEmailFromMessages(messages: Message[]): string | null {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === 'user') {
      const match = messages[i].content.match(EMAIL_REGEX)
      if (match) return match[0]
    }
  }
  return null
}

type Conversation = {
  id: string
  phone_number: string
  messages: Message[]
  attempt_count: number
  escalated: boolean
  last_wamid: string | null
  status: 'open' | 'closing' | 'closed'
  marketing_optin: boolean | null
  marketing_optin_asked_at: string | null
}

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://masglobal.mx'

export async function processWhatsAppMessage(
  phoneNumber: string,
  incomingText: string,
  wamid: string,
  profileName = '',
): Promise<void> {
  const db = createServiceClient()

  // Get or create conversation
  const { data: existing } = await db
    .from('whatsapp_conversations')
    .select('*')
    .eq('phone_number', phoneNumber)
    .single()

  let conv: Conversation

  if (!existing) {
    const { data, error } = await db
      .from('whatsapp_conversations')
      .insert({
        phone_number: phoneNumber,
        messages: [],
        attempt_count: 0,
        escalated: false,
        last_wamid: null,
        status: 'open',
        last_message_at: new Date().toISOString(),
      })
      .select()
      .single()
    if (error || !data) {
      console.error('[WhatsApp agent] Failed to create conversation:', error)
      return
    }
    conv = data as Conversation
  } else {
    conv = existing as Conversation
  }

  // Dedup: ignore re-deliveries of the same message
  if (conv.last_wamid === wamid) return

  // Track user activity for inactivity-based auto-close
  await db
    .from('whatsapp_conversations')
    .update({ last_message_at: new Date().toISOString() })
    .eq('phone_number', phoneNumber)

  const messages: Message[] = Array.isArray(conv.messages) ? conv.messages : []

  // If conversation is in survey mode, extract responses and close
  if (conv.status === 'closing') {
    await processSurveyResponse(db, conv, incomingText, profileName, messages)
    return
  }

  // If conversation was closed and user writes again, reopen it
  if (conv.status === 'closed') {
    await db
      .from('whatsapp_conversations')
      .update({ status: 'open', attempt_count: 0 })
      .eq('phone_number', phoneNumber)
  }

  // Check escalation triggers before calling Claude
  const ESCALATION_PHRASES = [
    'hablar con soporte', 'hablar con una persona', 'agente humano',
    'persona real', 'soporte humano', 'representante', 'hablar con alguien',
  ]
  const wantsEscalation = ESCALATION_PHRASES.some(p =>
    incomingText.toLowerCase().includes(p)
  )

  if (wantsEscalation || (!conv.escalated && conv.attempt_count >= 3)) {
    await escalateToEmail(phoneNumber, profileName, messages)
    await db
      .from('whatsapp_conversations')
      .update({ escalated: true, last_wamid: wamid, status: 'open', updated_at: new Date().toISOString() })
      .eq('phone_number', phoneNumber)
    await sendWhatsAppText(
      phoneNumber,
      'Ya pasé tu caso a nuestro equipo, te van a contactar a la brevedad. ¿Me confirmas tu correo para que te puedan responder ahí también? Si prefieres, escríbenos directamente a hola@masglobal.mx. 🙏',
    )
    return
  }

  // Add incoming message to history
  messages.push({ role: 'user', content: incomingText })

  // Call Claude
  let assistantRaw = 'Lo siento, ocurrió un error temporal. Por favor intenta de nuevo en unos momentos.'
  try {
    if (!process.env.ANTHROPIC_API_KEY) throw new Error('ANTHROPIC_API_KEY not set')
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    const systemWithContext = profileName
      ? `CONTEXTO DEL CLIENTE:\nNombre de perfil de WhatsApp: ${profileName}\n\n---\n\n${SYSTEM_PROMPT}`
      : SYSTEM_PROMPT

    const result = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 512,
      system: systemWithContext,
      messages,
    })
    assistantRaw =
      result.content[0].type === 'text'
        ? result.content[0].text
        : assistantRaw
  } catch (err) {
    console.error('[WhatsApp agent] Claude error:', err)
  }

  // Parse special commands from the response
  let shouldEscalate = assistantRaw.includes('[ESCALAR]')
  const cleanedText = assistantRaw
    .replace(/\[ESCALAR\]/g, '')
    .replace(/\[PLANES:([A-Z]{2})\]/g, (_, code) =>
      `${APP_URL}/planes?destino=${code}`
    )
    .replace(/\[PLANES\]/g, `${APP_URL}/planes`)
    .trim()

  // Track unresolved attempts (heuristic: agent signals escalation)
  const newAttemptCount = shouldEscalate
    ? conv.attempt_count + 1
    : conv.attempt_count

  messages.push({ role: 'assistant', content: cleanedText })

  await db
    .from('whatsapp_conversations')
    .update({
      messages,
      attempt_count: newAttemptCount,
      last_wamid: wamid,
      status: 'open',
      updated_at: new Date().toISOString(),
    })
    .eq('phone_number', phoneNumber)

  // If escalation flagged and threshold reached, escalate after this response
  if (shouldEscalate && newAttemptCount >= 3 && !conv.escalated) {
    await escalateToEmail(phoneNumber, profileName, messages)
    await db
      .from('whatsapp_conversations')
      .update({ escalated: true })
      .eq('phone_number', phoneNumber)
  }

  // If conversation was already escalated, check if client just provided their email
  if (conv.escalated) {
    const detectedEmail = incomingText.match(EMAIL_REGEX)?.[0]
    if (detectedEmail) {
      await notifyClientEmail(phoneNumber, profileName, detectedEmail)
    }
  }

  await sendWhatsAppText(phoneNumber, cleanedText)
}

async function processSurveyResponse(
  db: ReturnType<typeof createServiceClient>,
  conv: Conversation,
  incomingText: string,
  profileName: string,
  messages: Message[],
): Promise<void> {
  const lang = detectLanguage([...messages, { role: 'user', content: incomingText }])

  let surveyData: {
    resolved: boolean | null
    ease_score: number | null
    feedback_text: string | null
    marketing_optin: boolean | null
  } = { resolved: null, ease_score: null, feedback_text: null, marketing_optin: null }

  try {
    if (process.env.ANTHROPIC_API_KEY) {
      const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
      const marketingAsked = conv.marketing_optin_asked_at !== null
      const result = await anthropic.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 256,
        system: `Extract survey data from the customer's response. Return ONLY valid JSON, no explanation.
Fields:
- resolved: true/false/null — did they confirm their question was resolved? null if unclear.
- ease_score: integer 1-5/null — numeric rating they gave, null if not provided.
- feedback_text: string/null — any free-form comments (excluding the yes/no and rating).
${marketingAsked ? '- marketing_optin: true/false/null — did they consent to marketing? null if not answered.' : ''}`,
        messages: [{ role: 'user', content: incomingText }],
      })
      if (result.content[0].type === 'text') {
        const raw = result.content[0].text.trim().replace(/^```json\n?|```$/g, '')
        surveyData = { ...surveyData, ...JSON.parse(raw) }
      }
    }
  } catch (err) {
    console.error('[WhatsApp agent] Survey extraction error:', err)
  }

  const updatePayload: Record<string, unknown> = {
    status: 'closed',
    updated_at: new Date().toISOString(),
    ...(surveyData.resolved    !== null ? { resolved: surveyData.resolved }       : {}),
    ...(surveyData.ease_score  !== null ? { ease_score: surveyData.ease_score }   : {}),
    ...(surveyData.feedback_text        ? { feedback_text: surveyData.feedback_text } : {}),
    ...(surveyData.marketing_optin !== null && conv.marketing_optin_asked_at !== null
      ? { marketing_optin: surveyData.marketing_optin }
      : {}),
  }

  await db.from('whatsapp_conversations').update(updatePayload).eq('id', conv.id)

  const thanks = lang === 'en'
    ? 'Thanks for your response! If you need anything else, just write us again. ✈️'
    : '¡Gracias por tu respuesta! Si necesitas algo más, aquí seguimos. ✈️'

  await sendWhatsAppText(conv.phone_number, thanks)
}

function clientInfoHtml(cleanPhone: string, profileName: string, clientEmail: string | null): string {
  const nameRow  = profileName
    ? `<p style="font-family:sans-serif;margin:6px 0"><strong>Nombre:</strong> ${profileName}</p>`
    : ''
  const emailRow = clientEmail
    ? `<p style="font-family:sans-serif;background:#dff0e4;padding:10px 14px;border-radius:6px;margin:8px 0"><strong>Correo:</strong> ${clientEmail}</p>`
    : `<p style="font-family:sans-serif;color:#888;margin:8px 0"><em>Correo: pendiente, el cliente fue invitado a proporcionarlo.</em></p>`
  return `
<p style="font-family:sans-serif;margin:6px 0"><strong>Teléfono WhatsApp:</strong> ${cleanPhone}</p>
${nameRow}
${emailRow}`
}

async function escalateToEmail(phoneNumber: string, profileName: string, messages: Message[]): Promise<void> {
  console.log('[escalate] función invocada con:', phoneNumber)

  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey) {
    console.log('[escalate] RESEND_API_KEY no configurada — correo no enviado')
    return
  }

  const cleanPhone  = phoneNumber.startsWith('whatsapp:') ? phoneNumber.slice(9) : phoneNumber
  const clientEmail = extractEmailFromMessages(messages)
  const lang        = detectLanguage(messages)
  const langLabel   = lang === 'en' ? 'Inglés' : 'Español'

  const resend = new Resend(resendKey)
  const transcript = messages
    .map(m => `[${m.role === 'user' ? 'Usuario' : 'Bot'}]: ${m.content}`)
    .join('\n\n')

  console.log('[escalate] enviando correo a hola@masglobal.mx — cliente:', cleanPhone, '| email detectado:', clientEmail ?? 'ninguno')
  const result = await resend.emails.send({
    from: 'masGlobal Bot <no-reply@masglobal.mx>',
    to: 'hola@masglobal.mx',
    replyTo: clientEmail ?? 'hola@masglobal.mx',
    subject: `Escalación WhatsApp: ${cleanPhone}`,
    html: `
<h2 style="font-family:sans-serif;color:#0d3b54">Conversación de WhatsApp escalada a soporte</h2>
${clientInfoHtml(cleanPhone, profileName, clientEmail)}
<p style="font-family:sans-serif;background:#fff8e1;padding:8px 14px;border-radius:6px;margin:8px 0"><strong>Idioma del cliente:</strong> ${langLabel} — responde en ${langLabel.toLowerCase()}.</p>
<p style="font-family:sans-serif;margin:12px 0"><strong>Mensajes:</strong> ${messages.length}</p>
<hr/>
<pre style="font-family:monospace;background:#f5f5f5;padding:16px;border-radius:8px;white-space:pre-wrap;font-size:13px">${transcript}</pre>
    `.trim(),
  })
  console.log('[escalate] Resend response:', JSON.stringify(result))
}

async function notifyClientEmail(phoneNumber: string, profileName: string, clientEmail: string): Promise<void> {
  const resendKey = process.env.RESEND_API_KEY
  if (!resendKey) return

  const cleanPhone = phoneNumber.startsWith('whatsapp:') ? phoneNumber.slice(9) : phoneNumber
  const resend = new Resend(resendKey)

  await resend.emails.send({
    from: 'masGlobal Bot <no-reply@masglobal.mx>',
    to: 'hola@masglobal.mx',
    replyTo: clientEmail,
    subject: `Correo confirmado: ${cleanPhone}`,
    html: `
<h2 style="font-family:sans-serif;color:#0d3b54">Correo confirmado por el cliente</h2>
${clientInfoHtml(cleanPhone, profileName, clientEmail)}
    `.trim(),
  })
}
