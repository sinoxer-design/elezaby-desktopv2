import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface AuthUser {
  firstName: string
  lastName: string
  email: string
  phone?: string
  dob?: string
  gender?: "Male" | "Female" | "Other"
  interests?: string[]
  notifyEmail?: boolean
  notifySms?: boolean
  loyaltyPoints?: number
}

interface AuthState {
  isSignedIn: boolean
  user: AuthUser | null
  signIn: (user: AuthUser) => void
  signOut: () => void
  updateUser: (patch: Partial<AuthUser>) => void
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      isSignedIn: false,
      user: null,
      signIn: (user) => set({ isSignedIn: true, user }),
      signOut: () => set({ isSignedIn: false, user: null }),
      updateUser: (patch) => {
        const current = get().user
        if (!current) return
        set({ user: { ...current, ...patch } })
      },
    }),
    {
      name: "elezaby-auth",
    }
  )
)
