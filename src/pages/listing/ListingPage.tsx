import { useEffect, useMemo, useState } from "react"
import { useParams, useLocation, Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { products } from "@/data/products"
import { categories, brands } from "@/data/categories"
import ProductGrid from "@/features/product-card/ProductGrid"
import FilterSidebar, { defaultFilters, type ListingFilters } from "@/pages/listing/FilterSidebar"
import SortBar, { type SortKey } from "@/pages/listing/SortBar"
import { Button } from "@/components/ui/button"
import type { Category, Product } from "@/types"

const PAGE_SIZE = 12

function applyFilters(list: Product[], filters: ListingFilters): Product[] {
  return list.filter((p) => {
    if (filters.categories.length && !filters.categories.includes(p.category))
      return false
    if (filters.brands.length && !filters.brands.includes(p.brand)) return false
    if (p.price < filters.priceMin || p.price > filters.priceMax) return false
    if (filters.minRating > 0 && p.rating < filters.minRating) return false
    if (filters.inStockOnly && !p.inStock) return false
    if (filters.onSaleOnly && !(p.discount && p.discount > 0)) return false
    return true
  })
}

function applySort(list: Product[], sort: SortKey): Product[] {
  const sorted = [...list]
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price)
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price)
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating)
    case "biggest-discount":
      return sorted.sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0))
    case "best-selling":
      return sorted.sort((a, b) => b.reviewCount - a.reviewCount)
    case "newest":
      return sorted.sort((a, b) => Number(b.id) - Number(a.id))
    default:
      return sorted
  }
}

function countActive(filters: ListingFilters): number {
  let n = 0
  n += filters.categories.length
  n += filters.brands.length
  if (filters.priceMax < 2500) n += 1
  if (filters.minRating > 0) n += 1
  if (filters.inStockOnly) n += 1
  if (filters.onSaleOnly) n += 1
  return n
}

export default function ListingPage() {
  const params = useParams<{ slug?: string }>()
  const location = useLocation()

  // Derive page title, initial filters, initial product set
  const { title, base, initialFilters } = useMemo(() => {
    if (location.pathname.startsWith("/deals")) {
      return {
        title: "Deals & Savings",
        base: products.filter((p) => (p.discount ?? 0) >= 15),
        initialFilters: { ...defaultFilters, onSaleOnly: true },
      }
    }
    if (location.pathname.startsWith("/brands") && params.slug) {
      const brand = brands.find((b) => b.slug === params.slug)
      return {
        title: brand ? brand.name : "Brands",
        base: products.filter(
          (p) => p.brand.toLowerCase() === (brand?.name ?? "").toLowerCase()
        ),
        initialFilters: {
          ...defaultFilters,
          brands: brand ? [brand.name] : [],
        },
      }
    }
    if (location.pathname.startsWith("/brands")) {
      return { title: "All Brands", base: products, initialFilters: defaultFilters }
    }
    if (params.slug) {
      const cat = categories.find((c) => c.slug === params.slug)
      return {
        title: cat ? cat.name : "Categories",
        base: products.filter((p) => p.category === (params.slug as Category)),
        initialFilters: {
          ...defaultFilters,
          categories: cat ? [cat.slug] : [],
        },
      }
    }
    return {
      title: "All Products",
      base: products,
      initialFilters: defaultFilters,
    }
  }, [location.pathname, params.slug])

  const [filters, setFilters] = useState<ListingFilters>(initialFilters)
  const [sort, setSort] = useState<SortKey>("featured")
  const [view, setView] = useState<"grid" | "list">("grid")
  const [page, setPage] = useState(1)

  // Reset page + filters when the route changes
  useEffect(() => {
    setFilters(initialFilters)
    setPage(1)
  }, [initialFilters])

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1)
  }, [filters, sort])

  const filtered = useMemo(
    () => applySort(applyFilters(base, filters), sort),
    [base, filters, sort]
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const clampedPage = Math.min(page, totalPages)
  const pageItems = filtered.slice(
    (clampedPage - 1) * PAGE_SIZE,
    clampedPage * PAGE_SIZE
  )

  return (
    <div className="main-container py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#4A5A6D] mb-4">
        <Link to="/" className="hover:text-[#1a3a6e]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#1a3a6e] font-medium">{title}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-[#0F1C2E]">
          {title}
        </h1>
        <p className="text-sm text-[#4A5A6D] mt-1">
          {base.length} products in total
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Filters */}
        <div className="col-span-12 lg:col-span-3">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(initialFilters)}
            activeCount={countActive(filters)}
          />
        </div>

        {/* Results */}
        <div className="col-span-12 lg:col-span-9">
          <SortBar
            totalCount={filtered.length}
            shownCount={pageItems.length}
            sort={sort}
            onSortChange={setSort}
            view={view}
            onViewChange={setView}
          />

          {pageItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
              <p className="text-[#4A5A6D] mb-4">
                No products match the current filters.
              </p>
              <Button variant="outline" onClick={() => setFilters(initialFilters)}>
                Reset filters
              </Button>
            </div>
          ) : (
            <ProductGrid
              products={pageItems}
              columns={view === "grid" ? 3 : 2}
              compact={view === "list"}
            />
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(Math.max(1, clampedPage - 1))}
                disabled={clampedPage === 1}
              >
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const n = i + 1
                  const active = n === clampedPage
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      className={
                        active
                          ? "w-9 h-9 rounded-lg bg-[#1a3a6e] text-white font-semibold text-sm"
                          : "w-9 h-9 rounded-lg text-[#4A5A6D] font-medium text-sm hover:bg-gray-100"
                      }
                    >
                      {n}
                    </button>
                  )
                })}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(Math.min(totalPages, clampedPage + 1))}
                disabled={clampedPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
