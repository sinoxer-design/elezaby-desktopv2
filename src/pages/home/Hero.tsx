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
    <section className="relative overflow-hidden h-full max-lg:min-h-[520px] bg-elezaby-sand">
      <img
        src="/hero_baby_mom.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover object-right"
        loading="eager"
        decoding="async"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(246,248,250,0.97) 0%, rgba(246,248,250,0.85) 35%, rgba(246,248,250,0.3) 60%, rgba(246,248,250,0) 100%)",
        }}
      />
      <div aria-hidden className="absolute inset-0 bg-ivory/60 md:hidden" />

      <div className="relative h-full flex flex-col justify-center px-12 max-md:px-5 lg:px-16 py-10 max-md:py-8 max-w-[640px]">
        <span className="eyebrow text-elezaby-cyan mb-4">Since 1975</span>

        <h1 className="font-heading text-5xl max-md:text-3xl lg:text-6xl font-bold text-elezaby-charcoal leading-[1.05] tracking-tight mb-5">
          Your health
          <br />
          <span className="gradient-text">partner</span>
        </h1>

        <p className="text-base lg:text-lg text-elezaby-taupe mb-8 max-w-[52ch] leading-relaxed">
          Five decades of trusted pharmacy care across Cairo. Free delivery over
          300 EGP, 24-hour express on request.
        </p>

        <div className="flex items-center max-md:flex-col max-md:items-stretch gap-4 mb-10 max-md:mb-6">
          <Button
            size="lg"
            asChild
            className="bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory rounded-full px-7 py-3 font-medium shadow-card hover:shadow-card-hover"
          >
            <Link to="/categories">
              Shop Now <ArrowRight className="w-4 h-4 ms-1" />
            </Link>
          </Button>
          <Link
            to="/deals"
            className="gold-underline text-elezaby-navy text-sm font-medium uppercase tracking-[0.2em] py-2 max-md:py-2.5 max-md:text-center"
          >
            View Today's Deals
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {pills.map(({ label, Icon, to }) => (
            <Link
              key={label}
              to={to}
              className="group inline-flex items-center gap-2 bg-white border border-elezaby-sand text-elezaby-navy text-sm font-medium px-4 py-2 max-md:py-2.5 rounded-full hover:border-elezaby-gold hover:bg-gold-50 transition-all"
            >
              <Icon className="w-3.5 h-3.5 text-elezaby-gold group-hover:text-elezaby-gold transition-colors" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
