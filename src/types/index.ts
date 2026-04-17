export type Category =
  | "baby-care"
  | "personal-care"
  | "skincare"
  | "vitamins"
  | "medical-devices"
  | "eye-care"
  | "hair-care"
  | "sexual-wellness"
  | "mom-maternity"

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  category: Category
  price: number
  originalPrice?: number
  discount?: number
  image: string
  size?: string
  sizes?: string[]
  badge?: string
  inStock: boolean
  rating: number
  reviewCount: number
  description?: string
  specs?: Record<string, string>
}

export interface CartItem extends Product {
  quantity: number
  selectedSize?: string
}

export interface WishlistItem extends Product {}

export interface Order {
  id: string
  date: string
  total: number
  status: "delivered" | "processing" | "shipped" | "cancelled"
  items: Array<{
    name: string
    image: string
    quantity: number
    price: number
  }>
}

export interface Address {
  id: string
  type: "Home" | "Work"
  name: string
  phone: string
  address: string
  city: string
  governorate: string
  isDefault: boolean
}

export interface BrandInfo {
  slug: string
  name: string
}

export interface SubcategoryInfo {
  slug: string
  name: string
}

export interface CategoryInfo {
  slug: Category
  name: string
  icon: string // lucide icon name
  description?: string
  subcategories?: SubcategoryInfo[]
}
