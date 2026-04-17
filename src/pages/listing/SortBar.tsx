import { ChevronDown, LayoutGrid, List } from "lucide-react"
import { cn } from "@/lib/utils"

export type SortKey =
  | "featured"
  | "best-selling"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "rating"
  | "biggest-discount"

export const sortOptions: Array<{ key: SortKey; label: string }> = [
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
}

export default function SortBar({
  totalCount,
  shownCount,
  sort,
  onSortChange,
  view,
  onViewChange,
}: SortBarProps) {
  return (
    <div className="flex items-center justify-between bg-white rounded-full border border-elezaby-sand shadow-card px-5 py-2.5">
      <p className="text-sm text-elezaby-taupe">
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

      <div className="flex items-center gap-3">
        {/* Sort dropdown */}
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className="appearance-none bg-white border border-elezaby-sand rounded-full pl-4 pr-10 py-2 text-sm text-elezaby-navy font-medium cursor-pointer hover:border-elezaby-gold focus:outline-none focus:border-elezaby-gold transition-colors"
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
        <div className="flex items-center bg-elezaby-sand/60 rounded-full p-0.5 border border-elezaby-sand">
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
