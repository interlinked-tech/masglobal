import { NextRequest, NextResponse } from 'next/server'
import type Stripe from 'stripe'
import isoCountries from 'i18n-iso-countries'
import esLocale from 'i18n-iso-countries/langs/es.json'
import { getStripe } from '@/lib/stripe'
import { createServiceClient } from '@/lib/supabase'
import { fulfillOrderItem } from '@/services/esim'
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

  // Mark paid (and persist guest email + phone if present)
  await supabase
    .from('orders')
    .update({
      status: 'paid',
      stripe_payment_intent_id: session.payment_intent as string,
      ...(stripeEmail ? { guest_email: stripeEmail } : {}),
      ...(stripePhone ? { guest_phone: stripePhone } : {}),
    })
    .eq('id', orderId)

  // Fetch order items
  const { data: orderItems } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', orderId)

  if (!orderItems?.length) return

  // Provision eSIMs
  const allEsims = []
  let failedItems = 0
  const fulfillmentErrors: Array<{ item_id: string; error: string }> = []
  for (const item of orderItems) {
    try {
      const esims = await fulfillOrderItem(item)
      allEsims.push(...esims)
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

  // Resolve shared values used by both email and WhatsApp
  const firstName = session.customer_details?.name?.split(' ')[0] ?? 'viajero'
  const firstItemPackageId = orderItems[0]?.package_id
  let planName = 'tu destino'
  let destination = 'tu destino'
  if (firstItemPackageId) {
    const { data: pkg } = await supabase
      .from('esim_packages')
      .select('name, countries, regions, metadata')
      .eq('id', firstItemPackageId)
      .single()

    // [DEBUG] — eliminar tras confirmar qué campos tiene el paquete
    console.log('[stripe/webhook] package fields:', JSON.stringify({
      name:     pkg?.name,
      countries: pkg?.countries,
      regions:  pkg?.regions,
      metadata: pkg?.metadata,
    }))

    if (pkg?.name) {
      planName = pkg.name.replace(/\(Reduced to -1 kbps after -1gb used\)/gi, '(Datos ilimitados)')
      // Priority: "CountryName: specs" prefix → regions[0] → metadata.geography
      // → metadata.region → countries[0] (raw code) → 'tu destino'
      const colonIdx = planName.indexOf(': ')
      const meta = pkg.metadata as Record<string, unknown> | null
      if (colonIdx > 0) {
        destination = planName.slice(0, colonIdx)
      } else {
        const regions  = pkg.regions as string[] | null
        const countries = pkg.countries as string[] | null
        destination =
          regions?.[0] ??
          (typeof meta?.geography === 'string' ? meta.geography : undefined) ??
          (typeof meta?.region    === 'string' ? meta.region    : undefined) ??
          (countries?.[0] ? countryCodeToName(countries[0]) : undefined) ??
          'tu destino'
      }
    }
  }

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
      await sendOrderConfirmation(recipient as Parameters<typeof sendOrderConfirmation>[0], order!, firstName, planName, destination)
      if (allEsims.length > 0) {
        await sendEsimDelivery(
          recipient as Parameters<typeof sendEsimDelivery>[0],
          allEsims,
          planName,
          destination,
          firstName,
        )
      }
    } catch (err) {
      console.error('Notification error:', err)
    }
  }

  // WhatsApp bienvenida — solo si hay teléfono y el cliente dio opt-in
  const whatsappOptin = session.metadata?.whatsapp_optin === 'true'

  // [DEBUG] — eliminar tras confirmar valores
  console.log('[stripe/webhook] whatsapp gate:', { stripePhone, whatsappOptin, esimsCount: allEsims.length })

  if (stripePhone && whatsappOptin && allEsims.length > 0) {
    console.log('[stripe/webhook] entering WhatsApp welcome block')
    try {
      const firstEsim = allEsims[0]

      // [DEBUG] log real link values for QA — remove after confirming Roamify delivers them
      console.log('[stripe/webhook] esim install links:', {
        iccid:                 firstEsim.iccid,
        ios_quick_install:     firstEsim.ios_quick_install,
        android_quick_install: firstEsim.android_quick_install,
        qr_url:                firstEsim.qr_url,
      })
      await sendWhatsAppWelcome(stripePhone, firstName, planName, firstEsim.qr_url, destination, firstEsim.ios_quick_install, firstEsim.android_quick_install)
      console.log('[stripe/webhook] WhatsApp welcome sent OK')
    } catch (err) {
      // Non-fatal: email already delivered; WhatsApp is an additional channel
      const msg = err instanceof Error ? err.message : String(err)
      console.error('[stripe/webhook] WhatsApp welcome error (non-fatal):', msg)
      await supabase.from('orders').update({ metadata: { whatsapp_error: msg } }).eq('id', orderId)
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
