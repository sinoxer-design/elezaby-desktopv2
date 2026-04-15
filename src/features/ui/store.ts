import { create } from "zustand"

interface UIState {
  leftRailCollapsed: boolean
  deliveryMode: "delivery" | "pickup"
  toggleLeftRail: () => void
  setDeliveryMode: (mode: "delivery" | "pickup") => void
}

export const useUI = create<UIState>((set) => ({
  leftRailCollapsed: false,
  deliveryMode: "delivery",
  toggleLeftRail: () =>
    set((state) => ({ leftRailCollapsed: !state.leftRailCollapsed })),
  setDeliveryMode: (mode) => set({ deliveryMode: mode }),
}))
