import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { brands } from "@/data/categories"

export default function BrandsSection() {
  return (
    <section>
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="section-title text-2xl">Shop by Brand</h2>
          <p className="text-sm text-[#4A5A6D] mt-1">
            Trusted pharmacy brands from around the world.
          </p>
        </div>
        <Link
          to="/brands"
          className="flex items-center gap-1 text-sm font-semibold text-[#3ab3e8] hover:text-[#1a3a6e]"
        >
          See all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {brands.map((b) => (
          <Link
            key={b.slug}
            to={`/brands/${b.slug}`}
            className="group bg-white rounded-xl border border-gray-100 h-20 flex items-center justify-center text-center px-3 hover-lift hover:border-[#3ab3e8]/40 hover:shadow-card-hover"
          >
            <span className="font-heading font-semibold text-[#1a3a6e] text-base group-hover:text-[#3ab3e8] transition-colors">
              {b.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
