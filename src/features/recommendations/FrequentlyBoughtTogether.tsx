import { useState } from "react"
import { Plus, Check, ShoppingBag } from "lucide-react"
import type { Product } from "@/types"
import { Button } from "@/components/ui/button"
import { useCart } from "@/features/cart/store"
import { formatPrice, cn } from "@/lib/utils"

interface Props {
  anchor: Product
  suggestions: Product[]
}

export default function FrequentlyBoughtTogether({ anchor, suggestions }: Props) {
  const addItem = useCart((s) => s.addItem)
  const [selected, setSelected] = useState<Set<string>>(
    new Set([anchor.id, ...suggestions.map((s) => s.id)])
  )
  const [added, setAdded] = useState(false)

  const toggle = (id: string) => {
    if (id === anchor.id) return
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const all = [anchor, ...suggestions]
  const chosen = all.filter((p) => selected.has(p.id))
  const bundleTotal = chosen.reduce((sum, p) => sum + p.price, 0)
  const bundleOriginal = chosen.reduce(
    (sum, p) => sum + (p.originalPrice ?? p.price),
    0
  )
  const bundleSavings = bundleOriginal - bundleTotal

  const handleAddBundle = () => {
    chosen.forEach((p) => addItem(p, 1))
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  if (suggestions.length === 0) return null

  return (
    <section className="mt-14">
      <span className="eyebrow text-elezaby-cyan block mb-3">Bundle & save</span>
      <h2 className="font-heading text-xl lg:text-2xl font-semibold text-elezaby-charcoal mb-6 tracking-tight">
        Frequently bought together
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-stretch">
        {/* Products row */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center gap-4 overflow-x-auto scrollbar-none">
            {all.map((p, i) => {
              const isSelected = selected.has(p.id)
              const isAnchor = p.id === anchor.id
              return (
                <div key={p.id} className="flex items-center gap-4 shrink-0">
                  <div
                    className={cn(
                      "w-36 shrink-0 transition-opacity",
                      !isSelected && "opacity-45"
                    )}
                  >
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                      <label className="absolute top-2 left-2 inline-flex items-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggle(p.id)}
                          disabled={isAnchor}
                          className="sr-only peer"
                        />
                        <span
                          className={cn(
                            "w-5 h-5 rounded-md flex items-center justify-center border transition-colors cursor-pointer",
                            isSelected
                              ? "bg-[#1a3a6e] border-[#1a3a6e] text-white"
                              : "bg-white border-gray-300 hover:border-[#1a3a6e]",
                            isAnchor && "cursor-default opacity-90"
                          )}
                        >
                          {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                        </span>
                      </label>
                    </div>
                    <p className="text-xs text-[#4A5A6D] line-clamp-2 mt-2 leading-snug">
                      {p.name}
                    </p>
                    <p className="text-sm font-bold text-[#1a3a6e] mt-1">
                      {formatPrice(p.price)}
                    </p>
                  </div>
                  {i < all.length - 1 && (
                    <Plus className="w-5 h-5 text-[#4A5A6D] shrink-0" strokeWidth={2.5} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Summary card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#4A5A6D] uppercase tracking-wider">
              {chosen.length} item{chosen.length === 1 ? "" : "s"} selected
            </p>
            <p className="text-3xl max-md:text-2xl font-bold text-[#1a3a6e] mt-2">
              {formatPrice(bundleTotal)}
            </p>
            {bundleSavings > 0 && (
              <p className="text-sm text-green-600 font-semibold mt-1">
                You save {formatPrice(bundleSavings)}
              </p>
            )}
          </div>
          <Button
            size="lg"
            onClick={handleAddBundle}
            disabled={chosen.length === 0}
            className="w-full mt-5"
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added to cart
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" /> Add all to cart
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  )
}
