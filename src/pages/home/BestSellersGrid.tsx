import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import ProductGrid from "@/features/product-card/ProductGrid"
import { bestSellers } from "@/data/products"

export default function BestSellersGrid() {
  return (
    <section>
      <div className="flex items-end max-md:flex-col max-md:items-start max-md:gap-3 justify-between mb-8 max-md:mb-6">
        <div>
          <span className="ornament-divider mb-3">Trusted by Thousands</span>
          <h2 className="font-heading text-3xl max-md:text-2xl lg:text-4xl font-semibold text-elezaby-navy tracking-tight">
            Best <span className="font-serif italic font-medium text-elezaby-gold">Sellers</span>
          </h2>
          <p className="text-sm text-elezaby-taupe mt-2">
            Top-rated picks chosen by our pharmacists this week.
          </p>
        </div>
        <Link
          to="/deals"
          className="gold-underline flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elezaby-navy"
        >
          See all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <ProductGrid products={bestSellers.slice(0, 8)} columns={4} />
    </section>
  )
}
