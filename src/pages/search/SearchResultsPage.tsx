import { useSearchParams, Link } from "react-router-dom"
import { ChevronRight, Search } from "lucide-react"
import { filterProducts } from "@/data/products"
import ProductGrid from "@/features/product-card/ProductGrid"
import { Button } from "@/components/ui/button"

export default function SearchResultsPage() {
  const [params] = useSearchParams()
  const q = params.get("q") ?? ""
  const results = q ? filterProducts({ search: q }) : []

  return (
    <div className="main-container py-8">
      <nav className="flex items-center gap-1.5 text-xs text-[#4A5A6D] mb-4">
        <Link to="/" className="hover:text-[#1a3a6e]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#1a3a6e] font-medium">Search</span>
      </nav>

      <h1 className="font-heading text-3xl font-bold text-[#0F1C2E]">
        Results for "{q}"
      </h1>
      <p className="text-sm text-[#4A5A6D] mt-1 mb-8">
        {results.length} products found
      </p>

      {results.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-[#4A5A6D] mb-4">
            No products matched your search.
          </p>
          <Button asChild>
            <Link to="/">Browse categories</Link>
          </Button>
        </div>
      ) : (
        <ProductGrid products={results} columns={4} />
      )}
    </div>
  )
}
