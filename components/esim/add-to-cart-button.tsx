'use client'
import { useCart } from '@/hooks/use-cart'
import type { EsimPackage } from '@/types'

function CartIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function AddToCartButton({ pkg }: { pkg: EsimPackage }) {
  const { addItem, open } = useCart()
  return (
    <button
      type="button"
      onClick={() => { addItem(pkg); open() }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        background: '#f9100c',
        color: '#fff',
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: 15,
        padding: '13px 24px',
        borderRadius: 100,
        border: 'none',
        cursor: 'pointer',
        boxShadow: '0 6px 14px -4px rgba(249,16,12,.45)',
        whiteSpace: 'nowrap',
      }}
    >
      <CartIcon />
      Agregar al carrito
    </button>
  )
}
