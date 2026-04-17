export interface StoreLocation {
  id: string
  name: string
  area: string
  address: string
  phone: string
  hours: string
  distanceKm: number
}

export const stores: StoreLocation[] = [
  {
    id: "zamalek",
    name: "Elezaby Zamalek",
    area: "Zamalek",
    address: "26 July St., next to Gezira Club, Cairo",
    phone: "+20 2 2735 1234",
    hours: "Open 24 hours",
    distanceKm: 1.2,
  },
  {
    id: "maadi",
    name: "Elezaby Maadi",
    area: "Maadi",
    address: "Road 9, Degla, Maadi, Cairo",
    phone: "+20 2 2519 6677",
    hours: "8:00 AM - 1:00 AM",
    distanceKm: 4.6,
  },
  {
    id: "heliopolis",
    name: "Elezaby Heliopolis",
    area: "Heliopolis",
    address: "Baghdad St., Korba, Heliopolis, Cairo",
    phone: "+20 2 2418 5544",
    hours: "9:00 AM - 12:00 AM",
    distanceKm: 7.1,
  },
  {
    id: "nasr-city",
    name: "Elezaby Nasr City",
    area: "Nasr City",
    address: "Abbas El-Akkad St., Nasr City, Cairo",
    phone: "+20 2 2274 9900",
    hours: "Open 24 hours",
    distanceKm: 9.8,
  },
  {
    id: "new-cairo",
    name: "Elezaby New Cairo",
    area: "New Cairo",
    address: "Cairo Festival City Mall, Ring Rd.",
    phone: "+20 2 2618 3344",
    hours: "10:00 AM - 12:00 AM",
    distanceKm: 14.3,
  },
  {
    id: "dokki",
    name: "Elezaby Dokki",
    area: "Dokki",
    address: "Tahrir St., Dokki, Giza",
    phone: "+20 2 3336 2211",
    hours: "8:00 AM - 2:00 AM",
    distanceKm: 3.4,
  },
]

// Deterministic pseudo-availability based on product id + store id
// so the same product always shows the same stock across stores.
export function getAvailability(productId: string, storeId: string) {
  const hash = [...`${productId}-${storeId}`].reduce(
    (acc, c) => (acc * 31 + c.charCodeAt(0)) >>> 0,
    0
  )
  const bucket = hash % 10
  if (bucket < 2) return { status: "out" as const, count: 0 }
  if (bucket < 5) return { status: "low" as const, count: (hash % 3) + 1 }
  return { status: "in" as const, count: (hash % 15) + 5 }
}
