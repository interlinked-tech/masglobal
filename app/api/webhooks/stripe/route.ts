import { NextRequest, NextResponse } from 'next/server'
import type Stripe from 'stripe'
import isoCountries from 'i18n-iso-countries'
import esLocale from 'i18n-iso-countries/langs/es.json'
import { getStripe } from '@/lib/stripe'
import { createServiceClient } from '@/lib/supabase'
import { fulfillOrderItem } from '@/services/esim'
import type { Esim } from '@/types'
import { sendOrderConfirmation, sendEsimDelivery } from '@/services/notification'
import { recordConversion, resolveCommissionRate } from '@/services/referral'
import { sendWhatsAppWelcome } from '@/services/whatsapp-welcome'

isoCountries.registerLocale(esLocale)

function countryCodeToName(code: string): string {
  return isoCountries.getName(code.toUpperCase(), 'es') ?? code
}

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  if (!sig) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = getStripe().webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid signature'
    return NextResponse.json({ error: message }, { status: 400 })
  }

  console.log('[stripe/webhook] event received:', event.type)

  if (event.type === 'checkout.session.completed') {
    await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session)
  }

  return NextResponse.json({ received: true })
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const orderId = session.client_reference_id ?? session.metadata?.order_id
  if (!orderId) return

  const supabase = createServiceClient()

  // For guest checkouts, capture the email and phone Stripe collected
  const stripeEmail = session.customer_details?.email ?? session.customer_email ?? null
  const stripePhone = session.customer_details?.phone ?? null

  // [DEBUG] — eliminar tras confirmar valores
  console.log('[stripe/webhook] customer_details:', JSON.stringify(session.customer_details))
  console.log('[stripe/webhook] metadata:', JSON.stringify(session.metadata))
  console.log('[stripe/webhook] stripePhone:', stripePhone, '| whatsapp_optin raw:', session.metadata?.whatsapp_optin)

  // Mark paid and persist guest email if present (guest_phone column does not exist in schema)
  await supabase
    .from('orders')
    .update({
      status: 'paid',
      stripe_payment_intent_id: session.payment_intent as string,
      ...(stripeEmail ? { guest_email: stripeEmail } : {}),
    })
    .eq('id', orderId)

  // Auto-link to a registered account if the Stripe email matches an existing user
  if (stripeEmail) {
    const { data: matchedUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', stripeEmail)
      .maybeSingle()
    if (matchedUser) {
      await supabase
        .from('orders')
        .update({ user_id: matchedUser.id })
        .eq('id', orderId)
        .is('user_id', null)   // no sobreescribir si ya estaba ligado (usuario logueado)
    }
  }

  // Fetch order items
  const { data: orderItems } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', orderId)

  if (!orderItems?.length) return

  // Provision eSIMs — resolve package info per item so each WhatsApp message
  // carries the correct planName/destination/validityDays for that specific eSIM
  type ItemResult = { planName: string; destination: string; validityDays: number | null; esims: Esim[]; price: number }
  const itemResults: ItemResult[] = []
  const allEsims: Esim[] = []   // flat list used to guard whether delivery email should fire
  let failedItems = 0
  const fulfillmentErrors: Array<{ item_id: string; error: string }> = []

  for (const item of orderItems) {
    const { data: pkg } = await supabase
      .from('esim_packages')
      .select('name, countries, regions, metadata, validity_days')
      .eq('id', item.package_id)
      .single()

    const rawName = (pkg?.name ?? 'tu destino').replace(
      /\(Reduced to -1 kbps after -1gb used\)/gi,
      '(Datos ilimitados)',
    )
    const colonIdx = rawName.indexOf(': ')
    const meta = pkg?.metadata as Record<string, unknown> | null
    let dest: string
    if (colonIdx > 0) {
      dest = rawName.slice(0, colonIdx)
    } else {
      const regions   = pkg?.regions   as string[] | null
      const countries = pkg?.countries as string[] | null
      dest =
        regions?.[0] ??
        (typeof meta?.geography === 'string' ? meta.geography : undefined) ??
        (typeof meta?.region    === 'string' ? meta.region    : undefined) ??
        (countries?.[0] ? countryCodeToName(countries[0]) : undefined) ??
        'tu destino'
    }

    try {
      const esims = await fulfillOrderItem(item)
      allEsims.push(...esims)
      itemResults.push({ planName: rawName, destination: dest, validityDays: pkg?.validity_days ?? null, esims, price: item.unit_price_usd })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error(`Failed to fulfill order item ${item.id}:`, msg)
      fulfillmentErrors.push({ item_id: item.id, error: msg })
      failedItems++
    }
  }

  // Mark fulfilled only if at least one eSIM was provisioned successfully
  const finalStatus = failedItems === orderItems.length ? 'failed' : 'fulfilled'
  await supabase
    .from('orders')
    .update({
      status: finalStatus,
      ...(fulfillmentErrors.length > 0 ? { metadata: { fulfillment_errors: fulfillmentErrors } } : {}),
    })
    .eq('id', orderId)

  const firstName = session.customer_details?.name?.split(' ')[0] ?? 'viajero'

  // Fetch order + user for notifications
  const { data: order } = await supabase
    .from('orders')
    .select('*, users(*)')
    .eq('id', orderId)
    .single()

  // Build recipient: registered user takes priority; fall back to Stripe-collected email for guests
  const recipientEmail = (order?.users as { email?: string } | null)?.email ?? stripeEmail
  if (recipientEmail) {
    const recipient = (order?.users as { email: string } | null) ?? { email: recipientEmail }
    try {
      await sendOrderConfirmation(
        recipient as Parameters<typeof sendOrderConfirmation>[0],
        order!,
        firstName,
        itemResults.map(r => ({ planName: r.planName, destination: r.destination, price: r.price })),
      )
      if (allEsims.length > 0) {
        await sendEsimDelivery(
          recipient as Parameters<typeof sendEsimDelivery>[0],
          itemResults.filter(r => r.esims.length > 0).map(r => ({ planName: r.planName, destination: r.destination, esims: r.esims })),
          firstName,
        )
      }
    } catch (err) {
      console.error('Notification error:', err)
    }
  }

  // WhatsApp bienvenida — un mensaje por cada eSIM provisionado, con los datos correctos de ese item
  const whatsappOptin = session.metadata?.whatsapp_optin === 'true'
  console.log('[stripe/webhook] whatsapp gate:', { stripePhone, whatsappOptin, itemCount: itemResults.length })

  if (stripePhone && whatsappOptin && itemResults.length > 0) {
    for (const { planName: itemPlan, destination: itemDest, validityDays, esims: itemEsims } of itemResults) {
      for (const esim of itemEsims) {
        try {
          console.log('[stripe/webhook] sending WhatsApp for eSIM:', esim.iccid, '| dest:', itemDest)
          await sendWhatsAppWelcome(
            stripePhone,
            firstName,
            itemPlan,
            esim.qr_url,
            itemDest,
            esim.ios_quick_install,
            esim.android_quick_install,
            validityDays,
          )
          console.log('[stripe/webhook] WhatsApp sent OK — eSIM:', esim.iccid)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          console.error('[stripe/webhook] WhatsApp error for eSIM', esim.iccid, '(non-fatal):', msg)
          await supabase.from('orders').update({ metadata: { whatsapp_error: msg } }).eq('id', orderId)
        }
      }
    }
  } else {
    console.log('[stripe/webhook] WhatsApp skipped — gate conditions not met')
  }

  // Process referral commission (only for registered users — guests don't have user_id yet)
  const referralLinkId = session.metadata?.referral_link_id
  if (referralLinkId && order?.user_id) {
    const { data: link } = await supabase
      .from('referral_links')
      .select('commission_pct, owner_user_id')
      .eq('id', referralLinkId)
      .single()

    if (link) {
      try {
        const resolvedPct =
          (await resolveCommissionRate(link.owner_user_id)) ?? link.commission_pct
        await recordConversion(
          referralLinkId,
          order.user_id,
          orderId,
          order.total_usd,
          resolvedPct
        )
      } catch (err) {
        console.error('Referral conversion error:', err)
      }
    }
  }
}
