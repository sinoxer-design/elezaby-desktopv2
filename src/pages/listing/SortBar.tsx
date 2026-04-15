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
    <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 px-4 py-3 mb-5">
      <p className="text-sm text-[#4A5A6D]">
        Showing <span className="font-semibold text-[#0F1C2E]">{shownCount}</span> of{" "}
        <span className="font-semibold text-[#0F1C2E]">{totalCount}</span> products
      </p>

      <div className="flex items-center gap-3">
        {/* Sort dropdown */}
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className="appearance-none bg-gray-50 border border-gray-200 rounded-lg pl-3 pr-8 py-1.5 text-sm text-[#1a3a6e] font-medium cursor-pointer hover:border-[#3ab3e8] focus:outline-none focus:border-[#3ab3e8] focus:ring-2 focus:ring-[#3ab3e8]/20"
          >
            {sortOptions.map((o) => (
              <option key={o.key} value={o.key}>
                Sort: {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4A5A6D] pointer-events-none" />
        </div>

        {/* View toggle */}
        <div className="flex items-center bg-gray-50 rounded-lg p-0.5">
          <button
            type="button"
            onClick={() => onViewChange("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(
              "w-8 h-7 flex items-center justify-center rounded-md transition-colors",
              view === "grid"
                ? "bg-white text-[#1a3a6e] shadow-sm"
                : "text-[#4A5A6D] hover:text-[#1a3a6e]"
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
              "w-8 h-7 flex items-center justify-center rounded-md transition-colors",
              view === "list"
                ? "bg-white text-[#1a3a6e] shadow-sm"
                : "text-[#4A5A6D] hover:text-[#1a3a6e]"
            )}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
