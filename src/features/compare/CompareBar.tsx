import { Link } from "react-router-dom"
import { X, GitCompareArrows, ArrowRight } from "lucide-react"
import { useCompare } from "@/features/compare/store"

export default function CompareBar() {
  const items = useCompare((s) => s.items)
  const remove = useCompare((s) => s.remove)
  const clear = useCompare((s) => s.clear)

  if (items.length === 0) return null

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,960px)] max-md:w-[calc(100vw-1rem)]">
      <div className="bg-white rounded-2xl border border-elezaby-sand shadow-premium px-5 py-3.5 max-md:px-3 max-md:py-2.5 flex items-center gap-4 max-md:gap-2.5">
        <div className="flex items-center gap-2 max-md:gap-1.5 text-elezaby-navy shrink-0">
          <span className="w-8 h-8 rounded-full bg-gold-100 border border-gold-200 flex items-center justify-center">
            <GitCompareArrows className="w-4 h-4 text-elezaby-gold" />
          </span>
          <span className="font-heading text-sm font-semibold tracking-tight">
            Compare <span className="text-elezaby-gold">({items.length})</span>
          </span>
        </div>

        <ul className="flex-1 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {items.map((p) => {
            const initial = (p.brand?.[0] ?? p.name?.[0] ?? "E").toUpperCase()
            return (
              <li
                key={p.id}
                className="flex items-center gap-2 bg-ivory border border-elezaby-sand rounded-full pl-1 pr-2.5 py-1 shrink-0"
              >
                <span className="w-7 h-7 max-md:w-6 max-md:h-6 rounded-full bg-elezaby-sand flex items-center justify-center font-heading text-[11px] font-semibold text-elezaby-navy">
                  {initial}
                </span>
                <span className="text-xs font-medium text-elezaby-charcoal max-w-[140px] max-md:max-w-[88px] truncate">
                  {p.name}
                </span>
                <button
                  type="button"
                  onClick={() => remove(p.id)}
                  aria-label={`Remove ${p.name} from compare`}
                  className="w-5 h-5 max-md:w-6 max-md:h-6 rounded-full hover:bg-elezaby-sand-hover flex items-center justify-center text-elezaby-taupe transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={clear}
            className="text-xs font-medium text-elezaby-taupe hover:text-elezaby-navy transition-colors max-md:h-10 max-md:px-2"
          >
            Clear
          </button>
          <Link
            to="/compare"
            className="inline-flex items-center gap-1.5 bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory text-xs font-semibold px-4 py-2.5 max-md:h-10 rounded-full transition-colors shadow-card hover:shadow-card-hover"
          >
            Compare
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  )
}
