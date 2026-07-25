import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getStripe } from '@/lib/stripe'
import { getMxnRate } from '@/lib/fx'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase'

const checkoutSchema = z.object({
  items: z.array(
    z.object({
      packageId: z.string().min(1),
      quantity: z.number().int().positive().max(10),
    })
  ).min(1).max(20),
  referralSlug: z.string().optional(),
  whatsappOptin: z.boolean().optional().default(false),
  currency: z.enum(['USD', 'MXN']).optional().default('USD'),
})

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  // Guest checkout allowed — user may be null

  const body = await req.json()
  console.log('[checkout] body:', JSON.stringify(body))
  const parsed = checkoutSchema.safeParse(body)
  if (!parsed.success) {
    console.error('[checkout] validation error:', JSON.stringify(parsed.error.flatten()))
    return NextResponse.json({ error: 'Invalid request: ' + JSON.stringify(parsed.error.flatten().fieldErrors) }, { status: 400 })
  }

  const { items, referralSlug, whatsappOptin, currency } = parsed.data
  const service = createServiceClient()

  // Fetch + validate packages
  const packageIds = items.map(i => i.packageId)
  const { data: packages, error: pkgError } = await service
    .from('esim_packages')
    .select('*')
    .in('id', packageIds)
    .eq('is_active', true)

  if (pkgError || !packages?.length) {
    return NextResponse.json({ error: 'Invalid packages' }, { status: 400 })
  }
  if (packages.length !== packageIds.length) {
    return NextResponse.json({ error: 'One or more packages are unavailable' }, { status: 400 })
  }

  // Resolve referral
  let referralLinkId: string | null = null
  if (referralSlug) {
    const { data: link } = await service
      .from('referral_links')
      .select('id')
      .eq('slug', referralSlug)
      .eq('is_active', true)
      .single()
    referralLinkId = link?.id ?? null
  }

  // Calculate total
  const lineItems = items.map(item => {
    const pkg = packages.find(p => p.id === item.packageId)!
    return { pkg, quantity: item.quantity }
  })
  const totalUsd = lineItems.reduce(
    (sum, { pkg, quantity }) => sum + pkg.price_usd * quantity,
    0
  )

  // Server-side rate resolution — client never controls this value
  let exchangeRateUsed: number | null = null
  let stripeCurrency: string = 'usd'

  if (currency === 'MXN') {
    exchangeRateUsed = await getMxnRate()
    stripeCurrency = 'mxn'
  }

  // Create pending order — user_id is null for guest orders
  const { data: order, error: orderError } = await service
    .from('orders')
    .insert({
      user_id:             user?.id ?? null,
      status:              'pending',
      total_usd:           totalUsd,
      currency,
      exchange_rate_used:  exchangeRateUsed,
      referral_link_id:    referralLinkId,
      whatsapp_optin:      whatsappOptin,
    })
    .select()
    .single()

  if (orderError || !order) {
    console.error('[checkout] order insert error:', orderError)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }

  // Create order items
  await service.from('order_items').insert(
    lineItems.map(({ pkg, quantity }) => ({
      order_id:         order.id,
      package_id:       pkg.id,
      quantity,
      unit_price_usd:   pkg.price_usd,
      provider:         pkg.provider,
      provider_order_id: pkg.provider_package_id,
    }))
  )

  // Create Stripe Checkout session
  // For guest users, omit customer_email so Stripe shows its own email collection field.
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? `https://${req.headers.get('host')}`

  try {
    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      client_reference_id: order.id,
      phone_number_collection: { enabled: true },
      ...(user?.email ? { customer_email: user.email } : {}),
      line_items: lineItems.map(({ pkg, quantity }) => {
        const unitPriceInCurrency = currency === 'MXN' && exchangeRateUsed
          ? Math.round(pkg.price_usd * exchangeRateUsed * 100)
          : Math.round(pkg.price_usd * 100)
        return {
          price_data: {
            currency: stripeCurrency,
            product_data: {
              name: pkg.name,
              description: `${pkg.data_gb === 0 ? 'Unlimited' : `${pkg.data_gb}GB`} · ${pkg.validity_days} days · ${
                pkg.countries.slice(0, 3).join(', ')
              }${pkg.countries.length > 3 ? ` +${pkg.countries.length - 3} more` : ''}`,
            },
            unit_amount: unitPriceInCurrency,
          },
          quantity,
        }
      }),
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout/cancel`,
      metadata: {
        order_id:         order.id,
        referral_link_id: referralLinkId ?? '',
        whatsapp_optin:   whatsappOptin ? 'true' : 'false',
      },
    })

    // Store session ID on order
    await service
      .from('orders')
      .update({ stripe_session_id: session.id })
      .eq('id', order.id)

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('[checkout] stripe error:', err)
    const msg = err instanceof Error ? err.message : 'Stripe error'
    return NextResponse.json({ error: `Payment setup failed: ${msg}` }, { status: 500 })
  }
}
