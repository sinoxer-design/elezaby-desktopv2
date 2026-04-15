import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, Product } from "@/types"

interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, quantity?: number, selectedSize?: string) => void
  removeItem: (productId: string, selectedSize?: string) => void
  updateQuantity: (productId: string, quantity: number, selectedSize?: string) => void
  clearCart: () => void
  setIsOpen: (open: boolean) => void
  totalItems: () => number
  totalPrice: () => number
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product, quantity = 1, selectedSize) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.id === product.id && i.selectedSize === selectedSize
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id && i.selectedSize === selectedSize
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            }
          }
          return {
            items: [...state.items, { ...product, quantity, selectedSize }],
          }
        })
      },
      removeItem: (productId, selectedSize) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === productId && i.selectedSize === selectedSize)
          ),
        }))
      },
      updateQuantity: (productId, quantity, selectedSize) => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedSize)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId && i.selectedSize === selectedSize
              ? { ...i, quantity }
              : i
          ),
        }))
      },
      clearCart: () => set({ items: [] }),
      setIsOpen: (open) => set({ isOpen: open }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: "elezaby-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
)
