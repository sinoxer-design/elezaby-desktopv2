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
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const quickLinks = [
  { to: "/categories", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/deals", label: "Deals" },
  { to: "/brands", label: "Brands" },
  { to: "/blog", label: "Blog" },
]

const supportLinks = [
  { to: "/support", label: "Support" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/faq", label: "FAQ" },
]

export default function Footer() {
  return (
    <footer className="shell-footer bg-[#1a3a6e] text-white pt-16 pb-8">
      <div className="main-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img
              src="/logo-dark.png"
              alt="Elezaby Pharmacy"
              className="h-12 w-auto object-contain mb-6"
            />
            <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-xs">
              Your trusted health partner since 1975 — delivering authentic
              medicines and wellness essentials across Egypt.
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:support@elezaby.com"
                  className="flex items-center gap-2 text-white/80 hover:text-[#3ab3e8] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  support@elezaby.com
                </a>
              </li>
              <li>
                <a
                  href="tel:16000"
                  className="flex items-center gap-2 text-white/80 hover:text-[#3ab3e8] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  16000
                </a>
              </li>
              <li>
                <span className="flex items-center gap-2 text-white/80">
                  <MapPin className="w-4 h-4" />
                  Cairo, Egypt
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold mb-5 text-base">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/70 hover:text-[#3ab3e8] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-heading font-semibold mb-5 text-base">
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/70 hover:text-[#3ab3e8] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading font-semibold mb-2 text-base">
              Stay Updated
            </h3>
            <p className="text-sm text-white/70 mb-5">
              Get health tips and exclusive offers delivered to your inbox.
            </p>
            <form className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:border-[#3ab3e8] focus-visible:ring-[#3ab3e8]/30"
              />
              <Button variant="cyan" size="icon" aria-label="Subscribe">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/60">
            © 2026 Elezaby Pharmacy. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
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
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#3ab3e8] flex items-center justify-center transition-colors"
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-white/70">
            <span className="px-2 py-1 rounded bg-white/10 font-medium">VISA</span>
            <span className="px-2 py-1 rounded bg-white/10 font-medium">MC</span>
            <span className="px-2 py-1 rounded bg-white/10 font-medium">MEZA</span>
            <span className="px-2 py-1 rounded bg-white/10 font-medium">FWRY</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
