import { useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ChevronRight, Star, Truck, Shield, RotateCcw, ShoppingBag, Heart } from "lucide-react"
import { findProduct } from "@/data/products"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/features/cart/store"
import { useWishlist } from "@/features/wishlist/store"
import { useRecentlyViewed } from "@/features/recently-viewed/store"
import { formatPrice } from "@/lib/utils"
import ProductInfoTabs from "@/pages/product/ProductInfoTabs"

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? findProduct(slug) : undefined
  const addItem = useCart((s) => s.addItem)
  const toggleWish = useWishlist((s) => s.toggle)
  const hasWish = useWishlist((s) => (product ? s.has(product.id) : false))
  const addRecent = useRecentlyViewed((s) => s.add)

  useEffect(() => {
    if (product) addRecent(product)
  }, [product, addRecent])

  if (!product) {
    return (
      <div className="main-container py-16 text-center">
        <p className="text-[#4A5A6D]">Product not found.</p>
        <Button asChild className="mt-4">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="main-container py-8">
      <nav className="flex items-center gap-1.5 text-xs text-[#4A5A6D] mb-6">
        <Link to="/" className="hover:text-[#1a3a6e]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to={`/categories/${product.category}`} className="hover:text-[#1a3a6e]">
          {product.category}
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#1a3a6e] font-medium truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-gray-100 aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <button
                key={i}
                type="button"
                className="aspect-square bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-[#3ab3e8]"
              >
                <img
                  src={product.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#3ab3e8] mb-2">
            {product.brand}
          </p>
          <h1 className="font-heading text-3xl font-bold text-[#0F1C2E] leading-tight mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-[#0F1C2E]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-[#4A5A6D]">
                ({product.reviewCount} reviews)
              </span>
            </div>
            <span className="text-gray-300">•</span>
            <span className="text-[#4A5A6D]">SKU: {product.id}</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-[#1a3a6e]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {product.originalPrice}
                </span>
                <Badge variant="discount">-{product.discount}%</Badge>
              </>
            )}
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#0F1C2E] mb-2">Size</p>
              <div className="flex gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-[#1a3a6e] hover:border-[#3ab3e8]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 mb-6">
            <Button
              size="xl"
              className="flex-1"
              onClick={() => addItem(product, 1)}
            >
              <ShoppingBag className="w-5 h-5" />
              Add to cart
            </Button>
            <Button
              size="xl"
              variant="outline"
              onClick={() => toggleWish(product)}
              className="px-5"
              aria-label={hasWish ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={hasWish ? "fill-red-500 text-red-500" : ""} />
            </Button>
          </div>

          <div className="space-y-3 bg-white rounded-2xl border border-gray-100 p-5 text-sm">
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-[#3ab3e8] shrink-0" />
              <span className="text-[#4A5A6D]">
                Free delivery over 300 EGP · 24hr express in Cairo
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-[#3ab3e8] shrink-0" />
              <span className="text-[#4A5A6D]">
                100% authentic — licensed Egyptian pharmacy
              </span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="w-4 h-4 text-[#3ab3e8] shrink-0" />
              <span className="text-[#4A5A6D]">
                14-day return on unopened items
              </span>
            </div>
          </div>

          {/* Description · How to use · Ingredients tabs */}
          <ProductInfoTabs product={product} />
        </div>
      </div>
    </div>
  )
}
