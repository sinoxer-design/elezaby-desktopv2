import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/types"

interface WishlistState {
  items: Product[]
  toggle: (product: Product) => void
  remove: (productId: string) => void
  has: (productId: string) => boolean
  clear: () => void
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) => {
        set((state) => {
          if (state.items.some((i) => i.id === product.id)) {
            return { items: state.items.filter((i) => i.id !== product.id) }
          }
          return { items: [...state.items, product] }
        })
      },
      remove: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        }))
      },
      has: (productId) => get().items.some((i) => i.id === productId),
      clear: () => set({ items: [] }),
    }),
    {
      name: "elezaby-wishlist",
    }
  )
)
