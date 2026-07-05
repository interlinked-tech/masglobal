'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { EsimPackage } from '@/types'

export interface CartItem {
  package: EsimPackage
  quantity: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (pkg: EsimPackage) => void
  removeItem: (packageId: string) => void
  updateQuantity: (packageId: string, quantity: number) => void
  clearCart: () => void
  open: () => void
  close: () => void
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (pkg) => {
        const existing = get().items.find(i => i.package.id === pkg.id)
        if (existing) {
          set({
            items: get().items.map(i =>
              i.package.id === pkg.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          })
        } else {
          set({ items: [...get().items, { package: pkg, quantity: 1 }] })
        }
      },

      removeItem: (packageId) =>
        set({ items: get().items.filter(i => i.package.id !== packageId) }),

      updateQuantity: (packageId, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter(i => i.package.id !== packageId) })
        } else {
          set({
            items: get().items.map(i =>
              i.package.id === packageId ? { ...i, quantity } : i
            ),
          })
        }
      },

      clearCart: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: 'esim-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
)
