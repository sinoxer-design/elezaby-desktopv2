import { useState } from "react"
import { ChevronDown, SlidersHorizontal, Star, X, Check } from "lucide-react"
import { brands, categories } from "@/data/categories"
import { cn, formatPrice } from "@/lib/utils"
import type { Category } from "@/types"

export interface ListingFilters {
  categories: Category[]
  brands: string[]
  priceMin: number
  priceMax: number
  minRating: number
  inStockOnly: boolean
  onSaleOnly: boolean
}

export const defaultFilters: ListingFilters = {
  categories: [],
  brands: [],
  priceMin: 0,
  priceMax: 2500,
  minRating: 0,
  inStockOnly: false,
  onSaleOnly: false,
}

interface FilterSidebarProps {
  filters: ListingFilters
  onChange: (next: ListingFilters) => void
  onReset: () => void
  activeCount: number
}

export default function FilterSidebar({
  filters,
  onChange,
  onReset,
  activeCount,
}: FilterSidebarProps) {
  const toggleCategory = (slug: Category) => {
    const has = filters.categories.includes(slug)
    onChange({
      ...filters,
      categories: has
        ? filters.categories.filter((c) => c !== slug)
        : [...filters.categories, slug],
    })
  }

  const toggleBrand = (name: string) => {
    const has = filters.brands.includes(name)
    onChange({
      ...filters,
      brands: has
        ? filters.brands.filter((b) => b !== name)
        : [...filters.brands, name],
    })
  }

  return (
    <aside className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-6 lg:sticky lg:top-[calc(72px+48px+16px)]">
      <div className="flex items-center justify-between pb-5 border-b border-elezaby-sand">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-4 h-4 text-elezaby-gold" />
          <h2 className="font-heading text-lg font-semibold text-elezaby-navy">
            Refine
          </h2>
          {activeCount > 0 && (
            <span className="bg-elezaby-navy text-ivory text-[10px] font-bold px-2 py-0.5 rounded-full">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-xs text-elezaby-taupe hover:text-elezaby-gold transition-colors"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      <div className="text-sm divide-y divide-elezaby-sand">
        {/* Category */}
        <FilterGroup title="Category" defaultOpen>
          <div className="space-y-2.5">
            {categories.map((c) => (
              <PremiumCheckbox
                key={c.slug}
                checked={filters.categories.includes(c.slug)}
                onChange={() => toggleCategory(c.slug)}
                label={c.name}
              />
            ))}
          </div>
        </FilterGroup>

        {/* Brand */}
        <FilterGroup title="Brand" defaultOpen>
          <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
            {brands.map((b) => (
              <PremiumCheckbox
                key={b.slug}
                checked={filters.brands.includes(b.name)}
                onChange={() => toggleBrand(b.name)}
                label={b.name}
              />
            ))}
          </div>
        </FilterGroup>

        {/* Price */}
        <FilterGroup title="Price range" defaultOpen>
          <div className="px-1">
            <div className="flex justify-between text-xs mb-3 font-medium">
              <span className="text-elezaby-taupe">
                {formatPrice(filters.priceMin)}
              </span>
              <span className="text-elezaby-navy">
                {formatPrice(filters.priceMax)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={2500}
              step={50}
              value={filters.priceMax}
              onChange={(e) =>
                onChange({ ...filters, priceMax: Number(e.target.value) })
              }
              className="elezaby-slider w-full"
            />
          </div>
        </FilterGroup>

        {/* Rating */}
        <FilterGroup title="Customer rating">
          <div className="space-y-1.5">
            {[4, 3, 2].map((rating) => {
              const active = filters.minRating === rating
              return (
                <button
                  key={rating}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...filters,
                      minRating: active ? 0 : rating,
                    })
                  }
                  className={cn(
                    "flex items-center gap-2 px-2.5 py-2 rounded-full w-full text-left transition-colors",
                    active
                      ? "bg-elezaby-sand text-elezaby-navy"
                      : "text-elezaby-taupe hover:bg-ivory hover:text-elezaby-navy"
                  )}
                >
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-3.5 h-3.5",
                          i < rating
                            ? "fill-elezaby-gold text-elezaby-gold"
                            : "text-elezaby-sand fill-elezaby-sand"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-xs">& up</span>
                </button>
              )
            })}
          </div>
        </FilterGroup>

        {/* Availability */}
        <FilterGroup title="Availability">
          <div className="space-y-2.5">
            <PremiumCheckbox
              checked={filters.inStockOnly}
              onChange={() =>
                onChange({ ...filters, inStockOnly: !filters.inStockOnly })
              }
              label="In stock only"
            />
            <PremiumCheckbox
              checked={filters.onSaleOnly}
              onChange={() =>
                onChange({ ...filters, onSaleOnly: !filters.onSaleOnly })
              }
              label="On sale"
            />
          </div>
        </FilterGroup>
      </div>

      <style>{`
        .elezaby-slider {
          appearance: none;
          height: 2px;
          background: #F2EADC;
          border-radius: 9999px;
          outline: none;
        }
        .elezaby-slider::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          background: #C9A661;
          border: 2px solid #FAF6EF;
          border-radius: 9999px;
          box-shadow: 0 0 0 1px #C9A661;
          cursor: pointer;
          transition: transform .15s ease;
        }
        .elezaby-slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        .elezaby-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          background: #C9A661;
          border: 2px solid #FAF6EF;
          border-radius: 9999px;
          box-shadow: 0 0 0 1px #C9A661;
          cursor: pointer;
        }
      `}</style>
    </aside>
  )
}

function PremiumCheckbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: () => void
  label: string
}) {
  return (
    <label className="group flex items-center gap-3 cursor-pointer text-elezaby-taupe hover:text-elezaby-navy transition-colors">
      <span
        className={cn(
          "relative w-4 h-4 rounded-[5px] border transition-colors flex items-center justify-center shrink-0",
          checked
            ? "bg-elezaby-navy border-elezaby-navy"
            : "bg-white border-elezaby-sand group-hover:border-elezaby-gold"
        )}
      >
        {checked && <Check className="w-3 h-3 text-ivory stroke-[3]" />}
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </span>
      <span className="text-sm">{label}</span>
    </label>
  )
}

function FilterGroup({
  title,
  children,
  defaultOpen = false,
}: {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="py-5 first:pt-5 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="eyebrow text-elezaby-gold">{title}</span>
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 text-elezaby-taupe transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  )
}
