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
  const [tab, setTab] = useState<"categories" | "symptoms">("categories")

  const items =
    tab === "categories"
      ? categories.map((c) => ({ slug: c.slug, name: c.name, icon: c.icon, to: `/categories/${c.slug}` }))
      : symptoms.map((s) => ({ slug: s.slug, name: s.name, icon: s.icon, to: `/search?q=${s.name}` }))

  return (
    <section>
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="section-title text-2xl">Shop by need</h2>
          <p className="text-sm text-[#4A5A6D] mt-1">
            Browse by category or find relief for a specific symptom.
          </p>
        </div>
        <div className="flex items-center bg-gray-100 rounded-full p-1">
          <button
            type="button"
            onClick={() => setTab("categories")}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
              tab === "categories"
                ? "bg-white text-[#1a3a6e] shadow-sm"
                : "text-[#4A5A6D] hover:text-[#1a3a6e]"
            )}
          >
            Categories
          </button>
          <button
            type="button"
            onClick={() => setTab("symptoms")}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
              tab === "symptoms"
                ? "bg-white text-[#1a3a6e] shadow-sm"
                : "text-[#4A5A6D] hover:text-[#1a3a6e]"
            )}
          >
            Symptoms
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {items.slice(0, 8).map((item) => {
          const Icon = iconMap[item.icon] ?? Sparkles
          return (
            <Link
              key={item.slug}
              to={item.to}
              className="group bg-white rounded-2xl p-5 border border-gray-100 hover-lift hover:border-[#3ab3e8]/40 hover:shadow-card-hover text-center"
            >
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-[#3ab3e8]/10 group-hover:bg-[#1a3a6e] flex items-center justify-center transition-colors">
                <Icon className="w-6 h-6 text-[#1a3a6e] group-hover:text-white transition-colors" />
              </div>
              <p className="text-xs font-semibold text-[#0F1C2E] leading-tight">
                {item.name}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
