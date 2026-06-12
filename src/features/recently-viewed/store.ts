import { useMemo } from "react"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/types"
import { findProduct } from "@/data/products"

interface RecentlyViewedState {
  ids: string[]
  add: (product: Product) => void
  clear: () => void
}

const MAX_ITEMS = 10

// Shape persisted by v1, which stored full Product[] under `items`.
function isLegacyPersistedState(
  state: unknown
): state is { items: Array<Pick<Product, "id">> } {
  return (
    typeof state === "object" &&
    state !== null &&
    "items" in state &&
    Array.isArray(state.items) &&
    !("ids" in state)
  )
}

export const useRecentlyViewed = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      ids: [],
      add: (product) => {
        set((state) => {
          const filtered = state.ids.filter((id) => id !== product.id)
          return { ids: [product.id, ...filtered].slice(0, MAX_ITEMS) }
        })
      },
      clear: () => set({ ids: [] }),
    }),
    {
      name: "elezaby-recently-viewed",
      partialize: (state) => ({ ids: state.ids }),
      version: 2,
      migrate: (persisted: unknown) => {
        if (isLegacyPersistedState(persisted)) {
          return { ids: persisted.items.map((p) => p.id).slice(0, MAX_ITEMS) }
        }
        return persisted as { ids: string[] }
      },
    }
  )
)

// Resolve stored ids against the current products data so display always
// reflects the latest product fields (images, price, etc).
export function useRecentlyViewedItems(): Product[] {
  const ids = useRecentlyViewed((s) => s.ids)
  return useMemo(
    () => ids.map((id) => findProduct(id)).filter((p): p is Product => !!p),
    [ids]
  )
}
