import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/types"

interface RecentlyViewedState {
  items: Product[]
  add: (product: Product) => void
  clear: () => void
}

const MAX_ITEMS = 10

export const useRecentlyViewed = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      items: [],
      add: (product) => {
        set((state) => {
          const filtered = state.items.filter((i) => i.id !== product.id)
          return { items: [product, ...filtered].slice(0, MAX_ITEMS) }
        })
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: "elezaby-recently-viewed",
    }
  )
)
