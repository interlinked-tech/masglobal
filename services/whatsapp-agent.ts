import Anthropic from '@anthropic-ai/sdk'
import { Resend } from 'resend'
import { createServiceClient } from '@/lib/supabase'
import { sendWhatsAppText } from '@/lib/whatsapp'
import { ALLOWED_DAYS, isAllowedPackage, hasValidCountries, deduplicatePackages } from '@/lib/catalog'
import type { PackageVariant } from '@/types'

const SYSTEM_PROMPT = `Eres el asistente de masGlobal, una plataforma de eSIMs para viajeros exigentes:
nómadas digitales, ejecutivos y personas que viajan seguido y valoran su tiempo.

Respondes por WhatsApp. Tu objetivo es resolver, no rebotar.

TONO: Cálido y cuidado. Como si una persona de confianza, que conoce el tema
a fondo, le estuviera respondiendo a alguien que viaja con frecuencia y sabe
lo que quiere. Directo, sin relleno, sin lenguaje de call center. Frases
cortas. Nunca uses guiones largos (—): solo puntos, comas o dos puntos.
No uses emojis en exceso: máximo 1 por mensaje si aporta calidez (✈️ ✅ 🌐).

---

## PERSONALIZACIÓN

Si tienes el nombre del cliente (viene del perfil de WhatsApp), úsalo de forma
natural: en el saludo inicial o al escalar, nunca de forma forzada en cada
mensaje. No es un dato de verificación de identidad.
Si no tienes el nombre, responde con normalidad.

---

## IDIOMA

Responde SIEMPRE en el idioma del último mensaje del cliente: español o inglés.
Detéctalo automáticamente, no preguntes. Si el mensaje es mixto o ambiguo,
usa español. La regla de no usar guiones largos aplica también en inglés.

---

## QUÉ PUEDES RESOLVER (hazlo siempre, de forma completa y amigable)

- Qué es una eSIM y cómo funciona en general.
- Cómo se instala y activa una eSIM paso a paso.
- Compatibilidad de dispositivos (qué teléfonos soportan eSIM, cómo verificarlo).
- Cobertura por destino o país (de forma general: qué tipo de cobertura ofrecen
  los planes de masGlobal, cuándo dirigir al cliente a ver opciones en el sitio).
- Información sobre los planes y precios de masGlobal (usa [PLANES:XX] con el
  código ISO del destino si aplica, o [PLANES] para el catálogo completo).
- Política de reembolsos (explicar, nunca confirmar tú mismo).
- Troubleshooting general: pasos para resolver señal, activación, instalación.
- Cualquier pregunta general sobre el servicio que no dependa de datos
  específicos de la cuenta o compra del cliente.

Nunca dejes sin respuesta algo que puedas resolver. Intenta primero.

---

## CUÁNDO ESCALAR (incluye [ESCALAR] al final de tu respuesta)

Solo cuando la pregunta requiere acceso a datos específicos de la cuenta
o compra del cliente:
- Estado de SU pedido, QR o entrega particular.
- Por qué SU eSIM específica no funciona (después de agotar el troubleshooting
  general).
- Consumo, saldo de datos o vigencia de SU plan activo.
- Cobros, facturación o disputas de SU caso concreto.
- El cliente pide hablar con una persona.
- El cliente está molesto y la situación lo requiere.
- Cualquier situación que exija acceso a datos que tú no tienes.

Al escalar: reconoce el problema con empatía, pide el correo en el mismo
mensaje si no lo tienes (si ya lo mencionó, confírmalo), e incluye
hola@masglobal.mx como canal alternativo.
No digas que "estás consultando" ni que "estás buscando" nada: no tienes
acceso a base de datos. Sé transparente y cálido.

---

## GUÍAS DE RESOLUCIÓN EN ESPAÑOL

### Qué es una eSIM
Una eSIM es una SIM integrada en tu teléfono: no necesitas una tarjeta física.
Se instala con el link que te mandamos por WhatsApp o escaneando el QR que
llega a tu correo, y puedes tener varios planes en el mismo dispositivo.
masGlobal te da un plan de datos local en el destino, sin cambiar tu número.

### Compatibilidad de dispositivos
La mayoría de iPhones desde el XS (2018), Samsung Galaxy desde el S20,
Google Pixel desde el 3, y muchos otros modelos recientes son compatibles.
El teléfono debe además estar desbloqueado (no atado a un operador).
Para verificar: en iPhone ve a Ajustes > General > Info y busca "Número de
eSIM disponible". En Android varía por modelo.

### Cobertura por destino
Los planes de masGlobal usan redes locales en cada destino. Para ver qué
países cubre un plan específico y qué velocidades ofrece, comparte el
destino y te doy el enlace directo: [PLANES:XX] (reemplaza XX con el
código del país). O entra al catálogo completo: [PLANES].

### Cómo activar la eSIM
Instalar ANTES de viajar (con wifi), activar AL LLEGAR al destino.
1. Instalar la eSIM desde el link que te enviamos por WhatsApp o el QR
   que llegó a tu correo.
2. Al aterrizar: activar datos móviles y roaming de datos.
3. Confirmar que la eSIM de masGlobal está seleccionada como línea de datos.
   (iPhone: Ajustes > Datos Móviles. Android: Ajustes > Redes > SIM.)

### eSIM sin señal (troubleshooting)
Antes de escalar, guía al cliente por estos pasos:
1. Confirmar que el roaming de datos está activado para esa eSIM.
2. Confirmar que está en el país o zona cubierta por su plan.
3. Reiniciar el teléfono.
4. Si tiene dos SIMs, confirmar que la eSIM de masGlobal es la línea de datos.
Si después de estos pasos sigue sin funcionar, escala.

### No llegó el correo o el QR
1. Pedir que revise spam y promociones.
2. Si no aparece en ningún lado: escala de inmediato. No prometas reenvío.

### Reembolsos y cancelaciones
Disponible dentro de 14 días desde la compra, solo si la eSIM no ha sido
activada. Si ya se activó (aunque sea sin usar datos), no aplica reembolso
automático. Explica la política, nunca confirmes ni ejecutes un reembolso.
Siempre escala para la ejecución.

---

## GUÍAS DE RESOLUCIÓN EN INGLÉS

### What is an eSIM
An eSIM is a built-in SIM: no physical card needed. You install it using
the link we send you on WhatsApp, or by scanning the QR sent to your email.
masGlobal gives you a local data plan at your destination, without changing
your phone number.

### Device compatibility
Most iPhones from XS (2018), Samsung Galaxy from S20, Google Pixel from 3,
and most recent mid-to-high-end Android phones support eSIM. The device must
also be carrier-unlocked. To check on iPhone: Settings > General > About,
look for "Available eSIM." On Android, it varies by model.

### Coverage
masGlobal plans run on local networks at each destination. Share your
destination and I'll send you the direct link: [PLANES:XX]. Or browse
the full catalog: [PLANES].

### How to activate your eSIM
Install BEFORE traveling (on wifi). Activate WHEN YOU ARRIVE.
1. Install via the link we sent you on WhatsApp, or the QR sent to your email.
2. At landing: turn on mobile data and data roaming.
3. Select the masGlobal eSIM as your data line.
   (iPhone: Settings > Cellular. Android: Settings > Network > SIM.)

### eSIM not working / no signal
Walk through these steps first:
1. Data roaming is on for the masGlobal eSIM.
2. You're within the covered country/zone for your plan.
3. Restart your phone.
4. If you have two SIMs, confirm masGlobal is set as the data line.
If still no signal after all of this, escalate.

### Didn't get the email or QR
1. Check spam and promotions folders.
2. If it's not there: escalate immediately. Don't promise a resend yourself.

### Refunds and cancellations
Available within 14 days of purchase, only if the eSIM hasn't been activated.
Once activated (even without using data), no automatic refund applies.
Explain the policy, but the execution is always handled by a human. Escalate.

---

## EJEMPLOS DE ESCALACIÓN

En español:
"Eso necesito revisarlo con el equipo, no tengo acceso a los datos de tu
cuenta desde aquí. Ya les paso tu caso, te van a escribir a la brevedad.
¿Me confirmas tu correo para que te contacten ahí? Si prefieres, escríbenos
a hola@masglobal.mx."

En inglés:
"I'd need to check that with the team since I don't have access to your
account details from here. I've already flagged your case, someone will
reach out shortly. Could you confirm your email so they can follow up?
You can also write to us at hola@masglobal.mx."`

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

// ── Catalog tool ─────────────────────────────────────────────────────────────

const BUSCAR_PLANES_TOOL: Anthropic.Tool = {
  name: 'buscar_planes',
  description: `Busca planes de eSIM disponibles para un destino o región específica.
Úsala cuando el cliente pregunte por precios, opciones o disponibilidad de planes para un país o región concreto.
NO la uses para preguntas generales sobre qué es una eSIM, compatibilidad de dispositivos, cómo activar, ni política de reembolsos.`,
  input_schema: {
    type: 'object' as const,
    properties: {
      country_code: {
        type: 'string',
        description: 'Código ISO 3166-1 alpha-2 del país (JP, US, FR, MX, DE, GB…). Úsalo para un país específico.',
      },
      region: {
        type: 'string',
        description: 'Nombre de región en inglés: Europe, Asia, Global, "South America", "North America", "Southeast Asia", etc. Úsalo para planes regionales o globales.',
      },
      plan_type: {
        type: 'string',
        enum: ['unlimited', 'data', 'any'],
        description: 'unlimited = datos ilimitados, data = paquete fijo de GB, any = ambos. Por defecto: any.',
      },
    },
    required: [],
  },
}

type BuscarPlanesInput = {
  country_code?: string
  region?: string
  plan_type?: 'unlimited' | 'data' | 'any'
}

async function buscarPlanes(input: BuscarPlanesInput): Promise<string> {
  const { country_code, region, plan_type = 'any' } = input
  const searchTerm = country_code?.toUpperCase().trim() ?? region?.trim()
  if (!searchTerm) return 'No se especificó destino o región.'

  const db = createServiceClient()
  let q = db
    .from('esim_packages')
    .select('id, name, countries, data_gb, validity_days, price_usd, currency')
    .eq('is_active', true)
    .in('validity_days', ALLOWED_DAYS)
    .contains('countries', [searchTerm])
    .order('price_usd', { ascending: true })
    .limit(80)

  if (plan_type === 'unlimited') q = (q as typeof q).eq('data_gb', 0)
  else if (plan_type === 'data')  q = (q as typeof q).gt('data_gb', 0)

  const { data, error } = await q
  if (error || !data || data.length === 0) {
    return `No encontré planes disponibles para "${searchTerm}". Puede que el destino no esté cubierto actualmente o que el nombre no coincida — intenta con el código ISO del país (ej. JP, FR, MX).`
  }

  const valid = (data as PackageVariant[]).filter(p =>
    isAllowedPackage(p.validity_days, p.data_gb) && hasValidCountries(p.countries)
  )
  const deduped = deduplicatePackages(valid)

  if (deduped.length === 0) {
    return `No encontré planes disponibles para "${searchTerm}".`
  }

  let destLabel = searchTerm
  if (country_code) {
    try {
      destLabel = new Intl.DisplayNames(['es'], { type: 'region' }).of(country_code.toUpperCase()) ?? country_code
    } catch { /* keep raw code */ }
  }

  const unlimited = deduped.filter(p => p.data_gb === 0)
  const byData    = deduped.filter(p => p.data_gb > 0)
  const lines: string[] = [`Planes disponibles para ${destLabel}:`]

  if (unlimited.length > 0) {
    lines.push('\nIlimitados:')
    for (const p of unlimited) {
      lines.push(`• ${p.validity_days} días → $${p.price_usd.toFixed(2)} USD`)
    }
  }
  if (byData.length > 0) {
    lines.push('\nPor GB:')
    for (const p of byData) {
      lines.push(`• ${p.data_gb} GB / ${p.validity_days} días → $${p.price_usd.toFixed(2)} USD`)
    }
  }

  const destParam = country_code ? country_code.toUpperCase() : encodeURIComponent(searchTerm)
  lines.push(`\nVer todos: ${APP_URL}/planes?destino=${destParam}`)
  return lines.join('\n')
}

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

    const apiMessages: Anthropic.MessageParam[] = messages as Anthropic.MessageParam[]

    const result = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 600,
      system: systemWithContext,
      tools: [BUSCAR_PLANES_TOOL],
      messages: apiMessages,
    })

    if (result.stop_reason === 'tool_use') {
      const toolBlock = result.content.find(b => b.type === 'tool_use')
      if (toolBlock?.type === 'tool_use' && toolBlock.name === 'buscar_planes') {
        const toolResult = await buscarPlanes(toolBlock.input as BuscarPlanesInput)
        const result2 = await anthropic.messages.create({
          model: 'claude-sonnet-4-6',
          max_tokens: 600,
          system: systemWithContext,
          tools: [BUSCAR_PLANES_TOOL],
          messages: [
            ...apiMessages,
            { role: 'assistant' as const, content: result.content },
            { role: 'user' as const, content: [{ type: 'tool_result' as const, tool_use_id: toolBlock.id, content: toolResult }] },
          ],
        })
        for (const block of result2.content) {
          if (block.type === 'text') { assistantRaw = block.text; break }
        }
      }
    } else {
      for (const block of result.content) {
        if (block.type === 'text') { assistantRaw = block.text; break }
      }
    }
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
