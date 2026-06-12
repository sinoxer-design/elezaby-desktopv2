import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { skincareBrands } from "@/data/categories"

export default function BrandsSection() {
  return (
    <section>
      <div className="flex items-end max-md:flex-col max-md:items-start max-md:gap-3 justify-between mb-8 max-md:mb-6">
        <div>
          <span className="eyebrow text-elezaby-cyan mb-2 block">Maison de Confiance</span>
          <h2 className="font-heading text-2xl lg:text-3xl font-semibold text-elezaby-navy tracking-tight">
            Skincare houses we trust
          </h2>
          <p className="text-sm text-elezaby-taupe mt-2">
            Dermatologist-backed brands sourced from French pharmacies and beyond.
          </p>
        </div>
        <Link
          to="/brands"
          className="gold-underline flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elezaby-navy"
        >
          See all brands <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {skincareBrands.map((b) => (
          <Link
            key={b.slug}
            to={`/brands/${b.slug}`}
            className="group relative bg-white rounded-2xl overflow-hidden border border-elezaby-sand hover:border-elezaby-cyan shadow-card hover:shadow-card-hover hover-lift transition-all"
          >
            <div className="aspect-[4/3] bg-elezaby-sand overflow-hidden">
              <img
                src={`/brands/${b.slug}.jpg`}
                alt={b.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
