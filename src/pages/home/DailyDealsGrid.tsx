import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Clock, ArrowRight } from "lucide-react"
import ProductGrid from "@/features/product-card/ProductGrid"
import { dailyDeals } from "@/data/products"

function formatTime(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
}

export default function DailyDealsGrid() {
  // Mock countdown — ends at next midnight local
  const [remaining, setRemaining] = useState(() => {
    const end = new Date()
    end.setHours(23, 59, 59, 999)
    return end.getTime() - Date.now()
  })
  useEffect(() => {
    const id = window.setInterval(() => {
      const end = new Date()
      end.setHours(23, 59, 59, 999)
      setRemaining(end.getTime() - Date.now())
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section>
      <div className="flex items-end max-md:flex-col max-md:items-start max-md:gap-3 justify-between mb-8 max-md:mb-6">
        <div>
          <span className="eyebrow text-elezaby-gold mb-2 block">Today Only</span>
          <div className="flex items-center max-md:flex-wrap gap-3">
            <h2 className="font-heading text-3xl max-md:text-2xl lg:text-4xl font-semibold text-elezaby-navy tracking-tight">
              Daily <span className="font-serif italic font-medium text-elezaby-gold">Deals</span>
            </h2>
            <div className="flex items-center gap-1.5 bg-elezaby-navy text-ivory text-xs font-semibold px-3 py-1.5 rounded-full">
              <Clock className="w-3.5 h-3.5 text-gold-200" />
              {formatTime(remaining)}
            </div>
          </div>
          <p className="text-sm text-elezaby-taupe mt-2">
            Limited-time discounts refreshed every 24 hours.
          </p>
        </div>
        <Link
          to="/deals"
          className="gold-underline flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-elezaby-navy"
        >
          See all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <ProductGrid products={dailyDeals.slice(0, 8)} columns={4} />
    </section>
  )
}
