import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

type Tile = {
  title: string
  subtitle: string
  cta: string
  image: string
  to: string
  size: "wide" | "tall" | "square"
  tint?: string
}

const tiles: Tile[] = [
  {
    title: "Hidden Gems",
    subtitle: "The Ordinary · ClayCo · Etude",
    cta: "Up to 40% off",
    image: "/curated_hidden_gems.jpg",
    to: "/deals",
    size: "wide",
  },
  {
    title: "BOGO Deals",
    subtitle: "Nivea · Garnier · L'Oreal",
    cta: "Buy 1 Get 1 Free",
    image: "/curated_bogo.jpg",
    to: "/deals",
    size: "tall",
  },
  {
    title: "Budget Finds",
    subtitle: "Panadol · Oral-B · Dove",
    cta: "Under 100 EGP",
    image: "/curated_budget.jpg",
    to: "/deals",
    size: "square",
  },
  {
    title: "Vitamin Mega Sale",
    subtitle: "Centrum · Nature's Bounty · Vitabiotics",
    cta: "Up to 45% off",
    image: "/wellness_vitamins.jpg",
    to: "/categories/vitamins",
    size: "square",
  },
  {
    title: "Immunity Boosters",
    subtitle: "For the whole family",
    cta: "30% off",
    image: "/wellness_immunity.jpg",
    to: "/categories/vitamins",
    size: "square",
  },
  {
    title: "Diapers & Wipes",
    subtitle: "Pampers · Huggies",
    cta: "35% off",
    image: "/more_savings_diapers.jpg",
    to: "/categories/baby-care",
    size: "square",
  },
]

const sizeClass: Record<Tile["size"], string> = {
  wide: "md:col-span-2 md:row-span-1 h-[220px]",
  tall: "md:col-span-1 md:row-span-2 h-[460px] max-md:h-[220px]",
  square: "md:col-span-1 md:row-span-1 h-[220px]",
}

export default function PromoMosaic() {
  return (
    <section>
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="section-title text-2xl">Handpicked for you</h2>
          <p className="text-sm text-[#4A5A6D] mt-1">
            Editor-curated deal bundles across every category.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 md:max-lg:grid-cols-2 gap-4 auto-rows-[220px]">
        {tiles.map((t) => (
          <Link
            key={t.title}
            to={t.to}
            className={`relative rounded-2xl overflow-hidden border border-gray-100 group hover-lift ${sizeClass[t.size]}`}
          >
            <img
              src={t.image}
              alt={t.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,28,46,0) 25%, rgba(15,28,46,0.85) 100%)",
              }}
            />
            <div className="relative h-full p-5 flex flex-col justify-end">
              <span className="self-start text-[10px] font-semibold uppercase tracking-wider bg-[#3ab3e8] text-white px-2.5 py-1 rounded-full mb-2">
                {t.cta}
              </span>
              <h3 className="text-white font-heading text-lg font-semibold leading-tight">
                {t.title}
              </h3>
              <p className="text-white/80 text-xs mt-1">{t.subtitle}</p>
              <span className="inline-flex items-center gap-1 text-[#3ab3e8] text-xs font-semibold mt-2 group-hover:gap-2 transition-all">
                Shop now <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
