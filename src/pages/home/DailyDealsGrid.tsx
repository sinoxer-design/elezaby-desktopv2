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
      <div className="flex items-end justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="section-title text-2xl">Daily Deals</h2>
            <div className="flex items-center gap-1.5 bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5" />
              Ends in {formatTime(remaining)}
            </div>
          </div>
          <p className="text-sm text-[#4A5A6D]">
            Limited-time discounts refreshed every 24 hours.
          </p>
        </div>
        <Link
          to="/deals"
          className="flex items-center gap-1 text-sm font-semibold text-[#3ab3e8] hover:text-[#1a3a6e]"
        >
          See all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <ProductGrid products={dailyDeals.slice(0, 8)} columns={4} />
    </section>
  )
}
