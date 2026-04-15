import { useState } from "react"
import { Link } from "react-router-dom"
import { Heart, Plus, Check, Star, ShoppingBag, GitCompareArrows } from "lucide-react"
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
  const wishHas = useWishlist((s) => s.has(product.id))
  const toggleWish = useWishlist((s) => s.toggle)
  const compareHas = useCompare((s) => s.has(product.id))
  const toggleCompare = useCompare((s) => s.toggle)
  const compareCount = useCompare((s) => s.items.length)

  const [justAdded, setJustAdded] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWish(product)
  }

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!compareHas && compareCount >= 4) return
    toggleCompare(product)
  }

  return (
    <Link
      to={`/product/${product.slug}`}
      className={cn(
        "group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover-lift hover:border-[#3ab3e8]/40 hover:shadow-card-hover block",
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
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Left badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && product.badge !== "Best Seller" && product.badge !== "New" && (
            <Badge variant="default" className="shadow-sm">{product.badge}</Badge>
          )}
          {product.badge === "Best Seller" && (
            <Badge variant="cyan" className="shadow-sm">Best Seller</Badge>
          )}
          {product.badge === "New" && (
            <Badge variant="soft" className="shadow-sm">New</Badge>
          )}
        </div>

        {/* Discount (top right) */}
        {product.discount && product.discount >= 10 && (
          <div className="absolute top-3 right-3">
            <Badge variant="discount" className="shadow-sm">-{product.discount}%</Badge>
          </div>
        )}

        {/* Hover actions: wishlist + compare (top right, below discount) */}
        <div className="absolute top-14 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={handleWish}
            aria-label={wishHas ? "Remove from wishlist" : "Add to wishlist"}
            className={cn(
              "w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center transition-colors",
              wishHas ? "text-red-500" : "text-[#4A5A6D] hover:text-red-500"
            )}
          >
            <Heart className={cn("w-4 h-4", wishHas && "fill-current")} />
          </button>
          <button
            type="button"
            onClick={handleCompare}
            aria-label={compareHas ? "Remove from compare" : "Add to compare"}
            className={cn(
              "w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center transition-colors",
              compareHas
                ? "text-[#3ab3e8]"
                : "text-[#4A5A6D] hover:text-[#3ab3e8]"
            )}
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>
        </div>

        {/* Quick-add button: shows on hover, sits along bottom of image */}
        <div className="absolute left-3 right-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
          <Button
            variant="default"
            size="sm"
            onClick={handleAdd}
            className="w-full rounded-lg shadow-md"
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" /> Add to cart
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-1.5">
        <p className="text-[10px] font-semibold text-[#3ab3e8] uppercase tracking-wider">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-[#0F1C2E] line-clamp-2 leading-snug min-h-[2.5rem]">
          {product.name}
        </h3>

        {!compact && (
          <div className="flex items-center gap-1 text-xs text-[#4A5A6D]">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-medium text-[#0F1C2E]">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
          </div>
        )}

        <div className="flex items-end justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-[#1a3a6e]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {product.originalPrice}
              </span>
            )}
          </div>
          {/* Fallback add button always visible (accessible even without hover) */}
          <button
            type="button"
            onClick={handleAdd}
            aria-label="Add to cart"
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center transition-colors",
              justAdded
                ? "bg-green-500 text-white"
                : "bg-[#1a3a6e] text-white hover:bg-[#3ab3e8]"
            )}
          >
            {justAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </Link>
  )
}
