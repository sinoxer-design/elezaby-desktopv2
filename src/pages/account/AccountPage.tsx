import { Link, useParams } from "react-router-dom"
import { User, Package, MapPin, Heart, Settings, FileText, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useWishlist } from "@/features/wishlist/store"
import ProductGrid from "@/features/product-card/ProductGrid"
import { cn } from "@/lib/utils"

const tabs = [
  { slug: "", label: "Profile", Icon: User },
  { slug: "orders", label: "My Orders", Icon: Package },
  { slug: "addresses", label: "Addresses", Icon: MapPin },
  { slug: "wishlist", label: "Wishlist", Icon: Heart },
  { slug: "prescriptions", label: "Prescriptions", Icon: FileText },
  { slug: "family", label: "Family", Icon: Users },
  { slug: "settings", label: "Settings", Icon: Settings },
]

export default function AccountPage() {
  const { tab } = useParams<{ tab?: string }>()
  const current = tab ?? ""
  const wishlist = useWishlist((s) => s.items)

  return (
    <div className="main-container py-8">
      <div className="grid grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="col-span-12 lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden lg:sticky lg:top-[calc(32px+72px+48px+16px)]">
            <div className="bg-gradient-to-br from-[#1a3a6e] to-[#2a4a7e] p-6 text-white">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mb-3">
                <User className="w-7 h-7" />
              </div>
              <p className="font-semibold">John Doe</p>
              <p className="text-xs text-white/70">john@example.com</p>
            </div>
            <nav className="p-3 space-y-1">
              {tabs.map(({ slug, label, Icon }) => (
                <Link
                  key={label}
                  to={`/account${slug ? `/${slug}` : ""}`}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    current === slug
                      ? "bg-[#3ab3e8]/10 text-[#1a3a6e]"
                      : "text-[#4A5A6D] hover:bg-gray-50 hover:text-[#1a3a6e]"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main */}
        <div className="col-span-12 lg:col-span-9">
          {current === "wishlist" ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-heading text-2xl font-bold text-[#0F1C2E] mb-6">
                Wishlist
              </h2>
              {wishlist.length === 0 ? (
                <div className="py-10 text-center">
                  <Heart className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-[#4A5A6D] mb-4">
                    Your wishlist is empty.
                  </p>
                  <Button asChild>
                    <Link to="/">Discover products</Link>
                  </Button>
                </div>
              ) : (
                <ProductGrid products={wishlist} columns={3} />
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-8">
              <h2 className="font-heading text-2xl font-bold text-[#0F1C2E] mb-2">
                {tabs.find((t) => t.slug === current)?.label ?? "Profile"}
              </h2>
              <p className="text-[#4A5A6D]">
                This section ships in full in Phase 8 of the build plan.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
