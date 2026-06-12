import { useMemo, useState } from "react"
import { useParams, useLocation, Link } from "react-router-dom"
import { X } from "lucide-react"
import { products } from "@/data/products"
import { categories, brands } from "@/data/categories"
import ProductGrid from "@/features/product-card/ProductGrid"
import FilterSidebar, { type ListingFilters } from "@/pages/listing/FilterSidebar"
import { defaultFilters } from "@/pages/listing/filters"
import SortBar, { type SortKey } from "@/pages/listing/SortBar"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { cn, formatPrice } from "@/lib/utils"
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

  // Derive page title, dek, initial filters, initial product set
  const { title, dek, base, initialFilters } = useMemo(() => {
    if (location.pathname.startsWith("/deals")) {
      return {
        title: "Deals & Savings",
        eyebrow: "Limited time",
        dek: "Curated savings on the season's most loved formulations.",
        base: products.filter((p) => (p.discount ?? 0) >= 15),
        initialFilters: { ...defaultFilters, onSaleOnly: true },
        isCategoryPage: true,
      }
    }
    if (location.pathname.startsWith("/brands") && params.slug) {
      const brand = brands.find((b) => b.slug === params.slug)
      return {
        title: brand ? brand.name : "Brands",
        eyebrow: "Maison",
        dek: "A heritage selection from a brand we love.",
        base: products.filter(
          (p) => p.brand.toLowerCase() === (brand?.name ?? "").toLowerCase()
        ),
        initialFilters: {
          ...defaultFilters,
          brands: brand ? [brand.name] : [],
        },
        isCategoryPage: true,
      }
    }
    if (location.pathname.startsWith("/brands")) {
      return {
        title: "All Brands",
        eyebrow: "Our atelier",
        dek: "From storied apothecaries to modern wellness houses.",
        base: products,
        initialFilters: defaultFilters,
        isCategoryPage: false,
      }
    }
    if (params.slug) {
      const cat = categories.find((c) => c.slug === params.slug)
      return {
        title: cat ? cat.name : "Categories",
        eyebrow: "Edit",
        dek: "Hand-picked essentials for everyday rituals.",
        base: products.filter((p) => p.category === (params.slug as Category)),
        initialFilters: {
          ...defaultFilters,
          categories: cat ? [cat.slug] : [],
        },
        isCategoryPage: true,
      }
    }
    return {
      title: "All Products",
      eyebrow: "The catalogue",
      dek: "Every formulation, tincture and remedy under one roof.",
      base: products,
      initialFilters: defaultFilters,
      isCategoryPage: false,
    }
  }, [location.pathname, params.slug])

  const [filters, setFilters] = useState<ListingFilters>(initialFilters)
  const [sort, setSort] = useState<SortKey>("featured")
  const [view, setView] = useState<"grid" | "list">("grid")
  const [page, setPage] = useState(1)
  const [filtersOpen, setFiltersOpen] = useState(false)

  // Reset page + filters when the route changes
  const [prevInitialFilters, setPrevInitialFilters] = useState(initialFilters)
  if (initialFilters !== prevInitialFilters) {
    setPrevInitialFilters(initialFilters)
    setFilters(initialFilters)
    setPage(1)
  }

  // Reset to page 1 whenever filters or sort change
  const [prevFilters, setPrevFilters] = useState(filters)
  const [prevSort, setPrevSort] = useState(sort)
  if (filters !== prevFilters || sort !== prevSort) {
    setPrevFilters(filters)
    setPrevSort(sort)
    setPage(1)
  }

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

  // Build active filter chips
  const activeChips: Array<{ key: string; label: string; onClear: () => void }> = []
  filters.categories.forEach((slug) => {
    const cat = categories.find((c) => c.slug === slug)
    activeChips.push({
      key: `cat-${slug}`,
      label: cat?.name ?? slug,
      onClear: () =>
        setFilters({
          ...filters,
          categories: filters.categories.filter((c) => c !== slug),
        }),
    })
  })
  filters.brands.forEach((name) => {
    activeChips.push({
      key: `brand-${name}`,
      label: name,
      onClear: () =>
        setFilters({
          ...filters,
          brands: filters.brands.filter((b) => b !== name),
        }),
    })
  })
  if (filters.priceMax < 2500) {
    activeChips.push({
      key: "price",
      label: `Up to ${formatPrice(filters.priceMax)}`,
      onClear: () => setFilters({ ...filters, priceMax: 2500 }),
    })
  }
  if (filters.minRating > 0) {
    activeChips.push({
      key: "rating",
      label: `${filters.minRating}★ & up`,
      onClear: () => setFilters({ ...filters, minRating: 0 }),
    })
  }
  if (filters.inStockOnly) {
    activeChips.push({
      key: "instock",
      label: "In stock only",
      onClear: () => setFilters({ ...filters, inStockOnly: false }),
    })
  }
  if (filters.onSaleOnly) {
    activeChips.push({
      key: "onsale",
      label: "On sale",
      onClear: () => setFilters({ ...filters, onSaleOnly: false }),
    })
  }

  return (
    <div className="bg-ivory min-h-screen">
      <div className="main-container py-10 lg:py-14 max-md:py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-elezaby-taupe mb-6 max-md:overflow-x-auto max-md:whitespace-nowrap scrollbar-none">
          <Link
            to="/"
            className="hover:text-elezaby-navy transition-colors uppercase tracking-[0.18em]"
          >
            Home
          </Link>
          <span className="text-elezaby-gold">·</span>
          <span className="text-elezaby-navy uppercase tracking-[0.18em] font-semibold">
            {title}
          </span>
        </nav>

        {/* Editorial header */}
        <header className="mb-8 max-w-3xl">
          <h1 className="font-heading text-2xl lg:text-3xl font-semibold text-elezaby-navy tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-sm text-elezaby-taupe mt-2">
            {dek}
          </p>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Filters */}
          <div className="col-span-12 lg:col-span-3 max-md:hidden">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(initialFilters)}
              activeCount={countActive(filters)}
            />
          </div>

          {/* Results */}
          <div className="col-span-12 lg:col-span-9 space-y-6">
            <SortBar
              totalCount={filtered.length}
              shownCount={pageItems.length}
              sort={sort}
              onSortChange={setSort}
              view={view}
              onViewChange={setView}
              onOpenFilters={() => setFiltersOpen(true)}
              activeFilterCount={countActive(filters)}
            />

            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow text-elezaby-gold mr-1">
                  Active filters
                </span>
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onClear}
                    className="group inline-flex items-center gap-2 bg-elezaby-sand text-elezaby-navy text-xs font-medium pl-3 pr-2 py-1.5 rounded-full border border-transparent hover:border-elezaby-gold transition-colors"
                  >
                    {chip.label}
                    <X className="w-3 h-3 text-elezaby-taupe group-hover:text-elezaby-gold transition-colors" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setFilters(initialFilters)}
                  className="text-xs font-semibold text-elezaby-navy gold-underline ms-2"
                >
                  Clear all
                </button>
              </div>
            )}

            {pageItems.length === 0 ? (
              <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-16 max-md:p-8 text-center">
                <span className="ornament-divider mb-5">Nothing found</span>
                <h2 className="font-heading text-2xl text-elezaby-navy font-semibold mb-2">
                  No products match your edit
                </h2>
                <p className="font-serif italic text-elezaby-taupe mb-6">
                  Try adjusting the filters to discover something new.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setFilters(initialFilters)}
                >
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
              <div className="flex items-center justify-center gap-2 mt-12 pt-2 max-md:flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(Math.max(1, clampedPage - 1))}
                  disabled={clampedPage === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1.5 mx-2 max-md:flex-wrap max-md:justify-center">
                  {Array.from({ length: totalPages }).map((_, i) => {
                    const n = i + 1
                    const active = n === clampedPage
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setPage(n)}
                        className={cn(
                          "w-10 h-10 rounded-full font-medium text-sm transition-colors",
                          active
                            ? "bg-elezaby-navy text-ivory shadow-card"
                            : "text-elezaby-taupe hover:text-elezaby-navy hover:bg-elezaby-sand"
                        )}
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

        <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
          <SheetContent side="left" className="w-[320px] max-w-[85vw] p-0">
            <SheetTitle className="sr-only">Filters</SheetTitle>
            <SheetDescription className="sr-only">
              Refine the product list
            </SheetDescription>
            <div className="flex-1 overflow-y-auto p-4">
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                onReset={() => setFilters(initialFilters)}
                activeCount={countActive(filters)}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
