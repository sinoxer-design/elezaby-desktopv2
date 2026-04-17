import { useState } from "react"
import { Link } from "react-router-dom"
import { Heart, Plus, Minus, Check, Star, ShoppingBag, GitCompareArrows } from "lucide-react"
import type { Product } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCart } from "@/features/cart/store"
import { useWishlist } from "@/features/wishlist/store"
import { useCompare } from "@/features/compare/store"
import { formatPrice, cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  className?: string
  compact?: boolean
}

export default function ProductCard({ product, className, compact }: ProductCardProps) {
  const addItem = useCart((s) => s.addItem)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const cartQty = useCart(
    (s) => s.lines.find((l) => l.id === product.id && !l.selectedSize)?.quantity ?? 0
  )
  const wishHas = useWishlist((s) => s.has(product.id))
  const toggleWish = useWishlist((s) => s.toggle)
  const openCompare = useCompare((s) => s.open)

  const [justAdded, setJustAdded] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    updateQuantity(product.id, cartQty + 1)
  }

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    updateQuantity(product.id, cartQty - 1)
  }

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWish(product)
  }

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    openCompare(product)
  }

  // Brand initial for the warm sand placeholder tile (per DESIGN.md §8)
  const initial = (product.brand?.[0] ?? product.name?.[0] ?? "E").toUpperCase()

  return (
    <Link
      to={`/product/${product.slug}`}
      className={cn(
        "group relative bg-white rounded-2xl border border-elezaby-sand overflow-hidden shadow-card hover:shadow-card-hover hover:border-gold-200 transition-all block",
        className
      )}
    >
      {/* Image area */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className={cn(
            "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
            !product.inStock && "grayscale opacity-60"
          )}
        />

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="bg-white/95 text-elezaby-navy text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-card border border-elezaby-sand">
              Out of stock
            </span>
          </div>
        )}

        {/* Left badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {product.badge && product.badge !== "Best Seller" && product.badge !== "New" && (
            <Badge variant="default" className="shadow-card text-[10px] px-2 py-0.5">{product.badge}</Badge>
          )}
          {product.badge === "Best Seller" && (
            <Badge variant="gold" className="shadow-card text-[10px] px-2 py-0.5">Best Seller</Badge>
          )}
          {product.badge === "New" && (
            <Badge variant="soft" className="shadow-card text-[10px] px-2 py-0.5">New</Badge>
          )}
        </div>

        {/* Discount (top right) */}
        {product.discount && product.discount >= 10 && (
          <div className="absolute top-2.5 right-2.5">
            <Badge variant="discount" className="shadow-card text-[10px] px-2 py-0.5">-{product.discount}%</Badge>
          </div>
        )}

        {/* Hover actions: wishlist + compare (top right, below discount) */}
        <div className="absolute top-11 right-2.5 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={handleWish}
            aria-label={wishHas ? "Remove from wishlist" : "Add to wishlist"}
            className={cn(
              "w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center transition-colors border border-elezaby-sand",
              wishHas ? "text-red-500" : "text-elezaby-taupe hover:text-red-500"
            )}
          >
            <Heart className={cn("w-3.5 h-3.5", wishHas && "fill-current")} />
          </button>
          {!product.inStock && (
            <button
              type="button"
              onClick={handleCompare}
              aria-label="Compare with similar items"
              className="w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center transition-colors border border-elezaby-sand text-elezaby-taupe hover:text-elezaby-navy hover:border-elezaby-navy"
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Quick-add button: shows on hover, sits along bottom of image. Hidden when OOS. */}
        {product.inStock && (
          <div className="absolute left-2.5 right-2.5 bottom-2.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
            <Button
              variant="default"
              size="sm"
              onClick={handleAdd}
              className="w-full h-9 text-xs"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Added
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" /> Add
                </>
              )}
            </Button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-3 space-y-1">
        <p className="text-[10px] font-semibold text-elezaby-cyan uppercase tracking-wider">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-elezaby-charcoal line-clamp-2 leading-snug min-h-[2.5rem]">
          {product.name}
        </h3>

        {!compact && (
          <div className="flex items-center gap-1 text-[11px] text-elezaby-taupe">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="font-medium text-elezaby-charcoal">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
          </div>
        )}

        <div className="flex items-end justify-between pt-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-elezaby-navy">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-elezaby-taupe/70 line-through">
                {product.originalPrice}
              </span>
            )}
          </div>
          {!product.inStock ? null : cartQty > 0 ? (
            <div className="flex items-center bg-elezaby-navy text-ivory rounded-full shrink-0 shadow-card">
              <button
                type="button"
                onClick={handleDecrement}
                aria-label={cartQty === 1 ? "Remove from cart" : "Decrease quantity"}
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-elezaby-navy-hover transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-[1.25rem] text-center text-xs font-bold tabular-nums">
                {cartQty}
              </span>
              <button
                type="button"
                onClick={handleIncrement}
                aria-label="Increase quantity"
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-elezaby-navy-hover transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              aria-label="Add to cart"
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 shadow-card",
                justAdded
                  ? "bg-green-500 text-white"
                  : "bg-elezaby-navy text-ivory hover:bg-elezaby-navy-hover"
              )}
            >
              {justAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>
    </Link>
  )
}
