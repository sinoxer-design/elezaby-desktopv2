import { useMemo } from "react"
import { useParams, useLocation, Link } from "react-router-dom"
import { ChevronRight, SlidersHorizontal } from "lucide-react"
import { filterProducts, products } from "@/data/products"
import { categories, brands } from "@/data/categories"
import ProductGrid from "@/features/product-card/ProductGrid"
import type { Category } from "@/types"

export default function ListingPage() {
  const params = useParams<{ slug?: string }>()
  const location = useLocation()

  const { title, list } = useMemo(() => {
    if (location.pathname.startsWith("/deals")) {
      return {
        title: "Deals",
        list: products.filter((p) => (p.discount ?? 0) >= 20),
      }
    }
    if (location.pathname.startsWith("/brands") && params.slug) {
      const b = brands.find((b) => b.slug === params.slug)
      return {
        title: b ? b.name : "Brands",
        list: filterProducts({ brand: b?.name }),
      }
    }
    if (location.pathname.startsWith("/brands")) {
      return { title: "All brands", list: products }
    }
    if (params.slug) {
      const c = categories.find((c) => c.slug === params.slug)
      return {
        title: c ? c.name : "Categories",
        list: filterProducts({ category: params.slug as Category }),
      }
    }
    return { title: "All products", list: products }
  }, [location.pathname, params.slug])

  return (
    <div className="main-container py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#4A5A6D] mb-4">
        <Link to="/" className="hover:text-[#1a3a6e]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#1a3a6e] font-medium">{title}</span>
      </nav>

      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-[#0F1C2E]">
            {title}
          </h1>
          <p className="text-sm text-[#4A5A6D] mt-1">
            {list.length} products
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Filter sidebar */}
        <aside className="col-span-12 lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 lg:sticky lg:top-[calc(32px+72px+48px+16px)]">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="w-4 h-4 text-[#1a3a6e]" />
              <h2 className="font-heading font-semibold text-[#0F1C2E]">Filters</h2>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <p className="font-semibold text-[#0F1C2E] mb-2">Category</p>
                <ul className="space-y-1.5">
                  {categories.slice(0, 6).map((c) => (
                    <li key={c.slug}>
                      <Link
                        to={`/categories/${c.slug}`}
                        className="text-[#4A5A6D] hover:text-[#1a3a6e] block"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-[#0F1C2E] mb-2">Brand</p>
                <ul className="space-y-1.5">
                  {brands.slice(0, 8).map((b) => (
                    <li key={b.slug}>
                      <Link
                        to={`/brands/${b.slug}`}
                        className="text-[#4A5A6D] hover:text-[#1a3a6e] block"
                      >
                        {b.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-[#0F1C2E] mb-2">Availability</p>
                <label className="flex items-center gap-2 text-[#4A5A6D]">
                  <input type="checkbox" className="accent-[#3ab3e8]" />
                  In stock only
                </label>
              </div>

              <p className="text-xs text-gray-400 pt-4 border-t">
                Full filter UX ships in Phase 4.
              </p>
            </div>
          </div>
        </aside>

        {/* Results grid */}
        <div className="col-span-12 lg:col-span-9">
          {list.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
              <p className="text-[#4A5A6D]">No products match this filter.</p>
            </div>
          ) : (
            <ProductGrid products={list} columns={4} />
          )}
        </div>
      </div>
    </div>
  )
}
