import { useState } from "react"
import type { Product } from "@/types"
import { Plus, Check } from "lucide-react"
import { useCart } from "@/features/cart/store"
import { formatPrice, cn } from "@/lib/utils"

interface Props {
  products: Product[]
}

export default function CheckoutUpsell({ products }: Props) {
  const addItem = useCart((s) => s.addItem)
  const [justAdded, setJustAdded] = useState<Record<string, boolean>>({})

  const handleAdd = (p: Product) => {
    addItem(p, 1)
    setJustAdded((prev) => ({ ...prev, [p.id]: true }))
    window.setTimeout(() => {
      setJustAdded((prev) => {
        const next = { ...prev }
        delete next[p.id]
        return next
      })
    }, 1400)
  }

  if (products.length === 0) return null

  return (
    <section className="bg-white rounded-2xl border border-elezaby-sand shadow-card p-5">
      <div className="mb-4">
        <span className="eyebrow text-elezaby-cyan block mb-1">Last chance</span>
        <h3 className="font-heading text-lg font-semibold text-elezaby-charcoal tracking-tight">
          Don't forget these
        </h3>
        <p className="text-xs text-elezaby-taupe mt-1">
          Popular add-ons our customers usually grab before checkout.
        </p>
      </div>

      <ul className="divide-y divide-elezaby-sand">
        {products.map((p) => {
          const added = justAdded[p.id]
          return (
            <li
              key={p.id}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <img
                src={p.image}
                alt=""
                className="w-14 h-14 rounded-xl bg-gray-50 object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold text-elezaby-cyan uppercase tracking-wider truncate">
                  {p.brand}
                </p>
                <p className="text-sm font-semibold text-elezaby-charcoal line-clamp-1">
                  {p.name}
                </p>
                <p className="text-sm font-bold text-elezaby-navy mt-0.5">
                  {formatPrice(p.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleAdd(p)}
                aria-label={`Add ${p.name} to cart`}
                className={cn(
                  "w-8 h-8 max-md:w-10 max-md:h-10 rounded-full flex items-center justify-center shrink-0 transition-colors shadow-card",
                  added
                    ? "bg-green-500 text-white"
                    : "bg-elezaby-navy text-white hover:bg-elezaby-navy-hover"
                )}
              >
                {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
