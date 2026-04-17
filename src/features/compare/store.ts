import { create } from "zustand"
import type { Product } from "@/types"

interface CompareState {
  anchor: Product | null
  items: Product[]
  isOpen: boolean
  open: (anchor: Product) => void
  close: () => void
  toggle: (product: Product) => void
  remove: (productId: string) => void
  clear: () => void
  has: (productId: string) => boolean
  setIsOpen: (open: boolean) => void
}

const MAX_EXTRA = 2 // user can pick up to 2 additional items to compare against the anchor

export const useCompare = create<CompareState>((set, get) => ({
  anchor: null,
  items: [],
  isOpen: false,
  open: (anchor) => set({ anchor, isOpen: true, items: [] }),
  close: () => set({ isOpen: false, items: [], anchor: null }),
  toggle: (product) => {
    set((state) => {
      if (state.anchor && state.anchor.id === product.id) return state
      if (state.items.some((i) => i.id === product.id)) {
        return { items: state.items.filter((i) => i.id !== product.id) }
      }
      if (state.items.length >= MAX_EXTRA) return state
      return { items: [...state.items, product] }
    })
  },
  remove: (productId) => {
    set((state) => ({ items: state.items.filter((i) => i.id !== productId) }))
  },
  clear: () => set({ items: [] }),
  has: (productId) => get().items.some((i) => i.id === productId),
  setIsOpen: (open) => set({ isOpen: open }),
}))
