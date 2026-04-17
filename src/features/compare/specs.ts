import type { Category, Product } from "@/types"

const SKIN_TYPES = ["All skin types", "Oily / combination", "Dry", "Sensitive", "Normal"]
const CONCERNS = [
  "Hydration",
  "Anti-aging",
  "Brightening",
  "Blemishes",
  "Redness",
  "Fine lines",
]
const SKIN_INGREDIENTS: Array<[RegExp, string]> = [
  [/hyalur/i, "Hyaluronic Acid"],
  [/niacinam/i, "Niacinamide, Zinc PCA"],
  [/retinol/i, "Retinol, Squalane"],
  [/vitamin c/i, "Vitamin C (Ascorbic Acid)"],
  [/thermal|spring/i, "Thermal Spring Water"],
  [/mineral 89|mineral/i, "Mineral-rich Thermal Water"],
  [/effaclar/i, "Salicylic Acid, LHA"],
  [/cerave|moistur/i, "Ceramides, Glycerin"],
  [/sensibio/i, "Micellar complex"],
  [/cicaplast/i, "Panthenol 5%, Madecassoside"],
]
const HAIR_INGREDIENTS: Array<[RegExp, string]> = [
  [/repair|mask/i, "Argan Oil, Keratin"],
  [/dandruff|anti-dand/i, "Zinc Pyrithione"],
  [/elvive|condition/i, "Pro-Keratin, Ceramide"],
  [/keratin|serum/i, "Keratin, Vitamin E"],
]
const BABY_INGREDIENTS: Array<[RegExp, string]> = [
  [/rash|bepan/i, "Panthenol, Lanolin"],
  [/shampoo/i, "Mild surfactants, Chamomile"],
  [/lotion/i, "Glycerin, Aloe Vera"],
  [/wipe/i, "99% water, Panthenol"],
  [/formula/i, "Whey protein, DHA"],
]

// Pick one by hashing the id
function pickFrom<T>(list: T[], seed: string): T {
  const n = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
  return list[n % list.length]
}

function inferIngredient(
  product: Product,
  table: Array<[RegExp, string]>,
  fallback: string
): string {
  for (const [re, val] of table) if (re.test(product.name)) return val
  return fallback
}

export function getProductSpecs(product: Product): Record<string, string> {
  if (product.specs) return product.specs

  const base: Record<string, string> = {
    Brand: product.brand,
    Size: product.size ?? product.sizes?.[0] ?? inferSize(product),
    Rating: `${product.rating.toFixed(1)} / 5 · ${product.reviewCount} reviews`,
  }

  const byCategory: Record<Category, (p: Product) => Record<string, string>> = {
    skincare: (p) => ({
      "Skin type": pickFrom(SKIN_TYPES, p.id),
      "Key ingredients": inferIngredient(p, SKIN_INGREDIENTS, "Plant extracts, Glycerin"),
      Concern: pickFrom(CONCERNS, p.id + "c"),
      Fragrance: pickFrom(["Fragrance-free", "Light fragrance"], p.id + "f"),
      Dermatologist: "Tested · Non-comedogenic",
    }),
    "baby-care": (p) => ({
      "Age range": pickFrom(["0-6 months", "6-12 months", "1-3 years", "All ages"], p.id),
      "Key ingredients": inferIngredient(p, BABY_INGREDIENTS, "Gentle formula"),
      Scent: pickFrom(["Unscented", "Mild"], p.id + "s"),
      Hypoallergenic: "Yes",
      "Paraben-free": "Yes",
    }),
    "personal-care": (p) => ({
      Type: inferPersonalType(p),
      "Skin type": pickFrom(SKIN_TYPES, p.id),
      "Key ingredients": inferIngredient(p, SKIN_INGREDIENTS, "Mild surfactants"),
      Fragrance: pickFrom(["Fragrance-free", "Classic scent", "Fresh"], p.id + "p"),
    }),
    vitamins: (p) => ({
      Form: inferVitaminForm(p),
      Dosage: pickFrom(["1 capsule / day", "2 tablets / day", "1 gummy / day", "1 softgel / day"], p.id),
      Count: pickFrom(["30 count", "60 count", "90 count", "120 count"], p.id + "c"),
      "Suitable for": pickFrom(["Adults", "Adults 12+", "Pregnancy-safe", "Vegetarian"], p.id + "s"),
      "Lab tested": "Yes",
    }),
    "medical-devices": (p) => ({
      Power: pickFrom(["Battery (AA)", "Rechargeable", "USB-C", "Wall adapter"], p.id),
      Warranty: pickFrom(["1 year", "2 years", "3 years"], p.id + "w"),
      "Memory slots": pickFrom(["30 readings", "60 readings", "90 readings"], p.id + "m"),
      Connectivity: pickFrom(["Bluetooth", "None", "USB"], p.id + "co"),
      "Clinically validated": "Yes",
    }),
    "eye-care": (p) => ({
      Type: pickFrom(["Preservative-free", "Multi-dose", "Single-use"], p.id),
      Volume: product.size ?? pickFrom(["10ml", "15ml", "30ml", "300ml"], p.id + "v"),
      "Suitable for": pickFrom(["Contact lens wearers", "Dry eyes", "Redness relief"], p.id + "s"),
      Preservative: pickFrom(["Preservative-free", "BAK-free"], p.id + "p"),
    }),
    "hair-care": (p) => ({
      "Hair type": pickFrom(["All types", "Dry & damaged", "Oily", "Curly", "Color-treated"], p.id),
      "Key ingredients": inferIngredient(p, HAIR_INGREDIENTS, "Argan oil, Biotin"),
      Concern: pickFrom(["Frizz", "Breakage", "Dandruff", "Volume"], p.id + "c"),
      Sulfate: pickFrom(["Sulfate-free", "Contains sulfates"], p.id + "s"),
    }),
    "sexual-wellness": (p) => ({
      Material: pickFrom(["Latex", "Latex-free", "Silicone-based", "Water-based"], p.id),
      "Pack size": pickFrom(["3 pack", "12 pack", "24 pack", "50ml"], p.id + "p"),
      Features: pickFrom(["Extra thin", "Ribbed", "Long-lasting", "Flavored"], p.id + "f"),
    }),
    "mom-maternity": (p) => ({
      Stage: pickFrom(["Prenatal", "Postnatal", "All stages"], p.id),
      "Suitable for": pickFrom(["Sensitive skin", "Breastfeeding", "Stretch marks"], p.id + "s"),
      "Key ingredients": pickFrom(["Vitamin E, PurCellin Oil", "Shea butter, Cocoa butter", "Lanolin"], p.id + "k"),
      Fragrance: pickFrom(["Fragrance-free", "Mild"], p.id + "f"),
    }),
  }

  return { ...base, ...byCategory[product.category](product) }
}

function inferSize(p: Product): string {
  const m = p.name.match(/(\d+\s?(?:g|ml|mg|IU|tabs?|pack|capsules?))/i)
  return m ? m[1] : "Standard"
}

function inferVitaminForm(p: Product): string {
  if (/gumm/i.test(p.name)) return "Gummies"
  if (/softgel|oil|omega/i.test(p.name)) return "Softgel"
  if (/capsul/i.test(p.name)) return "Capsules"
  if (/tab/i.test(p.name)) return "Tablets"
  return "Tablets"
}

function inferPersonalType(p: Product): string {
  if (/wash|gel/i.test(p.name)) return "Body wash"
  if (/lotion/i.test(p.name)) return "Body lotion"
  if (/deodorant/i.test(p.name)) return "Deodorant"
  if (/shav/i.test(p.name)) return "Shaving"
  if (/mouthwash/i.test(p.name)) return "Oral care"
  if (/toothbrush/i.test(p.name)) return "Oral care"
  if (/sanit/i.test(p.name)) return "Hygiene"
  if (/micellar/i.test(p.name)) return "Cleanser"
  return "Personal care"
}

export function specKeysFor(products: Product[]): string[] {
  const union = new Set<string>()
  for (const p of products) {
    Object.keys(getProductSpecs(p)).forEach((k) => union.add(k))
  }
  return Array.from(union)
}
