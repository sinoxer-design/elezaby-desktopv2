import { useState } from "react"
import { BookOpen, FlaskConical, ListChecks } from "lucide-react"
import type { Product } from "@/types"
import { cn } from "@/lib/utils"

type TabKey = "description" | "usage" | "ingredients"

interface ProductInfoTabsProps {
  product: Product
}

// Category-aware mock content so every product displays something plausible
// until we have real PIM data behind this page.
function getContent(product: Product) {
  const category = product.category

  const description: Record<string, string> = {
    "baby-care": `${product.name} from ${product.brand} is dermatologist-tested and gentle enough for delicate newborn skin. Free of parabens, phthalates, and artificial fragrance, it fits seamlessly into everyday baby care routines.`,
    "personal-care": `${product.name} is a daily essential from ${product.brand}, formulated for comfort, efficacy, and long-lasting freshness. Suitable for all skin types and most commonly sensitive scalps.`,
    skincare: `${product.name} is part of ${product.brand}'s clinically-tested range. Its lightweight, non-comedogenic formula hydrates the skin barrier and is suitable for daily morning and evening use.`,
    vitamins: `${product.name} from ${product.brand} is a high-potency supplement designed to support daily wellness, immunity, and sustained energy. Non-GMO and gluten-free.`,
    "medical-devices": `${product.name} by ${product.brand} delivers clinically-accurate readings in a compact, easy-to-use form factor — designed for at-home and on-the-go monitoring.`,
    "eye-care": `${product.name} from ${product.brand} provides lasting comfort and hydration. Preservative-friendly formula suitable for contact-lens wearers.`,
    "hair-care": `${product.name} from ${product.brand} nourishes the scalp and strengthens hair from root to tip, reducing breakage with regular use.`,
    "sexual-wellness": `${product.name} is a discreetly-packaged product from ${product.brand}, formulated for comfort and reliability.`,
    "mom-maternity": `${product.name} is designed by ${product.brand} to support mothers through pregnancy and postpartum recovery with carefully selected, safe ingredients.`,
  }

  const usage: Record<string, string[]> = {
    "baby-care": [
      "Apply a small amount to clean, dry skin.",
      "Gently massage in with your fingertips — avoid contact with eyes.",
      "Use up to twice daily or as directed by your pediatrician.",
    ],
    "personal-care": [
      "Wet the skin or hair with warm water.",
      "Apply a coin-sized amount and lather gently.",
      "Rinse thoroughly. For best results, use daily.",
    ],
    skincare: [
      "Apply to cleansed, toned skin morning and night.",
      "Use a pea-sized amount — a little goes a long way.",
      "Follow with SPF 30+ during daytime use.",
    ],
    vitamins: [
      "Take 1 capsule daily with a meal.",
      "Do not exceed the recommended dosage.",
      "Consult a doctor if pregnant, nursing, or on medication.",
    ],
    "medical-devices": [
      "Read the full user manual before first use.",
      "Calibrate the device if prompted.",
      "Store in a cool, dry place between uses.",
    ],
    "eye-care": [
      "Instill 1-2 drops in the affected eye as needed.",
      "Blink several times to distribute evenly.",
      "Do not touch the dropper tip to any surface.",
    ],
    "hair-care": [
      "Apply to wet hair and massage into the scalp.",
      "Leave on for 2-3 minutes, then rinse thoroughly.",
      "Use 2-3 times per week.",
    ],
    "sexual-wellness": [
      "Check the product packaging for the expiry date.",
      "Follow the usage instructions on the leaflet.",
      "Store at room temperature away from direct sunlight.",
    ],
    "mom-maternity": [
      "Apply a generous amount to clean, dry skin.",
      "Massage gently until fully absorbed.",
      "Use daily from the second trimester onwards.",
    ],
  }

  const ingredients: Record<string, string[]> = {
    "baby-care": [
      "Purified Water",
      "Glycerin",
      "Panthenol (Pro-Vitamin B5)",
      "Allantoin",
      "Tocopherol (Vitamin E)",
      "Chamomile Extract",
    ],
    "personal-care": [
      "Aqua",
      "Sodium Laureth Sulfate",
      "Cocamidopropyl Betaine",
      "Glycerin",
      "Parfum",
      "Citric Acid",
    ],
    skincare: [
      "Aqua",
      "Ceramide NP",
      "Hyaluronic Acid",
      "Niacinamide",
      "Cholesterol",
      "Phytosphingosine",
      "Tocopherol",
    ],
    vitamins: [
      "Vitamin C (Ascorbic Acid)",
      "Vitamin D3 (Cholecalciferol)",
      "Zinc Gluconate",
      "Cellulose (Capsule)",
      "Magnesium Stearate",
    ],
    "medical-devices": [
      "Medical-grade ABS plastic",
      "Latex-free cuff material",
      "Lithium-ion battery",
      "LCD display",
    ],
    "eye-care": [
      "Polyethylene Glycol 400",
      "Propylene Glycol",
      "Hydroxypropyl Guar",
      "Sodium Borate",
      "Sorbitol",
    ],
    "hair-care": [
      "Water",
      "Sodium Laureth Sulfate",
      "Keratin Amino Acids",
      "Argan Oil",
      "Panthenol",
      "Parfum",
    ],
    "sexual-wellness": [
      "Natural rubber latex",
      "Silicone lubricant",
    ],
    "mom-maternity": [
      "Purified Water",
      "Sweet Almond Oil",
      "Shea Butter",
      "Vitamin E",
      "Rosehip Oil",
    ],
  }

  return {
    description: description[category] ?? description.skincare,
    usage: usage[category] ?? usage.skincare,
    ingredients: ingredients[category] ?? ingredients.skincare,
  }
}

export default function ProductInfoTabs({ product }: ProductInfoTabsProps) {
  const [tab, setTab] = useState<TabKey>("description")
  const content = getContent(product)

  const tabs: Array<{ key: TabKey; label: string; Icon: typeof BookOpen }> = [
    { key: "description", label: "Description", Icon: BookOpen },
    { key: "usage", label: "How to use", Icon: ListChecks },
    { key: "ingredients", label: "Ingredients", Icon: FlaskConical },
  ]

  return (
    <div className="mt-6 bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div
        role="tablist"
        aria-label="Product information"
        className="flex border-b border-gray-100"
      >
        {tabs.map(({ key, label, Icon }) => {
          const active = tab === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(key)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors",
                active
                  ? "text-[#1a3a6e] border-[#3ab3e8] bg-[#3ab3e8]/5"
                  : "text-[#4A5A6D] border-transparent hover:text-[#1a3a6e]"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          )
        })}
      </div>

      <div className="p-5 text-sm text-[#4A5A6D] leading-relaxed">
        {tab === "description" && (
          <p>{content.description}</p>
        )}

        {tab === "usage" && (
          <ol className="space-y-3 list-none">
            {content.usage.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-[#3ab3e8]/10 text-[#1a3a6e] text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        )}

        {tab === "ingredients" && (
          <div>
            <p className="text-xs font-semibold text-[#0F1C2E] mb-3 uppercase tracking-wider">
              Active & key ingredients
            </p>
            <ul className="flex flex-wrap gap-2">
              {content.ingredients.map((ing) => (
                <li
                  key={ing}
                  className="px-3 py-1.5 rounded-full bg-[#EAF2F8] text-[#1a3a6e] text-xs font-medium"
                >
                  {ing}
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-gray-400 mt-4">
              Full ingredient list and allergen information available on the
              original packaging. Consult a pharmacist if you have known
              sensitivities.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
