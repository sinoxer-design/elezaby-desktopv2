import { SlidersHorizontal, Star, X } from "lucide-react"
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
    <aside className="bg-white rounded-2xl border border-gray-100 p-5 lg:sticky lg:top-[calc(72px+48px+16px)]">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#1a3a6e]" />
          <h2 className="font-heading font-semibold text-[#0F1C2E]">Filters</h2>
          {activeCount > 0 && (
            <span className="bg-[#3ab3e8] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-xs text-[#4A5A6D] hover:text-[#1a3a6e]"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      <div className="space-y-6 text-sm">
        {/* Category */}
        <FilterGroup title="Category">
          <div className="space-y-2">
            {categories.map((c) => (
              <label
                key={c.slug}
                className="flex items-center gap-2 cursor-pointer text-[#4A5A6D] hover:text-[#1a3a6e]"
              >
                <input
                  type="checkbox"
                  checked={filters.categories.includes(c.slug)}
                  onChange={() => toggleCategory(c.slug)}
                  className="accent-[#3ab3e8] w-3.5 h-3.5"
                />
                <span>{c.name}</span>
              </label>
            ))}
          </div>
        </FilterGroup>

        {/* Brand */}
        <FilterGroup title="Brand">
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((b) => (
              <label
                key={b.slug}
                className="flex items-center gap-2 cursor-pointer text-[#4A5A6D] hover:text-[#1a3a6e]"
              >
                <input
                  type="checkbox"
                  checked={filters.brands.includes(b.name)}
                  onChange={() => toggleBrand(b.name)}
                  className="accent-[#3ab3e8] w-3.5 h-3.5"
                />
                <span>{b.name}</span>
              </label>
            ))}
          </div>
        </FilterGroup>

        {/* Price */}
        <FilterGroup title="Price range">
          <div className="px-1">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-[#4A5A6D]">
                {formatPrice(filters.priceMin)}
              </span>
              <span className="text-[#1a3a6e] font-semibold">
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
              className="w-full accent-[#3ab3e8]"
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
                    "flex items-center gap-2 px-2 py-1.5 rounded-lg w-full text-left transition-colors",
                    active
                      ? "bg-[#3ab3e8]/10 text-[#1a3a6e]"
                      : "text-[#4A5A6D] hover:bg-gray-50 hover:text-[#1a3a6e]"
                  )}
                >
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-3.5 h-3.5",
                          i < rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-200"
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
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer text-[#4A5A6D] hover:text-[#1a3a6e]">
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(e) =>
                  onChange({ ...filters, inStockOnly: e.target.checked })
                }
                className="accent-[#3ab3e8] w-3.5 h-3.5"
              />
              In stock only
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-[#4A5A6D] hover:text-[#1a3a6e]">
              <input
                type="checkbox"
                checked={filters.onSaleOnly}
                onChange={(e) =>
                  onChange({ ...filters, onSaleOnly: e.target.checked })
                }
                className="accent-[#3ab3e8] w-3.5 h-3.5"
              />
              On sale
            </label>
          </div>
        </FilterGroup>
      </div>
    </aside>
  )
}

function FilterGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="font-semibold text-[#0F1C2E] mb-2.5 text-xs uppercase tracking-wider">
        {title}
      </p>
      {children}
    </div>
  )
}
