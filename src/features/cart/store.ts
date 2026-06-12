import { useMemo } from "react"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, Product } from "@/types"
import { findProduct } from "@/data/products"

// Persisted minimal shape — just what identifies a line item.
interface StoredLine {
  id: string
  quantity: number
  selectedSize?: string
}

interface CartState {
  lines: StoredLine[]
  isOpen: boolean
  addItem: (product: Product, quantity?: number, selectedSize?: string) => void
  removeItem: (productId: string, selectedSize?: string) => void
  updateQuantity: (
    productId: string,
    quantity: number,
    selectedSize?: string
  ) => void
  clearCart: () => void
  setIsOpen: (open: boolean) => void
  totalItems: () => number
  totalPrice: () => number
}

function hydrate(lines: StoredLine[]): CartItem[] {
  return lines.flatMap((l) => {
    const p = findProduct(l.id)
    if (!p) return []
    return [{ ...p, quantity: l.quantity, selectedSize: l.selectedSize }]
  })
}

// Shape persisted by v1, which stored full cart items under `items`.
interface LegacyPersistedCart {
  items: Array<Pick<CartItem, "id" | "quantity" | "selectedSize">>
}

function isLegacyPersistedCart(state: unknown): state is LegacyPersistedCart {
  return (
    typeof state === "object" &&
    state !== null &&
    "items" in state &&
    Array.isArray(state.items) &&
    !("lines" in state)
  )
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      addItem: (product, quantity = 1, selectedSize) => {
        set((state) => {
          const existing = state.lines.find(
            (l) => l.id === product.id && l.selectedSize === selectedSize
          )
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.id === product.id && l.selectedSize === selectedSize
                  ? { ...l, quantity: l.quantity + quantity }
                  : l
              ),
            }
          }
          return {
            lines: [
              ...state.lines,
              { id: product.id, quantity, selectedSize },
            ],
          }
        })
      },
      removeItem: (productId, selectedSize) => {
        set((state) => ({
          lines: state.lines.filter(
            (l) => !(l.id === productId && l.selectedSize === selectedSize)
          ),
        }))
      },
      updateQuantity: (productId, quantity, selectedSize) => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedSize)
          return
        }
        set((state) => ({
          lines: state.lines.map((l) =>
            l.id === productId && l.selectedSize === selectedSize
              ? { ...l, quantity }
              : l
          ),
        }))
      },
      clearCart: () => set({ lines: [] }),
      setIsOpen: (open) => set({ isOpen: open }),
      totalItems: () => get().lines.reduce((sum, l) => sum + l.quantity, 0),
      totalPrice: () =>
        get().lines.reduce((sum, l) => {
          const p = findProduct(l.id)
          return sum + (p ? p.price * l.quantity : 0)
        }, 0),
    }),
    {
      name: "elezaby-cart",
      partialize: (state) => ({ lines: state.lines }),
      version: 2,
      migrate: (persisted: unknown) => {
        // v1 persisted full CartItem[] as `items`; extract minimal lines.
        if (isLegacyPersistedCart(persisted)) {
          const lines: StoredLine[] = persisted.items.map((i) => ({
            id: i.id,
            quantity: i.quantity,
            selectedSize: i.selectedSize,
          }))
          return { lines }
        }
        return persisted as { lines: StoredLine[] }
      },
    }
  )
)

export function useCartItems(): CartItem[] {
  const lines = useCart((s) => s.lines)
  return useMemo(() => hydrate(lines), [lines])
}
