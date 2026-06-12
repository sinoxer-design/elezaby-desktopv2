import { useState } from "react"
import { MapPin, Phone, Clock, Store, ChevronDown } from "lucide-react"
import { stores, getAvailability } from "@/data/stores"
import { cn } from "@/lib/utils"

interface Props {
  productId: string
}

export default function StoreAvailability({ productId }: Props) {
  const [open, setOpen] = useState(false)
  const sorted = [...stores].sort((a, b) => a.distanceKm - b.distanceKm)

  const availableCount = sorted.filter(
    (s) => getAvailability(productId, s.id).status !== "out"
  ).length

  return (
    <section className="bg-white rounded-2xl border border-elezaby-sand overflow-hidden shadow-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-ivory transition-colors"
      >
        <div className="w-10 h-10 rounded-full bg-gold-100 border border-gold-200 flex items-center justify-center shrink-0">
          <Store className="w-4 h-4 text-elezaby-navy" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-heading text-base font-semibold text-elezaby-charcoal tracking-tight">
            Store availability
          </h2>
          <p className="text-xs text-elezaby-taupe">
            Available at <span className="font-semibold text-elezaby-navy">{availableCount}</span> of {sorted.length} branches
          </p>
        </div>
        <ChevronDown
          className={cn(
            "w-5 h-5 text-elezaby-gold transition-transform shrink-0",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <ul className="p-4 pt-0 space-y-2">
          {sorted.map((store) => {
            const { status, count } = getAvailability(productId, store.id)
            const statusLabel =
              status === "in"
                ? `${count} in stock`
                : status === "low"
                ? `Only ${count} left`
                : "Out of stock"
            const statusClass =
              status === "in"
                ? "bg-gold-100 text-elezaby-navy border-gold-200"
                : status === "low"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-elezaby-sand text-elezaby-taupe border-elezaby-sand"

            return (
              <li
                key={store.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl border border-elezaby-sand bg-ivory/40 hover:border-gold-200 hover:bg-white transition-colors max-md:flex-col max-md:items-start max-md:gap-2",
                  status === "out" && "opacity-70"
                )}
              >
                <div className="flex-1 min-w-0 max-md:w-full">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-elezaby-charcoal truncate">
                      {store.name}
                    </p>
                    <span className="text-[11px] text-elezaby-taupe shrink-0">
                      {store.distanceKm.toFixed(1)} km
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-elezaby-taupe">
                    <span className="flex items-center gap-1 min-w-0">
                      <MapPin className="w-3 h-3 shrink-0 text-elezaby-gold" />
                      <span className="truncate">{store.address}</span>
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-3 text-[11px] text-elezaby-taupe max-md:flex-wrap">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-elezaby-gold" />
                      {store.hours}
                    </span>
                    <a
                      href={`tel:${store.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-1 hover:text-elezaby-navy transition-colors"
                    >
                      <Phone className="w-3 h-3 text-elezaby-gold" />
                      {store.phone}
                    </a>
                  </div>
                </div>
                <span
                  className={cn(
                    "text-[11px] font-semibold px-2.5 py-1 rounded-full border shrink-0",
                    statusClass
                  )}
                >
                  {statusLabel}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
