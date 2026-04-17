import type { Category, Product } from "@/types"
import { products } from "@/data/products"

const complements: Record<Category, Category[]> = {
  "baby-care": ["personal-care", "vitamins"],
  "personal-care": ["skincare", "hair-care"],
  "skincare": ["hair-care", "vitamins"],
  "vitamins": ["skincare", "medical-devices"],
  "medical-devices": ["vitamins", "personal-care"],
  "eye-care": ["vitamins", "skincare"],
  "hair-care": ["personal-care", "skincare"],
  "sexual-wellness": ["vitamins", "personal-care"],
  "mom-maternity": ["baby-care", "vitamins"],
}

// Products commonly added on top of any order (household essentials)
const essentialIds = new Set(["12", "16", "13", "42", "50", "2"])

export function frequentlyBoughtTogether(product: Product, count = 2): Product[] {
  // Same category, different from current, biased toward cheaper add-ons
  return products
    .filter((p) => p.category === product.category && p.id !== product.id && p.inStock)
    .sort((a, b) => a.price - b.price)
    .slice(0, count)
}

export function pairsWith(product: Product, count = 6): Product[] {
  const targetCats = complements[product.category] ?? []
  const pool = products.filter(
    (p) => targetCats.includes(p.category) && p.id !== product.id && p.inStock
  )
  // Mix brands a bit: prefer higher rating first, then shuffle-ish by id
  return pool
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count)
}

export function checkoutExtras(
  excludeIds: Set<string>,
  count = 4
): Product[] {
  const pool = products.filter(
    (p) => p.inStock && !excludeIds.has(p.id)
  )
  const essentials = pool.filter((p) => essentialIds.has(p.id))
  const rest = pool
    .filter((p) => !essentialIds.has(p.id))
    .sort((a, b) => b.rating - a.rating)
  return [...essentials, ...rest].slice(0, count)
}
