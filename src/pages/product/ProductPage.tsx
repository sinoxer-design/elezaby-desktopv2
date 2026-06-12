import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import {
  Star,
  Truck,
  Shield,
  RotateCcw,
  ShoppingBag,
  Heart,
  Minus,
  Plus,
  GitCompareArrows,
} from "lucide-react"
import { findProduct, products } from "@/data/products"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/features/cart/store"
import { useWishlist } from "@/features/wishlist/store"
import { useCompare } from "@/features/compare/store"
import { useRecentlyViewed, useRecentlyViewedItems } from "@/features/recently-viewed/store"
import { useUI } from "@/features/ui/store"
import { formatPrice } from "@/lib/utils"
import ProductInfoTabs from "@/pages/product/ProductInfoTabs"
import ProductGrid from "@/features/product-card/ProductGrid"
import StoreAvailability from "@/pages/product/StoreAvailability"
import FrequentlyBoughtTogether from "@/features/recommendations/FrequentlyBoughtTogether"
import { frequentlyBoughtTogether, pairsWith } from "@/features/recommendations/logic"

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? findProduct(slug) : undefined
  const addItem = useCart((s) => s.addItem)
  const toggleWish = useWishlist((s) => s.toggle)
  const hasWish = useWishlist((s) => (product ? s.has(product.id) : false))
  const openCompare = useCompare((s) => s.open)
  const addRecent = useRecentlyViewed((s) => s.add)
  const recentlyViewed = useRecentlyViewedItems()
  const deliveryMode = useUI((s) => s.deliveryMode)

  const [qty, setQty] = useState(1)
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.sizes?.[0]
  )
  const [activeImage, setActiveImage] = useState(0)

  // Reset selection state when navigating to a different product
  const productId = product?.id
  const [prevProductId, setPrevProductId] = useState(productId)
  if (productId !== prevProductId) {
    setPrevProductId(productId)
    if (product) {
      setSelectedSize(product.sizes?.[0])
      setQty(1)
      setActiveImage(0)
    }
  }

  useEffect(() => {
    if (product) addRecent(product)
  }, [product, addRecent])

  if (!product) {
    return (
      <div className="main-container py-16 text-center">
        <p className="text-elezaby-taupe">Product not found.</p>
        <Button asChild className="mt-4">
          <Link to="/">Back to home</Link>
        </Button>
      </div>
    )
  }

  // Related products: same category, different id
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const bundle = frequentlyBoughtTogether(product, 2)
  const complementary = pairsWith(product, 4)

  // Recently viewed (excluding current)
  const recent = recentlyViewed
    .filter((p) => p.id !== product.id)
    .slice(0, 4)

  const thumbs = [0, 1, 2, 3]

  return (
    <div className="main-container py-10">
      {/* Breadcrumbs with gold separators */}
      <nav className="flex items-center gap-2 text-xs text-elezaby-taupe mb-8 max-md:overflow-x-auto max-md:whitespace-nowrap scrollbar-none">
        <Link to="/" className="hover:text-elezaby-navy transition-colors">Home</Link>
        <span className="text-elezaby-gold">/</span>
        <Link
          to={`/categories/${product.category}`}
          className="hover:text-elezaby-navy capitalize transition-colors"
        >
          {product.category.replace("-", " ")}
        </Link>
        <span className="text-elezaby-gold">/</span>
        <span className="text-elezaby-navy font-medium truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-md:gap-6">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-elezaby-sand aspect-square overflow-hidden shadow-card">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-5">
            {thumbs.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`Thumbnail ${i + 1}`}
                className={
                  i === activeImage
                    ? "aspect-square bg-white rounded-2xl border-2 border-elezaby-cyan overflow-hidden shadow-card"
                    : "aspect-square bg-white rounded-2xl border border-elezaby-sand overflow-hidden hover:border-elezaby-cyan transition-colors"
                }
              >
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div className="lg:col-span-5">
          <p className="eyebrow text-elezaby-gold mb-3">{product.brand}</p>
          <h1 className="font-heading text-4xl lg:text-5xl max-md:text-2xl font-semibold text-elezaby-charcoal leading-[1.05] tracking-tight mb-4">
            {product.name}
          </h1>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-6 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-elezaby-gold text-elezaby-gold" />
              <span className="font-semibold text-elezaby-charcoal">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-elezaby-taupe">
                ({product.reviewCount} reviews)
              </span>
            </div>
            <span className="text-elezaby-sand">•</span>
            <span className="text-elezaby-taupe">SKU: {product.id}</span>
            <span className="text-elezaby-sand">•</span>
            <span className={product.inStock ? "text-green-700 font-medium" : "text-red-600 font-medium"}>
              {product.inStock ? "In stock" : "Out of stock"}
            </span>
          </div>

          <div className="flex items-baseline gap-3 mb-8 max-md:flex-wrap">
            <span className="font-serif italic text-5xl max-md:text-3xl font-semibold text-elezaby-navy leading-none">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-elezaby-taupe/70 line-through">
                  {product.originalPrice}
                </span>
                <Badge variant="discount">-{product.discount}%</Badge>
              </>
            )}
          </div>

          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-7">
              <p className="eyebrow text-elezaby-taupe mb-3">Size</p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={
                      s === selectedSize
                        ? "px-5 py-2 rounded-full border border-elezaby-gold bg-gold-100 text-sm font-semibold text-elezaby-navy transition-colors"
                        : "px-5 py-2 rounded-full border border-elezaby-sand bg-white text-sm font-medium text-elezaby-taupe hover:border-elezaby-gold hover:text-elezaby-navy transition-colors"
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty stepper */}
          <div className="mb-7">
            <p className="eyebrow text-elezaby-taupe mb-3">Quantity</p>
            <div className="inline-flex items-center bg-white rounded-full border border-elezaby-sand shadow-card">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-11 h-11 flex items-center justify-center text-elezaby-navy hover:bg-elezaby-sand/60 rounded-l-full transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-semibold text-elezaby-charcoal tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty(qty + 1)}
                className="w-11 h-11 flex items-center justify-center text-elezaby-navy hover:bg-elezaby-sand/60 rounded-r-full transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-3 mb-3">
            <Button
              size="xl"
              className="flex-1"
              disabled={!product.inStock}
              onClick={() => addItem(product, qty, selectedSize)}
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
            {!product.inStock && (
              <Button
                size="xl"
                variant="outline"
                onClick={() => openCompare(product)}
                className="px-5"
                aria-label="Compare with similar items"
              >
                <GitCompareArrows />
              </Button>
            )}
          </div>
          <Button variant="gold" size="xl" className="w-full mb-7">
            Buy now
          </Button>

          <div className="space-y-3 bg-white rounded-2xl border border-elezaby-sand p-5 text-sm shadow-card">
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-elezaby-gold shrink-0" />
              <span className="text-elezaby-taupe">
                Free delivery over 300 EGP · 24hr express in Cairo
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-elezaby-gold shrink-0" />
              <span className="text-elezaby-taupe">
                100% authentic — licensed Egyptian pharmacy
              </span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="w-4 h-4 text-elezaby-gold shrink-0" />
              <span className="text-elezaby-taupe">
                14-day return on unopened items
              </span>
            </div>
          </div>

          <ProductInfoTabs product={product} />

          {deliveryMode === "pickup" && (
            <div className="mt-4">
              <StoreAvailability productId={product.id} />
            </div>
          )}
        </div>
      </div>

      {/* Frequently bought together */}
      <FrequentlyBoughtTogether anchor={product} suggestions={bundle} />

      {/* Pairs with (cross-sell into complementary categories) */}
      {complementary.length > 0 && (
        <section className="mt-14">
          <span className="eyebrow text-elezaby-gold block mb-3">Pairs well with</span>
          <h2 className="font-heading text-xl lg:text-2xl font-semibold text-elezaby-charcoal mb-6 tracking-tight">
            Complete the routine
          </h2>
          <ProductGrid products={complementary} columns={4} />
        </section>
      )}

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-14">
          <span className="eyebrow text-elezaby-gold block mb-3">You may also like</span>
          <h2 className="font-heading text-xl lg:text-2xl font-semibold text-elezaby-charcoal mb-6 tracking-tight">
            Related products
          </h2>
          <ProductGrid products={related} columns={4} />
        </section>
      )}

      {/* Recently viewed */}
      {recent.length > 0 && (
        <section className="mt-14">
          <span className="eyebrow text-elezaby-gold block mb-3">Continue browsing</span>
          <h2 className="font-heading text-xl lg:text-2xl font-semibold text-elezaby-charcoal mb-6 tracking-tight">
            Recently viewed
          </h2>
          <ProductGrid products={recent} columns={4} />
        </section>
      )}
    </div>
  )
}
