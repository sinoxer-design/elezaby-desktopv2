import { ArrowRight, Baby, User, Sparkles, Pill } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

const pills = [
  { label: "Baby Care", Icon: Baby, to: "/categories/baby-care" },
  { label: "Personal Care", Icon: User, to: "/categories/personal-care" },
  { label: "Skincare", Icon: Sparkles, to: "/categories/skincare" },
  { label: "Vitamins", Icon: Pill, to: "/categories/vitamins" },
]

export default function Hero() {
  return (
    <section className="relative rounded-3xl overflow-hidden h-full bg-[#EAF2F8] border border-gray-100">
      <img
        src="/hero_baby_mom.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover object-right"
        loading="eager"
        decoding="async"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(246,248,250,0.97) 0%, rgba(246,248,250,0.85) 35%, rgba(246,248,250,0.3) 60%, rgba(246,248,250,0) 100%)",
        }}
      />

      <div className="relative h-full flex flex-col justify-center px-12 py-10 max-w-[560px]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3ab3e8] mb-3">
          Since 1975
        </p>
        <h1 className="font-heading text-5xl font-bold text-[#0F1C2E] leading-tight mb-4">
          Your health
          <br />
          <span className="gradient-text">partner</span>
        </h1>
        <p className="text-base text-[#4A5A6D] mb-8 max-w-md">
          Free delivery over 300 EGP. 24-hour express available across Cairo.
        </p>

        <div className="flex items-center gap-3 mb-8">
          <Button size="lg" asChild>
            <Link to="/categories">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/deals">View Deals</Link>
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {pills.map(({ label, Icon, to }) => (
            <Link
              key={label}
              to={to}
              className="inline-flex items-center gap-1.5 bg-white border border-gray-200 text-[#1a3a6e] text-sm font-medium px-4 py-2 rounded-full hover:border-[#3ab3e8] hover:bg-[#3ab3e8]/5 transition-all"
            >
              <Icon className="w-3.5 h-3.5 text-[#3ab3e8]" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
