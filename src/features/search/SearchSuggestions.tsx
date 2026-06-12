import { useEffect, useMemo } from "react"
import { Search, TrendingUp, Tag as TagIcon, Package } from "lucide-react"
import { filterProducts } from "@/data/products"
import { brands, categories } from "@/data/categories"
import { formatPrice, cn } from "@/lib/utils"

const TRENDING = [
  "CeraVe moisturizer",
  "Omega-3",
  "Diapers size 3",
  "Panadol",
  "Retinol",
]

interface SearchSuggestionsProps {
  query: string
  onPick: (to: string) => void
  onClose: () => void
}

export default function SearchSuggestions({
  query,
  onPick,
  onClose,
}: SearchSuggestionsProps) {
  const trimmed = query.trim()

  const results = useMemo(() => {
    if (!trimmed) return null
    const q = trimmed.toLowerCase()
    const products = filterProducts({ search: trimmed }).slice(0, 5)
    const matchedCategories = categories
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 3)
    const matchedBrands = brands
      .filter((b) => b.name.toLowerCase().includes(q))
      .slice(0, 3)
    return { products, matchedCategories, matchedBrands }
  }, [trimmed])

  // Close on Esc
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [onClose])

  return (
    <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden z-50 max-h-[calc(100vh-140px)] max-md:max-h-[60vh] overflow-y-auto">
      {/* Empty query — trending */}
      {!trimmed && (
        <div className="p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
            <TrendingUp className="w-3 h-3" />
            Trending searches
          </p>
          <ul className="space-y-1">
            {TRENDING.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() =>
                    onPick(`/search?q=${encodeURIComponent(q)}`)
                  }
                  className="flex items-center gap-3 px-3 py-2 rounded-lg w-full text-left hover:bg-gray-50"
                >
                  <Search className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-sm text-[#1a3a6e]">{q}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* With query — live results */}
      {trimmed && results && (
        <>
          {results.matchedCategories.length === 0 &&
          results.matchedBrands.length === 0 &&
          results.products.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-[#4A5A6D] text-sm">
                No matches for "{trimmed}".
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Try a different keyword or browse categories.
              </p>
            </div>
          ) : (
            <>
              {results.matchedCategories.length > 0 && (
                <Section title="Categories" Icon={TagIcon}>
                  {results.matchedCategories.map((c) => (
                    <SuggestionButton
                      key={c.slug}
                      to={`/categories/${c.slug}`}
                      onPick={onPick}
                    >
                      <Highlighted text={c.name} query={trimmed} />
                    </SuggestionButton>
                  ))}
                </Section>
              )}

              {results.matchedBrands.length > 0 && (
                <Section title="Brands" Icon={TagIcon}>
                  {results.matchedBrands.map((b) => (
                    <SuggestionButton
                      key={b.slug}
                      to={`/brands/${b.slug}`}
                      onPick={onPick}
                    >
                      <Highlighted text={b.name} query={trimmed} />
                    </SuggestionButton>
                  ))}
                </Section>
              )}

              {results.products.length > 0 && (
                <Section title="Products" Icon={Package}>
                  {results.products.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onPick(`/product/${p.slug}`)}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg w-full text-left hover:bg-gray-50"
                    >
                      <img
                        src={p.image}
                        alt=""
                        className="w-10 h-10 rounded-lg object-cover bg-gray-50"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-[#3ab3e8] font-semibold">
                          {p.brand}
                        </p>
                        <p className="text-sm text-[#0F1C2E] line-clamp-1">
                          <Highlighted text={p.name} query={trimmed} />
                        </p>
                      </div>
                      <p className="text-sm font-bold text-[#1a3a6e]">
                        {formatPrice(p.price)}
                      </p>
                    </button>
                  ))}
                </Section>
              )}

              <div className="border-t border-gray-100 p-3">
                <button
                  type="button"
                  onClick={() =>
                    onPick(`/search?q=${encodeURIComponent(trimmed)}`)
                  }
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold text-[#1a3a6e] hover:bg-[#3ab3e8]/10"
                >
                  <Search className="w-3.5 h-3.5" />
                  See all results for "{trimmed}"
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

function Section({
  title,
  Icon,
  children,
}: {
  title: string
  Icon: typeof TagIcon
  children: React.ReactNode
}) {
  return (
    <div className="p-3 border-b border-gray-100 last:border-0">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-2 px-3 flex items-center gap-1.5">
        <Icon className="w-3 h-3" />
        {title}
      </p>
      <ul className="space-y-0.5">{children}</ul>
    </div>
  )
}

function SuggestionButton({
  to,
  onPick,
  children,
}: {
  to: string
  onPick: (to: string) => void
  children: React.ReactNode
}) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onPick(to)}
        className="flex items-center gap-3 px-3 py-2 rounded-lg w-full text-left hover:bg-gray-50 text-sm text-[#1a3a6e]"
      >
        <Search className="w-3.5 h-3.5 text-gray-400" />
        {children}
      </button>
    </li>
  )
}

function Highlighted({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  if (!q) return <>{text}</>
  const regex = new RegExp(`(${escapeRegex(q)})`, "ig")
  const parts = text.split(regex)
  return (
    <>
      {parts.map((p, i) => (
        <span
          key={i}
          className={cn(
            p.toLowerCase() === q.toLowerCase() && "font-bold text-[#3ab3e8]"
          )}
        >
          {p}
        </span>
      ))}
    </>
  )
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

// Also exported for reuse in SearchResultsPage
export { Highlighted }
