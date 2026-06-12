import { Link } from "react-router-dom"
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Send,
  ShieldCheck,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const shopLinks = [
  { to: "/categories", label: "All Categories" },
  { to: "/deals", label: "Daily Deals" },
  { to: "/brands", label: "Featured Brands" },
  { to: "/categories/wellness", label: "Wellness & Vitamins" },
  { to: "/categories/beauty", label: "Beauty & Skincare" },
]

const careLinks = [
  { to: "/support", label: "Help & Support" },
  { to: "/faq", label: "FAQ" },
  { to: "/account/orders", label: "Track an Order" },
  { to: "/support/returns", label: "Returns & Refunds" },
  { to: "/support/shipping", label: "Shipping Info" },
]

const aboutLinks = [
  { to: "/about", label: "Our Story" },
  { to: "/about/pharmacists", label: "Our Pharmacists" },
  { to: "/blog", label: "Health Blog" },
  { to: "/careers", label: "Careers" },
  { to: "/press", label: "Press" },
]

const legalLinks = [
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/accessibility", label: "Accessibility" },
]

export default function Footer() {
  return (
    <footer className="shell-footer relative bg-elezaby-navy text-ivory pt-20 max-md:pt-12 pb-8 overflow-hidden">
      <div className="absolute inset-0 pattern-arabesque opacity-10 pointer-events-none" />

      <div className="main-container relative">
        {/* Top grid */}
        <div className="grid grid-cols-1 max-md:grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-12 max-md:gap-8 mb-16 max-md:mb-10">
          {/* Brand */}
          <div className="lg:col-span-4 max-md:col-span-2">
            <img
              src="/logo-dark.png"
              alt="Elezaby Pharmacy"
              className="h-12 w-auto object-contain mb-6"
            />
            <span className="eyebrow text-elezaby-gold">Since 1975</span>
            <p className="mt-3 font-serif italic text-lg text-ivory/90 leading-snug max-w-xs">
              Your trusted health partner — delivering authentic medicines and
              wellness essentials across Egypt.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:support@elezaby.com"
                  className="group flex items-center gap-2.5 text-ivory/80 hover:text-elezaby-gold transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 group-hover:border-elezaby-gold flex items-center justify-center transition-colors">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  support@elezaby.com
                </a>
              </li>
              <li>
                <a
                  href="tel:16000"
                  className="group flex items-center gap-2.5 text-ivory/80 hover:text-elezaby-gold transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 group-hover:border-elezaby-gold flex items-center justify-center transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  16000
                </a>
              </li>
              <li>
                <span className="group flex items-center gap-2.5 text-ivory/80">
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  Cairo, Egypt
                </span>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-semibold mb-5 text-base text-ivory">
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-ivory/70 hover:text-elezaby-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-semibold mb-5 text-base text-ivory">
              Customer Care
            </h3>
            <ul className="space-y-3">
              {careLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-ivory/70 hover:text-elezaby-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-semibold mb-5 text-base text-ivory">
              About
            </h3>
            <ul className="space-y-3">
              {aboutLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-ivory/70 hover:text-elezaby-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2 max-md:col-span-2">
            <h3 className="font-heading font-semibold mb-2 text-base text-ivory">
              Stay Updated
            </h3>
            <p className="text-sm text-ivory/70 mb-5">
              Health tips and exclusive offers, delivered.
            </p>
            <form className="flex max-md:flex-col gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-elezaby-sand/10 border-white/15 text-ivory placeholder:text-ivory/50 focus-visible:border-elezaby-gold focus-visible:ring-elezaby-gold/30 rounded-full"
              />
              <Button
                variant="gold"
                size="icon"
                aria-label="Subscribe"
                className="shrink-0 max-md:w-full"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>

            {/* Social */}
            <div className="mt-7">
              <span className="eyebrow text-elezaby-gold">Follow</span>
              <div className="mt-3 flex items-center gap-2">
                {[
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Youtube, label: "Youtube" },
                ].map(({ Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-elezaby-gold hover:bg-elezaby-gold hover:text-elezaby-navy text-ivory flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tagline strip */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif italic text-2xl text-elezaby-gold leading-none">
            شريكك لحياة أفضل
          </p>
          <div className="flex items-center gap-2 text-xs text-ivory/70">
            <ShieldCheck className="w-4 h-4 text-elezaby-gold" />
            <span>Licensed Pharmacy — Egypt MOH #2024-EZB</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-ivory/60">
            © 2026 Elezaby Pharmacy. All rights reserved.
          </p>

          <div className="flex items-center max-md:flex-wrap max-md:justify-center gap-4 text-xs">
            {legalLinks.map((l, i) => (
              <span key={l.label} className="flex items-center gap-4">
                <Link
                  to={l.to}
                  className="text-ivory/70 hover:text-elezaby-gold transition-colors"
                >
                  {l.label}
                </Link>
                {i < legalLinks.length - 1 && (
                  <span className="text-ivory/20">·</span>
                )}
              </span>
            ))}
          </div>

          <div className="flex items-center max-md:flex-wrap max-md:justify-center gap-4">
            {/* Language switcher (decorative) */}
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-elezaby-gold">EN</span>
              <span className="text-ivory/30">|</span>
              <span className="text-ivory/60 hover:text-elezaby-gold cursor-pointer transition-colors">
                AR
              </span>
            </div>

            {/* Payment badges */}
            <div className="flex items-center gap-2 text-[10px] font-semibold tracking-wider">
              <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-ivory/80">
                VISA
              </span>
              <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-ivory/80">
                MC
              </span>
              <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-ivory/80">
                MEZA
              </span>
              <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-ivory/80">
                FWRY
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
