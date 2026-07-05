'use client'
import { useEffect } from 'react'
import { sendGAEvent } from '@next/third-parties/google'

interface Props {
  transactionId: string
  value: number
  itemName: string
  itemPrice: number
}

export function GaPurchaseEvent({ transactionId, value, itemName, itemPrice }: Props) {
  useEffect(() => {
    sendGAEvent('event', 'purchase', {
      transaction_id: transactionId,
      value,
      currency: 'USD',
      items: [{ item_id: transactionId, item_name: itemName, price: itemPrice, quantity: 1 }],
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transactionId])
  return null
}
