import { useMemo } from "react"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/types"
import { findProduct } from "@/data/products"

interface WishlistState {
  ids: string[]
  toggle: (product: Product) => void
  remove: (productId: string) => void
  has: (productId: string) => boolean
  clear: () => void
}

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

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (product) => {
        set((state) => {
          if (state.ids.includes(product.id)) {
            return { ids: state.ids.filter((id) => id !== product.id) }
          }
          return { ids: [...state.ids, product.id] }
        })
      },
      remove: (productId) => {
        set((state) => ({ ids: state.ids.filter((id) => id !== productId) }))
      },
      has: (productId) => get().ids.includes(productId),
      clear: () => set({ ids: [] }),
    }),
    {
      name: "elezaby-wishlist",
      partialize: (state) => ({ ids: state.ids }),
      version: 2,
      migrate: (persisted: unknown) => {
        if (isLegacyPersistedState(persisted)) {
          return { ids: persisted.items.map((p) => p.id) }
        }
        return persisted as { ids: string[] }
      },
    }
  )
)

export function useWishlistItems(): Product[] {
  const ids = useWishlist((s) => s.ids)
  return useMemo(
    () => ids.map((id) => findProduct(id)).filter((p): p is Product => !!p),
    [ids]
  )
}
