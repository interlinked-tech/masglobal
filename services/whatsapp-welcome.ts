const TWILIO_API_BASE = 'https://api.twilio.com/2010-04-01/Accounts'

// Mexican mobile numbers registered on WhatsApp use the old +521 prefix
// (country +52 + historical mobile digit 1). Stripe Checkout collects them in modern
// E.164 without the 1 (+52XXXXXXXXXX). This converts +52X… → +521X… when needed.
function normalizeMexicanPhone(phone: string): string {
  if (/^\+52(?!1)/.test(phone)) return '+521' + phone.slice(3)
  return phone
}

function twilioAuth() {
  const sid   = process.env.TWILIO_ACCOUNT_SID
  const token = process.env.TWILIO_AUTH_TOKEN
  const from  = process.env.TWILIO_WHATSAPP_FROM
  if (!sid || !token || !from) throw new Error('Twilio credentials not set')
  return { sid, auth: Buffer.from(`${sid}:${token}`).toString('base64'), from }
}

function buildFreeTextBody(
  firstName: string,
  planName: string,
  iosLink: string | null | undefined,
  androidLink: string | null | undefined,
): string {
  const hasIos     = !!iosLink
  const hasAndroid = !!androidLink

  let installSection: string
  if (hasIos && hasAndroid) {
    installSection =
      `📲 Instala tu eSIM en segundos:\n` +
      `• iPhone → ${iosLink}\n` +
      `• Android → ${androidLink}`
  } else if (hasIos) {
    installSection = `📲 Instala tu eSIM → ${iosLink}`
  } else if (hasAndroid) {
    installSection = `📲 Instala tu eSIM → ${androidLink}`
  } else {
    installSection = `Revisa tu correo para el código QR de instalación.`
  }

  return (
    `¡Hola ${firstName}! 🌍 Tu eSIM para ${planName} ya está lista.\n\n` +
    `${installSection}\n\n` +
    `Actívala cuando llegues a destino. Los datos no corren hasta entonces.\n\n` +
    `¡Buen viaje! 🌍 masGlobal`
  )
}

export async function sendWhatsAppWelcome(
  phone: string,
  firstName: string,
  planName: string,
  qrUrl: string | null,
  destination?: string,
  iosQuickInstall?: string | null,
  androidQuickInstall?: string | null,
  validityDays?: number | null,
): Promise<void> {
  const { sid, auth, from } = twilioAuth()
  const rawPhone = phone.startsWith('whatsapp:') ? phone.slice(9) : phone
  const to = `whatsapp:${normalizeMexicanPhone(rawPhone)}`

  const templateSid = process.env.TWILIO_TEMPLATE_WELCOME_SID
  const params: Record<string, string> = { From: from, To: to }

  if (templateSid) {
    // Approved Meta template.
    // Current template (3 variables): {{1}} name, {{2}} plan, {{3}} destination.
    // {{4}} and {{5}} are pre-wired for iOS/Android links — activate by deploying a new
    // template that includes those placeholders, then update TWILIO_TEMPLATE_WELCOME_SID.
    params.ContentSid = templateSid
    params.ContentVariables = JSON.stringify({
      '1': firstName,
      '2': planName,
      '3': iosQuickInstall       ?? '',
      '4': androidQuickInstall   ?? '',
      '5': validityDays != null   ? `${validityDays} días` : '',
      '6': destination            ?? planName,
    })
  } else {
    // Free-text fallback — uses install links instead of QR image attachment.
    // Works only within the 24-hour WhatsApp session window; first-contact messages
    // are rejected with 63016 until an approved template is active.
    params.Body = buildFreeTextBody(firstName, planName, iosQuickInstall, androidQuickInstall)
  }

  console.log('[whatsapp-welcome] to (raw JSON):', JSON.stringify(to), '| mode:', templateSid ? `template ${templateSid}` : 'free-text')

  const res = await fetch(`${TWILIO_API_BASE}/${sid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(params).toString(),
  })

  const responseText = await res.text()

  if (!res.ok) {
    throw new Error(`Twilio welcome ${res.status}: ${responseText}`)
  }

  try {
    const json = JSON.parse(responseText) as { sid?: string; status?: string }
    console.log('[whatsapp-welcome] accepted — sid:', json.sid, '| status:', json.status)
  } catch {
    console.log('[whatsapp-welcome] accepted (unparseable response):', responseText.slice(0, 200))
  }
}
