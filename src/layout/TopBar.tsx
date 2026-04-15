import { Link, useNavigate } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import {
  Search,
  Bell,
  Heart,
  ShoppingBag,
  User,
  MapPin,
  Store,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/features/cart/store"
import { useWishlist } from "@/features/wishlist/store"
import { useUI } from "@/features/ui/store"
import { cn } from "@/lib/utils"

export default function TopBar() {
  const navigate = useNavigate()
  const totalItems = useCart((s) => s.totalItems())
  const setCartOpen = useCart((s) => s.setIsOpen)
  const wishlistCount = useWishlist((s) => s.items.length)
  const deliveryMode = useUI((s) => s.deliveryMode)
  const setDeliveryMode = useUI((s) => s.setDeliveryMode)

  const searchInputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")

  // Keyboard shortcut: "/" focuses search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(target.tagName)
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-[0_1px_3px_rgba(15,28,46,0.04)]">
      <div className="main-container h-[72px] flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/logo-light.png"
            alt="Elezaby Pharmacy"
            className="h-11 w-auto object-contain"
          />
        </Link>

        {/* Delivery/Pickup Toggle */}
        <div className="hidden md:flex items-center bg-gray-50 rounded-full p-1 shrink-0">
          <button
            type="button"
            onClick={() => setDeliveryMode("delivery")}
            className={cn(
              "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
              deliveryMode === "delivery"
                ? "bg-[#1a3a6e] text-white shadow-sm"
                : "text-[#4A5A6D] hover:text-[#1a3a6e]"
            )}
          >
            <MapPin className="w-3.5 h-3.5" />
            Delivery
          </button>
          <button
            type="button"
            onClick={() => setDeliveryMode("pickup")}
            className={cn(
              "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
              deliveryMode === "pickup"
                ? "bg-[#1a3a6e] text-white shadow-sm"
                : "text-[#4A5A6D] hover:text-[#1a3a6e]"
            )}
          >
            <Store className="w-3.5 h-3.5" />
            Pickup
          </button>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A5A6D] pointer-events-none" />
          <Input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medicines, health products, brands..."
            className="pl-11 pr-20 h-11 rounded-full border-gray-200 bg-gray-50 focus-visible:bg-white text-sm"
          />
          <kbd className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 items-center gap-1 rounded border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] text-gray-400 font-mono">
            /
          </kbd>
        </form>

        {/* Right: Icons */}
        <div className="flex items-center gap-1 shrink-0">
          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#3ab3e8] rounded-full" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Wishlist"
            className="relative"
            asChild
          >
            <Link to="/account/wishlist">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <Badge
                  variant="cyan"
                  className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 flex items-center justify-center text-[10px]"
                >
                  {wishlistCount}
                </Badge>
              )}
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Cart"
            className="relative"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <Badge
                variant="cyan"
                className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 flex items-center justify-center text-[10px]"
              >
                {totalItems}
              </Badge>
            )}
          </Button>

          <div className="w-px h-8 bg-gray-200 mx-1" />

          <Button variant="outline-cyan" size="default" asChild className="rounded-full">
            <Link to="/account">
              <User className="w-4 h-4" />
              <span className="hidden lg:inline">Sign in</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
