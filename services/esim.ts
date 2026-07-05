import { createServiceClient } from '@/lib/supabase'
import { getProvider, type ProviderName } from './providers'
import type { Esim, OrderItem } from '@/types'

export async function fulfillOrderItem(orderItem: OrderItem): Promise<Esim[]> {
  const supabase = createServiceClient()
  const provider = getProvider(orderItem.provider as ProviderName)

  const providerOrders = await provider.placeOrder(
    orderItem.provider_order_id ?? orderItem.package_id,
    orderItem.quantity,
    orderItem.order_id,
  )

  const esims: Esim[] = []
  for (const order of providerOrders) {
    const { data, error } = await supabase
      .from('esims')
      .insert({
        order_item_id:         orderItem.id,
        iccid:                 order.iccid,
        lpa_code:              order.lpa_code,
        qr_url:                order.qr_url,
        qr_data:               order.qr_data,
        ios_quick_install:     order.ios_quick_install,
        android_quick_install: order.android_quick_install,
        status:                order.status,
        expires_at:            order.expires_at,
        provider:              orderItem.provider,
        provider_esim_id:      order.provider_order_id,
        metadata:              order.metadata ?? null,
      })
      .select()
      .single()

    if (error) throw new Error(`Failed to save eSIM: ${error.message}`)
    esims.push(data as Esim)
  }

  await supabase
    .from('order_items')
    .update({ provider_order_id: providerOrders[0]?.provider_order_id })
    .eq('id', orderItem.id)

  return esims
}

export async function getEsimsByOrder(orderId: string): Promise<Esim[]> {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('esims')
    .select('*, order_items!inner(order_id)')
    .eq('order_items.order_id', orderId)
  if (error) throw new Error(error.message)
  return data as Esim[]
}
