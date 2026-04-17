import type { Product, Category } from "@/types"

// Small placeholder image helper — kept as a fallback if the generated image is missing.
const placeholder = (label: string, bg = "eaf2f8", fg = "1a3a6e") =>
  `https://placehold.co/400x400/${bg}/${fg}?text=${encodeURIComponent(label)}&font=poppins`

// Path to the generated product image, by slug. Files live in /public/products/<slug>.jpg
const productImage = (slug: string) => `/products/${slug}.jpg`

function mk(
  id: number,
  name: string,
  brand: string,
  category: Category,
  price: number,
  originalPrice: number | undefined,
  opts: Partial<Product> = {}
): Product {
  const slug = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 32)}-${id}`
  const discount =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : undefined
  return {
    id: String(id),
    slug,
    name,
    brand,
    category,
    price,
    originalPrice,
    discount,
    image: opts.image ?? productImage(slug),
    rating: opts.rating ?? 4.3 + (id % 7) * 0.1,
    reviewCount: opts.reviewCount ?? 20 + ((id * 17) % 280),
    inStock: opts.inStock ?? true,
    badge: opts.badge,
    size: opts.size,
    sizes: opts.sizes,
    description: opts.description,
  }
}

// Expose for fallback use in UI if needed
export const placeholderImage = placeholder

export const products: Product[] = [
  // ============ Baby Care ============
  mk(1, "Diapers Size 3 Mega Pack", "Pampers", "baby-care", 185, 240, { badge: "Best Seller" }),
  mk(2, "Baby Wipes 72-pack", "Pampers", "baby-care", 55, 70),
  mk(3, "Formula Stage 1 (800g)", "Aptamil", "baby-care", 420, 480),
  mk(4, "Rash Relief Cream", "Bepanthen", "baby-care", 140, 180, { badge: "-22%", inStock: false }),
  mk(5, "Baby Shampoo 500ml", "Johnson's", "baby-care", 62, 80),
  mk(6, "Feeding Bottle 240ml", "Tommee Tippee", "baby-care", 220, 280),
  mk(7, "Newborn Diapers Jumbo", "Pampers", "baby-care", 210, 260, { badge: "New" }),
  mk(8, "Baby Lotion 400ml", "Johnson's", "baby-care", 85, 110),

  // ============ Personal Care ============
  mk(10, "Electric Toothbrush Pro", "Oral-B", "personal-care", 1450, 1800),
  mk(11, "Body Wash 500ml", "Nivea", "personal-care", 95, 125, { badge: "2+1 Free" }),
  mk(12, "Deodorant Stick 50ml", "Nivea", "personal-care", 45, 60),
  mk(13, "Shaving Foam", "Gillette", "personal-care", 55, 70, { inStock: false }),
  mk(14, "Mouthwash 500ml", "Listerine", "personal-care", 85, 110),
  mk(15, "Body Lotion Nourish 400ml", "Nivea", "personal-care", 110, 145),
  mk(16, "Hand Sanitizer 250ml", "Dettol", "personal-care", 38, 50),
  mk(17, "Micellar Water 400ml", "Garnier", "personal-care", 89, 115),

  // ============ Skincare ============
  mk(20, "Moisturizing Cream 340g", "CeraVe", "skincare", 450, 650, { sizes: ["50g", "340g", "453g"], badge: "-31%" }),
  mk(21, "Thermal Spring Water 300ml", "Avene", "skincare", 210, 350, { badge: "-40%" }),
  mk(22, "Mineral 89 Serum", "Vichy", "skincare", 630, 1050, { badge: "-40%", inStock: false }),
  mk(23, "Effaclar Duo+", "La Roche-Posay", "skincare", 520, 680),
  mk(24, "Hyaluronic Acid 2% Serum", "The Ordinary", "skincare", 180, 240),
  mk(25, "Niacinamide 10% + Zinc", "The Ordinary", "skincare", 165, 220),
  mk(26, "Cleansing Gel 200ml", "CeraVe", "skincare", 320, 420),
  mk(27, "Cicaplast Baume B5", "La Roche-Posay", "skincare", 380, 490, { badge: "Best Seller" }),
  mk(28, "Sensibio H2O 500ml", "Bioderma", "skincare", 360, 475),
  mk(29, "Retinol 0.5% in Squalane", "The Ordinary", "skincare", 240, 320, { badge: "New", inStock: false }),

  // ============ Vitamins ============
  mk(40, "Omega-3 Fish Oil 1000mg", "Solgar", "vitamins", 340, 560, { badge: "-39%" }),
  mk(41, "Centrum Adults 60 tabs", "Centrum", "vitamins", 260, 340),
  mk(42, "Vitamin C 1000mg", "Nature's Bounty", "vitamins", 180, 240),
  mk(43, "Vitamin D3 2000 IU", "Solgar", "vitamins", 220, 290, { inStock: false }),
  mk(44, "Prenatal Gummies", "Vitabiotics", "vitamins", 395, 520),
  mk(45, "Magnesium Complex", "Centrum", "vitamins", 250, 320),
  mk(46, "Biotin Hair Formula", "Nature's Bounty", "vitamins", 310, 410),
  mk(47, "Probiotic 10 Billion", "Nature's Bounty", "vitamins", 440, 560),

  // ============ Medical Devices ============
  mk(50, "Digital Thermometer", "Braun", "medical-devices", 180, 240),
  mk(51, "Blood Pressure Monitor", "Omron", "medical-devices", 1250, 1600, { badge: "-22%", inStock: false }),
  mk(52, "Pulse Oximeter", "Beurer", "medical-devices", 420, 560),
  mk(53, "Glucose Monitoring Kit", "Accu-Chek", "medical-devices", 890, 1100),
  mk(54, "Pregnancy Test (2-pack)", "Clearblue", "medical-devices", 95, 125),
  mk(55, "Nebulizer Compact", "Omron", "medical-devices", 1850, 2300),

  // ============ Eye Care ============
  mk(60, "Contact Lens Solution 300ml", "OPTI-FREE", "eye-care", 140, 180),
  mk(61, "Monthly Contact Lenses (6-pack)", "Acuvue", "eye-care", 680, 860),
  mk(62, "Eye Drops Dry Relief 10ml", "Systane", "eye-care", 110, 145),
  mk(63, "Reading Glasses +2.0", "Foster Grant", "eye-care", 220, 290),

  // ============ Hair Care ============
  mk(70, "Anti-Dandruff Shampoo 400ml", "Head & Shoulders", "hair-care", 110, 145, { badge: "2+1 Free" }),
  mk(71, "Hair Repair Mask", "L'Oreal", "hair-care", 140, 195, { inStock: false }),
  mk(72, "Elvive Conditioner 400ml", "L'Oreal", "hair-care", 95, 125),
  mk(73, "Keratin Hair Serum", "L'Oreal", "hair-care", 280, 360),

  // ============ Sexual Wellness ============
  mk(80, "Durex Extra Safe 12-pack", "Durex", "sexual-wellness", 140, 180),
  mk(81, "Lubricant Gel 50ml", "Durex", "sexual-wellness", 220, 285),

  // ============ Mom & Maternity ============
  mk(90, "Stretch Mark Oil 100ml", "Bio-Oil", "mom-maternity", 320, 420),
  mk(91, "Nursing Pads 60-pack", "Lansinoh", "mom-maternity", 180, 230),
  mk(92, "Maternity Belt", "Belly Bandit", "mom-maternity", 450, 580),
]

// --- Curated slices used across the home page -----------------------------
// Homepage slices exclude out-of-stock items; OOS only appears on category/PLP.

export const dailyDeals: Product[] = products
  .filter((p) => p.inStock && p.discount && p.discount >= 20)
  .slice(0, 10)

export const bestSellers: Product[] = products
  .filter((p) => p.inStock && (p.badge === "Best Seller" || p.rating >= 4.6))
  .concat(
    products.filter((p) => p.inStock && p.reviewCount > 150)
  )
  .slice(0, 10)

export const skincarePicks: Product[] = products.filter(
  (p) => p.category === "skincare"
)

export const vitaminsSupplements: Product[] = products.filter(
  (p) => p.category === "vitamins"
)

export const babyCarePicks: Product[] = products.filter(
  (p) => p.category === "baby-care"
)

export const personalCarePicks: Product[] = products.filter(
  (p) => p.category === "personal-care"
)

export function findProduct(slugOrId: string): Product | undefined {
  return products.find((p) => p.slug === slugOrId || p.id === slugOrId)
}

export function filterProducts(opts: {
  category?: Category
  brand?: string
  search?: string
}): Product[] {
  return products.filter((p) => {
    if (opts.category && p.category !== opts.category) return false
    if (
      opts.brand &&
      p.brand.toLowerCase() !== opts.brand.toLowerCase()
    )
      return false
    if (opts.search) {
      const q = opts.search.toLowerCase()
      const hay = `${p.name} ${p.brand} ${p.category}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
}
