import type { Order, Address } from "@/types"

export interface FamilyMember {
  id: string
  name: string
  relation: "Spouse" | "Child" | "Parent" | "Sibling"
  dob: string
  avatar?: string
}

export interface Prescription {
  id: string
  title: string
  uploadedAt: string
  status: "pending" | "reviewed" | "filled"
  doctor?: string
  notes?: string
}

export const mockUser = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  phone: "01234567890",
  dob: "1990-01-15",
  gender: "Male",
  loyaltyPoints: 1240,
}

export const mockOrders: Order[] = [
  {
    id: "EZB-784321",
    date: "2026-04-10",
    total: 540,
    status: "delivered",
    items: [
      { name: "CeraVe Moisturizing Cream 340g", image: "", quantity: 1, price: 450 },
      { name: "Avene Thermal Spring Water 300ml", image: "", quantity: 1, price: 210 },
    ],
  },
  {
    id: "EZB-784287",
    date: "2026-04-03",
    total: 1245,
    status: "shipped",
    items: [
      { name: "Omron Blood Pressure Monitor", image: "", quantity: 1, price: 1250 },
    ],
  },
  {
    id: "EZB-784201",
    date: "2026-03-22",
    total: 680,
    status: "processing",
    items: [
      { name: "Acuvue Monthly Contact Lenses (6-pack)", image: "", quantity: 1, price: 680 },
    ],
  },
  {
    id: "EZB-784098",
    date: "2026-03-14",
    total: 310,
    status: "cancelled",
    items: [
      { name: "Biotin Hair Formula", image: "", quantity: 1, price: 310 },
    ],
  },
]

export const mockAddresses: Address[] = [
  {
    id: "a1",
    type: "Home",
    name: "John Doe",
    phone: "01234567890",
    address: "12 Al Ahram Street, Heliopolis",
    city: "Cairo",
    governorate: "Cairo",
    isDefault: true,
  },
  {
    id: "a2",
    type: "Work",
    name: "John Doe",
    phone: "01234567890",
    address: "8 Tahrir Square, Downtown",
    city: "Cairo",
    governorate: "Cairo",
    isDefault: false,
  },
]

export const mockFamily: FamilyMember[] = [
  { id: "f1", name: "Sarah Doe", relation: "Spouse", dob: "1991-06-12" },
  { id: "f2", name: "Lily Doe", relation: "Child", dob: "2019-03-08" },
  { id: "f3", name: "Robert Doe", relation: "Parent", dob: "1963-11-21" },
]

export const mockPrescriptions: Prescription[] = [
  {
    id: "p1",
    title: "Allergy maintenance — Dr. Hassan",
    uploadedAt: "2026-04-08",
    status: "filled",
    doctor: "Dr. Ahmed Hassan",
    notes: "Cetirizine 10mg, once daily for 30 days.",
  },
  {
    id: "p2",
    title: "Back pain — Dr. Ramy",
    uploadedAt: "2026-04-11",
    status: "reviewed",
    doctor: "Dr. Ramy Fouad",
    notes: "Pharmacist reviewed — awaiting dispatch.",
  },
  {
    id: "p3",
    title: "Vitamin D — Dr. Leila",
    uploadedAt: "2026-04-14",
    status: "pending",
    doctor: "Dr. Leila Kamal",
  },
]
