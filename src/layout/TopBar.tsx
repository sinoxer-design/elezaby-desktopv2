import { Link, useLocation, useNavigate } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import {
  Search,
  Bell,
  Heart,
  ShoppingBag,
  User,
  MapPin,
  Store,
  X,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/features/cart/store"
import { useWishlist } from "@/features/wishlist/store"
import { useAuth } from "@/features/auth/store"
import { useUI } from "@/features/ui/store"
import SearchSuggestions from "@/features/search/SearchSuggestions"
import MobileMenu from "@/layout/MobileMenu"
import { cn } from "@/lib/utils"

export default function TopBar() {
  const navigate = useNavigate()
  const location = useLocation()
  const showDeliveryToggle = location.pathname === "/"
  const totalItems = useCart((s) => s.totalItems())
  const setCartOpen = useCart((s) => s.setIsOpen)
  const wishlistCount = useWishlist((s) => s.ids.length)
  const deliveryMode = useUI((s) => s.deliveryMode)
  const setDeliveryMode = useUI((s) => s.setDeliveryMode)
  const isSignedIn = useAuth((s) => s.isSignedIn)
  const user = useAuth((s) => s.user)

  const searchInputRef = useRef<HTMLInputElement>(null)
  const searchWrapperRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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
        setShowSuggestions(true)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  // Close suggestions on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setShowSuggestions(false)
      searchInputRef.current?.blur()
    }
  }

  const handleSuggestionPick = (to: string) => {
    setShowSuggestions(false)
    setQuery("")
    navigate(to)
  }

  return (
    <header className="bg-white border-b border-elezaby-sand shadow-xs">
      <div className="main-container h-[72px] flex items-center gap-6 max-md:h-auto max-md:flex-wrap max-md:gap-x-2 max-md:gap-y-2 max-md:py-2.5">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className="md:hidden rounded-full text-elezaby-navy hover:bg-elezaby-sand"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Menu className="w-5 h-5" />
        </Button>

        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/logo-light.png"
            alt="Elezaby Pharmacy"
            className="h-11 w-auto object-contain max-md:h-9"
          />
        </Link>

        {/* Delivery/Pickup Toggle — homepage only */}
        <div
          className={cn(
            "items-center bg-white border border-elezaby-sand rounded-full p-1 shrink-0 shadow-xs",
            showDeliveryToggle ? "hidden md:flex" : "hidden"
          )}
        >
          <button
            type="button"
            onClick={() => setDeliveryMode("delivery")}
            className={cn(
              "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
              deliveryMode === "delivery"
                ? "bg-elezaby-navy text-ivory shadow-card"
                : "text-elezaby-taupe hover:text-elezaby-navy"
            )}
          >
            <MapPin
              className={cn(
                "w-3.5 h-3.5",
                deliveryMode === "delivery" && "text-elezaby-gold"
              )}
            />
            Delivery
          </button>
          <button
            type="button"
            onClick={() => setDeliveryMode("pickup")}
            className={cn(
              "flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
              deliveryMode === "pickup"
                ? "bg-elezaby-navy text-ivory shadow-card"
                : "text-elezaby-taupe hover:text-elezaby-navy"
            )}
          >
            <Store
              className={cn(
                "w-3.5 h-3.5",
                deliveryMode === "pickup" && "text-elezaby-gold"
              )}
            />
            Pickup
          </button>
        </div>

        {/* Search */}
        <div
          ref={searchWrapperRef}
          className="flex-1 max-w-2xl relative max-md:order-last max-md:basis-full max-md:max-w-none"
        >
          <form onSubmit={handleSearch}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-elezaby-taupe pointer-events-none" />
            <Input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setShowSuggestions(true)
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search medicines, health products, brands..."
              className="pl-11 pr-20 h-11 rounded-full border-elezaby-sand bg-ivory hover:bg-white focus-visible:bg-white focus-visible:border-elezaby-gold focus-visible:ring-elezaby-gold/30 text-sm placeholder:text-elezaby-taupe placeholder:italic placeholder:font-serif"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  searchInputRef.current?.focus()
                }}
                aria-label="Clear search"
                className="absolute right-12 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-elezaby-sand hover:bg-elezaby-sand-hover flex items-center justify-center"
              >
                <X className="w-3 h-3 text-elezaby-navy" />
              </button>
            )}
            <kbd className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 items-center gap-1 rounded border border-elezaby-sand bg-white px-1.5 py-0.5 text-[10px] text-elezaby-taupe font-mono">
              /
            </kbd>
          </form>

          {showSuggestions && (
            <SearchSuggestions
              query={query}
              onPick={handleSuggestionPick}
              onClose={() => setShowSuggestions(false)}
            />
          )}
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-1 shrink-0 max-md:ms-auto">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="relative rounded-full text-elezaby-navy hover:bg-elezaby-sand max-md:hidden"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-elezaby-gold rounded-full ring-2 ring-white" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Wishlist"
            className="relative rounded-full text-elezaby-navy hover:bg-elezaby-sand"
            asChild
          >
            <Link to="/account/wishlist">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <Badge
                  variant="cyan"
                  className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] bg-elezaby-gold text-elezaby-navy border-0"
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
            className="relative rounded-full text-elezaby-navy hover:bg-elezaby-sand"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <Badge
                variant="cyan"
                className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] bg-elezaby-gold text-elezaby-navy border-0"
              >
                {totalItems}
              </Badge>
            )}
          </Button>

          <div className="w-px h-8 bg-elezaby-sand mx-1 max-md:hidden" />

          {/* Conditional Sign in / Account button */}
          {isSignedIn ? (
            <Button
              variant="outline"
              size="default"
              asChild
              className="rounded-full border-elezaby-sand bg-white hover:border-elezaby-gold hover:bg-ivory text-elezaby-navy"
            >
              <Link to="/account">
                <div className="w-6 h-6 rounded-full bg-elezaby-navy text-ivory text-[10px] font-bold flex items-center justify-center ring-1 ring-elezaby-gold/40">
                  {user?.firstName?.[0] ?? "U"}
                  {user?.lastName?.[0] ?? ""}
                </div>
                <span className="hidden lg:inline">Account</span>
              </Link>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="default"
              asChild
              className="rounded-full border-elezaby-sand bg-white hover:border-elezaby-gold hover:bg-ivory text-elezaby-navy"
            >
              <Link to="/auth">
                <User className="w-4 h-4" />
                <span className="hidden lg:inline">Sign in</span>
              </Link>
            </Button>
          )}
        </div>
      </div>

      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </header>
  )
}
