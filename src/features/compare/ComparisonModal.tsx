import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { X, Check, ShoppingBag, Plus, Star } from "lucide-react"
import { useCompare } from "@/features/compare/store"
import { useCart } from "@/features/cart/store"
import { products } from "@/data/products"
import type { Product } from "@/types"
import { formatPrice, cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { getProductSpecs, specKeysFor } from "@/features/compare/specs"

const MAX_EXTRA = 2

function suggest(anchor: Product, excluded: Set<string>): Product[] {
  return products
    .filter(
      (p) =>
        p.category === anchor.category &&
        p.id !== anchor.id &&
        !excluded.has(p.id)
    )
    .sort((a, b) => {
      // in-stock first, then by rating
      if (a.inStock !== b.inStock) return a.inStock ? -1 : 1
      return b.rating - a.rating
    })
    .slice(0, 6)
}

export default function ComparisonModal() {
  const isOpen = useCompare((s) => s.isOpen)
  const anchor = useCompare((s) => s.anchor)
  const items = useCompare((s) => s.items)
  const toggle = useCompare((s) => s.toggle)
  const remove = useCompare((s) => s.remove)
  const close = useCompare((s) => s.close)
  const addItem = useCart((s) => s.addItem)
  const [addedId, setAddedId] = useState<string | null>(null)

  // ESC to close
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [isOpen, close])

  // Prevent body scroll while open
  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  const columns = useMemo<Product[]>(
    () => (anchor ? [anchor, ...items] : []),
    [anchor, items]
  )
  const specKeys = useMemo(() => specKeysFor(columns), [columns])
  const suggestions = useMemo(() => {
    if (!anchor) return []
    const used = new Set(columns.map((p) => p.id))
    return suggest(anchor, used)
  }, [anchor, columns])

  if (!isOpen || !anchor) return null

  const handleAdd = (p: Product) => {
    addItem(p, 1)
    setAddedId(p.id)
    window.setTimeout(() => setAddedId((curr) => (curr === p.id ? null : curr)), 1500)
  }

  return createPortal(
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-8 max-md:p-2">
      {/* Backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 bg-elezaby-navy/60 backdrop-blur-sm"
        onClick={close}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-title"
        className="relative bg-white rounded-3xl border border-elezaby-sand shadow-premium w-full max-w-6xl max-md:max-w-[calc(100vw-1rem)] max-h-[calc(100vh-3rem)] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <header className="flex items-center justify-between gap-4 px-6 py-4 max-md:px-4 border-b border-elezaby-sand">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-elezaby-cyan">
              Product comparison
            </p>
            <h2
              id="compare-title"
              className="font-heading text-xl lg:text-2xl font-semibold text-elezaby-navy tracking-tight"
            >
              Compare similar items
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close comparison"
            className="w-9 h-9 max-md:w-10 max-md:h-10 max-md:shrink-0 rounded-full border border-elezaby-sand text-elezaby-taupe hover:text-elezaby-navy hover:border-elezaby-navy flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px]">
            {/* Left: columns + spec table */}
            <div className="p-6 max-md:p-3 lg:border-r lg:border-elezaby-sand min-w-0">
              {/* Columns */}
              <div
                className={cn(
                  "grid gap-4 max-md:gap-2.5 mb-6",
                  columns.length === 1 && "grid-cols-1 max-w-xs",
                  columns.length === 2 && "grid-cols-2",
                  columns.length === 3 &&
                    "grid-cols-3 max-md:grid-cols-[repeat(3,minmax(10rem,1fr))] max-md:overflow-x-auto"
                )}
              >
                {columns.map((p, i) => {
                  const isAnchor = i === 0
                  const added = addedId === p.id
                  return (
                    <div
                      key={p.id}
                      className={cn(
                        "relative rounded-2xl border p-3 flex flex-col",
                        isAnchor
                          ? "border-elezaby-navy/20 bg-ivory"
                          : "border-elezaby-sand bg-white"
                      )}
                    >
                      {!isAnchor && (
                        <button
                          type="button"
                          onClick={() => remove(p.id)}
                          aria-label={`Remove ${p.name} from comparison`}
                          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white border border-elezaby-sand hover:border-red-400 hover:text-red-500 text-elezaby-taupe flex items-center justify-center transition-colors shadow-xs"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                      {isAnchor && (
                        <span className="absolute top-2 right-2 text-[9px] font-semibold uppercase tracking-wider bg-elezaby-navy text-white px-2 py-0.5 rounded-full">
                          This item
                        </span>
                      )}

                      <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className={cn(
                            "w-full h-full object-cover",
                            !p.inStock && "grayscale opacity-70"
                          )}
                        />
                      </div>

                      <p className="text-[10px] font-semibold uppercase tracking-wider text-elezaby-cyan truncate">
                        {p.brand}
                      </p>
                      <p className="text-sm font-semibold text-elezaby-charcoal leading-snug line-clamp-2 min-h-[2.5rem]">
                        {p.name}
                      </p>

                      <div className="flex items-center gap-1 text-[11px] text-elezaby-taupe mt-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-elezaby-charcoal">
                          {p.rating.toFixed(1)}
                        </span>
                        <span>({p.reviewCount})</span>
                      </div>

                      <div className="mt-auto pt-3 flex items-baseline gap-2">
                        <span className="text-lg font-bold text-elezaby-navy">
                          {formatPrice(p.price)}
                        </span>
                        {p.originalPrice && (
                          <span className="text-xs text-elezaby-taupe/70 line-through">
                            {p.originalPrice}
                          </span>
                        )}
                      </div>

                      {p.inStock ? (
                        <Button
                          size="sm"
                          onClick={() => handleAdd(p)}
                          className="mt-3 w-full max-md:h-10"
                        >
                          {added ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" /> Add to cart
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled
                          className="mt-3 w-full max-md:h-10 opacity-70"
                        >
                          Out of stock
                        </Button>
                      )}
                    </div>
                  )
                })}

              </div>

              {/* Spec table */}
              <div className="rounded-2xl border border-elezaby-sand overflow-hidden">
                <div className="bg-ivory px-4 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-elezaby-taupe">
                    Specifications
                  </p>
                </div>
                <div className="max-md:overflow-x-auto">
                  <div
                    className={cn(
                      "divide-y divide-elezaby-sand",
                      columns.length === 3 && "max-md:min-w-[30rem]"
                    )}
                  >
                  {/* Price row first */}
                  <SpecRow
                    label="Price"
                    values={columns.map((p) => (
                      <span className="font-bold text-elezaby-navy">
                        {formatPrice(p.price)}
                      </span>
                    ))}
                    columnCount={columns.length}
                  />
                  <SpecRow
                    label="Availability"
                    values={columns.map((p) =>
                      p.inStock ? (
                        <span className="text-green-700 font-medium">In stock</span>
                      ) : (
                        <span className="text-red-600 font-medium">Out of stock</span>
                      )
                    )}
                    columnCount={columns.length}
                  />
                  {specKeys.map((key) => (
                    <SpecRow
                      key={key}
                      label={key}
                      values={columns.map((p) => {
                        const val = getProductSpecs(p)[key]
                        return val ? (
                          <span className="text-elezaby-charcoal">{val}</span>
                        ) : (
                          <span className="text-elezaby-taupe/60">—</span>
                        )
                      })}
                      columnCount={columns.length}
                    />
                  ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: picker */}
            <aside className="p-6 max-md:p-4 bg-ivory/60">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-elezaby-cyan">
                Add to compare
              </p>
              <h3 className="font-heading text-base font-semibold text-elezaby-navy mt-1">
                Similar items ({items.length}/{MAX_EXTRA} selected)
              </h3>
              <p className="text-xs text-elezaby-taupe mt-1 mb-4">
                Pick up to {MAX_EXTRA} items to compare side-by-side.
              </p>

              {suggestions.length === 0 && items.length >= MAX_EXTRA && (
                <p className="text-xs text-elezaby-taupe">
                  Remove a pick to see more options.
                </p>
              )}

              <ul className="space-y-2">
                {suggestions.map((p) => {
                  const disabled = items.length >= MAX_EXTRA
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => toggle(p)}
                        disabled={disabled}
                        className={cn(
                          "w-full flex items-center gap-3 p-2 rounded-xl border text-left transition-colors",
                          disabled
                            ? "border-elezaby-sand/60 bg-white opacity-50 cursor-not-allowed"
                            : "border-elezaby-sand bg-white hover:border-elezaby-navy hover:shadow-card"
                        )}
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                          <img
                            src={p.image}
                            alt=""
                            className={cn(
                              "w-full h-full object-cover",
                              !p.inStock && "grayscale opacity-70"
                            )}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-elezaby-cyan truncate">
                            {p.brand}
                          </p>
                          <p className="text-xs font-semibold text-elezaby-charcoal line-clamp-1">
                            {p.name}
                          </p>
                          <p className="text-xs font-bold text-elezaby-navy mt-0.5">
                            {formatPrice(p.price)}
                            {!p.inStock && (
                              <span className="ms-1.5 text-[10px] text-elezaby-taupe font-medium">
                                · out of stock
                              </span>
                            )}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "w-7 h-7 rounded-full flex items-center justify-center shrink-0",
                            "border border-elezaby-sand text-elezaby-taupe"
                          )}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

function SpecRow({
  label,
  values,
  columnCount,
}: {
  label: string
  values: React.ReactNode[]
  columnCount: number
}) {
  return (
    <div
      className={cn(
        "grid px-4 py-3 text-xs",
        columnCount === 1 && "grid-cols-[140px_1fr] max-md:grid-cols-[100px_1fr]",
        columnCount === 2 && "grid-cols-[140px_1fr_1fr] max-md:grid-cols-[100px_1fr_1fr]",
        columnCount === 3 &&
          "grid-cols-[140px_1fr_1fr_1fr] max-md:grid-cols-[100px_1fr_1fr_1fr]"
      )}
    >
      <span className="font-semibold text-elezaby-taupe uppercase tracking-wider text-[10px]">
        {label}
      </span>
      {values.map((v, i) => (
        <span key={i} className="text-elezaby-charcoal">
          {v}
        </span>
      ))}
    </div>
  )
}
