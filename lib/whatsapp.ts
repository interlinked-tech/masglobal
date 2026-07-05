const TWILIO_API_BASE = 'https://api.twilio.com/2010-04-01/Accounts'

function normalizeMexicanPhone(phone: string): string {
  if (/^\+52(?!1)/.test(phone)) return '+521' + phone.slice(3)
  return phone
}

function getConfig() {
  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken  = process.env.TWILIO_AUTH_TOKEN
  const from       = process.env.TWILIO_WHATSAPP_FROM
  if (!accountSid || !authToken || !from) {
    throw new Error('TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN or TWILIO_WHATSAPP_FROM not set')
  }
  const auth = Buffer.from(`${accountSid}:${authToken}`).toString('base64')
  return { accountSid, auth, from }
}

export async function sendWhatsAppText(to: string, body: string): Promise<void> {
  const { accountSid, auth, from } = getConfig()
  const rawPhone = to.startsWith('whatsapp:') ? to.slice(9) : to
  const toFormatted = `whatsapp:${normalizeMexicanPhone(rawPhone)}`
  const res = await fetch(`${TWILIO_API_BASE}/${accountSid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      From: from,
      To:   toFormatted,
      Body: body,
    }).toString(),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Twilio API ${res.status}: ${err}`)
  }
}

// Twilio no expone endpoint de read-receipt — no-op
export async function markAsRead(_messageId: string): Promise<void> {}
