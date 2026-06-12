import type { ListingFilters } from "@/pages/listing/FilterSidebar"

export const defaultFilters: ListingFilters = {
  categories: [],
  brands: [],
  priceMin: 0,
  priceMax: 2500,
  minRating: 0,
  inStockOnly: false,
  onSaleOnly: false,
}
