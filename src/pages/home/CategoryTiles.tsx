import { useState } from "react"
import { Link } from "react-router-dom"
import {
  Baby,
  User,
  Sparkles,
  Pill,
  Stethoscope,
  Eye,
  Scissors,
  Heart,
  Brain,
  Thermometer,
  Activity,
  Flower2,
  Flame,
  AlertCircle,
  Dumbbell,
  BatteryWarning,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { categories, symptoms } from "@/data/categories"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  Baby,
  User,
  Sparkles,
  Pill,
  Stethoscope,
  Eye,
  Scissors,
  Heart,
  Brain,
  Thermometer,
  Activity,
  Flower2,
  Flame,
  AlertCircle,
  Dumbbell,
  BatteryWarning,
}

export default function CategoryTiles() {
  const [tab, setTab] = useState<"categories" | "symptoms">("symptoms")

  const items =
    tab === "categories"
      ? categories.map((c) => ({
          slug: c.slug,
          name: c.name,
          icon: c.icon,
          to: `/categories/${c.slug}`,
          image: `/categories/${c.slug}.jpg`,
        }))
      : symptoms.map((s) => ({
          slug: s.slug,
          name: s.name,
          icon: s.icon,
          to: `/search?q=${s.name}`,
          image: `/symptoms/${s.slug}.jpg`,
        }))

  return (
    <section>
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="eyebrow text-elezaby-gold mb-2 block">Curated Aisles</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-elezaby-navy tracking-tight">
            Shop by need
          </h2>
          <p className="text-sm text-elezaby-taupe mt-2 max-w-md">
            Browse by category or find relief for a specific symptom.
          </p>
        </div>
        <div className="flex items-center bg-white border border-elezaby-sand rounded-full p-1 shadow-card">
          <button
            type="button"
            onClick={() => setTab("categories")}
            className={cn(
              "px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-all",
              tab === "categories"
                ? "bg-elezaby-navy text-ivory shadow-card"
                : "text-elezaby-taupe hover:text-elezaby-navy"
            )}
          >
            Categories
          </button>
          <button
            type="button"
            onClick={() => setTab("symptoms")}
            className={cn(
              "px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-all",
              tab === "symptoms"
                ? "bg-elezaby-navy text-ivory shadow-card"
                : "text-elezaby-taupe hover:text-elezaby-navy"
            )}
          >
            Symptoms
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {items.slice(0, 8).map((item) => {
          return (
            <Link
              key={item.slug}
              to={item.to}
              className="group bg-white rounded-2xl overflow-hidden border border-elezaby-sand hover:border-elezaby-cyan shadow-card hover:shadow-card-hover hover-lift text-center transition-all"
            >
              <div className="aspect-square bg-elezaby-sand overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="font-semibold text-elezaby-navy text-xs px-2 py-3 leading-tight">
                {item.name}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
