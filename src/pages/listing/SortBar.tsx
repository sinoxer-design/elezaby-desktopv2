import { ChevronDown, LayoutGrid, List, SlidersHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

export type SortKey =
  | "featured"
  | "best-selling"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "rating"
  | "biggest-discount"

const sortOptions: Array<{ key: SortKey; label: string }> = [
  { key: "featured", label: "Featured" },
  { key: "best-selling", label: "Best selling" },
  { key: "price-asc", label: "Price: Low to high" },
  { key: "price-desc", label: "Price: High to low" },
  { key: "newest", label: "Newest" },
  { key: "rating", label: "Highest rated" },
  { key: "biggest-discount", label: "Biggest discount" },
]

interface SortBarProps {
  totalCount: number
  shownCount: number
  sort: SortKey
  onSortChange: (key: SortKey) => void
  view: "grid" | "list"
  onViewChange: (view: "grid" | "list") => void
  onOpenFilters?: () => void
  activeFilterCount?: number
}

export default function SortBar({
  totalCount,
  shownCount,
  sort,
  onSortChange,
  view,
  onViewChange,
  onOpenFilters,
  activeFilterCount,
}: SortBarProps) {
  return (
    <div className="flex items-center justify-between bg-white rounded-full border border-elezaby-sand shadow-card px-5 py-2.5 max-md:flex-wrap max-md:gap-y-2 max-md:rounded-3xl">
      <p className="text-sm text-elezaby-taupe max-md:w-full max-md:truncate">
        Showing{" "}
        <span className="font-heading font-semibold text-elezaby-navy">
          {shownCount}
        </span>{" "}
        of{" "}
        <span className="font-heading font-semibold text-elezaby-navy">
          {totalCount}
        </span>{" "}
        products
      </p>

      <div className="flex items-center gap-3 max-md:w-full">
        {onOpenFilters && (
          <button
            type="button"
            onClick={onOpenFilters}
            className="md:hidden inline-flex h-10 shrink-0 items-center gap-2 bg-white border border-elezaby-sand rounded-full px-4 text-sm text-elezaby-navy font-medium hover:border-elezaby-gold transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-elezaby-gold" />
            Filters
            {(activeFilterCount ?? 0) > 0 && (
              <span className="bg-elezaby-navy text-ivory text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}

        {/* Sort dropdown */}
        <div className="relative max-md:flex-1">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className="appearance-none bg-white border border-elezaby-sand rounded-full pl-4 pr-10 py-2 text-sm text-elezaby-navy font-medium cursor-pointer hover:border-elezaby-gold focus:outline-none focus:border-elezaby-gold transition-colors max-md:w-full max-md:h-10"
          >
            {sortOptions.map((o) => (
              <option key={o.key} value={o.key}>
                Sort: {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3.5 top-1/2 -translate-y-1/2 text-elezaby-gold pointer-events-none" />
        </div>

        {/* View toggle */}
        <div className="flex items-center bg-elezaby-sand/60 rounded-full p-0.5 border border-elezaby-sand max-md:hidden">
          <button
            type="button"
            onClick={() => onViewChange("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(
              "w-9 h-8 flex items-center justify-center rounded-full transition-colors",
              view === "grid"
                ? "bg-white text-elezaby-gold shadow-sm"
                : "text-elezaby-taupe hover:text-elezaby-navy"
            )}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewChange("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={cn(
              "w-9 h-8 flex items-center justify-center rounded-full transition-colors",
              view === "list"
                ? "bg-white text-elezaby-gold shadow-sm"
                : "text-elezaby-taupe hover:text-elezaby-navy"
            )}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
