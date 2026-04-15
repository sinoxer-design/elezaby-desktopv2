import { useMemo } from "react"
import { useSearchParams, Link } from "react-router-dom"
import { ChevronRight, Search as SearchIcon } from "lucide-react"
import { filterProducts } from "@/data/products"
import { categories } from "@/data/categories"
import ProductGrid from "@/features/product-card/ProductGrid"
import { Button } from "@/components/ui/button"

export default function SearchResultsPage() {
  const [params] = useSearchParams()
  const q = params.get("q") ?? ""
  const results = useMemo(
    () => (q ? filterProducts({ search: q }) : []),
    [q]
  )

  return (
    <div className="main-container py-8">
      <nav className="flex items-center gap-1.5 text-xs text-[#4A5A6D] mb-4">
        <Link to="/" className="hover:text-[#1a3a6e]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#1a3a6e] font-medium">Search</span>
      </nav>

      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-[#0F1C2E]">
          Results for <span className="text-[#3ab3e8]">"{q}"</span>
        </h1>
        <p className="text-sm text-[#4A5A6D] mt-1">
          {results.length} product{results.length === 1 ? "" : "s"} found
        </p>
      </div>

      {results.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <SearchIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-2">
            No products matched "{q}"
          </h2>
          <p className="text-sm text-[#4A5A6D] mb-6 max-w-md mx-auto">
            Try a different keyword, check for typos, or browse one of our
            popular categories instead.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {categories.slice(0, 6).map((c) => (
              <Link
                key={c.slug}
                to={`/categories/${c.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-gray-200 text-sm font-medium text-[#1a3a6e] hover:border-[#3ab3e8] hover:bg-[#3ab3e8]/5"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <Button asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      ) : (
        <ProductGrid products={results} columns={4} />
      )}
    </div>
  )
}
