import { create } from "zustand"
import type { Product } from "@/types"

interface CompareState {
  items: Product[]
  isOpen: boolean
  toggle: (product: Product) => void
  remove: (productId: string) => void
  clear: () => void
  has: (productId: string) => boolean
  setIsOpen: (open: boolean) => void
}

const MAX_ITEMS = 4

export const useCompare = create<CompareState>((set, get) => ({
  items: [],
  isOpen: false,
  toggle: (product) => {
    set((state) => {
      if (state.items.some((i) => i.id === product.id)) {
        return { items: state.items.filter((i) => i.id !== product.id) }
      }
      if (state.items.length >= MAX_ITEMS) return state
      return { items: [...state.items, product] }
    })
  },
  remove: (productId) => {
    set((state) => ({ items: state.items.filter((i) => i.id !== productId) }))
  },
  clear: () => set({ items: [], isOpen: false }),
  has: (productId) => get().items.some((i) => i.id === productId),
  setIsOpen: (open) => set({ isOpen: open }),
}))
