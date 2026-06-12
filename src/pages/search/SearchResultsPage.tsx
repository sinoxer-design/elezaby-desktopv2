import { useMemo } from "react"
import { useSearchParams, Link } from "react-router-dom"
import { Search as SearchIcon } from "lucide-react"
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
    <div className="bg-ivory min-h-screen">
      <div className="main-container py-10 lg:py-14 max-md:py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-elezaby-taupe mb-6">
          <Link
            to="/"
            className="hover:text-elezaby-navy transition-colors uppercase tracking-[0.18em]"
          >
            Home
          </Link>
          <span className="text-elezaby-gold">·</span>
          <span className="text-elezaby-navy uppercase tracking-[0.18em] font-semibold">
            Search
          </span>
        </nav>

        <header className="mb-10 max-md:mb-6 max-w-3xl">
          <span className="eyebrow text-elezaby-gold mb-3 block">
            You searched for
          </span>
          <h1 className="font-heading text-4xl lg:text-5xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
            Results for{" "}
            <span className="font-serif italic text-elezaby-gold">"{q}"</span>
          </h1>
          <p className="font-serif italic text-lg text-elezaby-taupe mt-3">
            {results.length} product{results.length === 1 ? "" : "s"} found in
            our catalogue.
          </p>
        </header>

        {results.length === 0 ? (
          <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-16 max-md:p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-elezaby-sand flex items-center justify-center mx-auto mb-5">
              <SearchIcon className="w-7 h-7 text-elezaby-navy" />
            </div>
            <span className="ornament-divider mb-4">Nothing found</span>
            <h2 className="font-heading text-2xl font-semibold text-elezaby-navy mb-2">
              No products matched "{q}"
            </h2>
            <p className="font-serif italic text-elezaby-taupe mb-7 max-w-md mx-auto">
              Try a different keyword, check for typos, or explore one of our
              curated edits below.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-7">
              {categories.slice(0, 6).map((c) => (
                <Link
                  key={c.slug}
                  to={`/categories/${c.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-elezaby-sand text-sm font-medium text-elezaby-navy hover:bg-elezaby-sand-hover border border-transparent hover:border-elezaby-gold transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
            <Button asChild size="lg">
              <Link to="/">Back to home</Link>
            </Button>
          </div>
        ) : (
          <ProductGrid products={results} columns={4} />
        )}
      </div>
    </div>
  )
}
