import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import ProductGrid from "@/features/product-card/ProductGrid"
import { bestSellers } from "@/data/products"

export default function BestSellersGrid() {
  return (
    <section>
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="section-title text-2xl">Best Sellers</h2>
          <p className="text-sm text-[#4A5A6D] mt-1">
            Trusted by thousands — top-rated picks this week.
          </p>
        </div>
        <Link
          to="/deals"
          className="flex items-center gap-1 text-sm font-semibold text-[#3ab3e8] hover:text-[#1a3a6e]"
        >
          See all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <ProductGrid products={bestSellers.slice(0, 8)} columns={4} />
    </section>
  )
}
