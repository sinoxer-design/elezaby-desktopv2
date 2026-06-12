import { Link } from "react-router-dom"
import { Minus, Plus, Trash2, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart, useCartItems } from "@/features/cart/store"
import { formatPrice } from "@/lib/utils"

export default function CartPage() {
  const items = useCartItems()
  const updateQuantity = useCart((s) => s.updateQuantity)
  const removeItem = useCart((s) => s.removeItem)
  const totalPrice = useCart((s) => s.totalPrice())

  const freeDelivery = totalPrice >= 300
  const delivery = freeDelivery ? 0 : 30

  if (items.length === 0) {
    return (
      <div className="bg-ivory min-h-screen">
        <div className="main-container py-24 max-md:py-12 text-center">
          <span className="ornament-divider mb-6">Your basket</span>
          <h1 className="font-heading text-4xl lg:text-5xl max-md:text-2xl font-semibold text-elezaby-navy mb-3">
            Your cart is empty
          </h1>
          <p className="font-serif italic text-lg text-elezaby-taupe mb-8 max-w-md mx-auto">
            Begin a thoughtful edit of remedies, rituals and everyday wellness.
          </p>
          <Button asChild size="xl">
            <Link to="/">Continue shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-ivory min-h-screen">
      <div className="main-container py-10 lg:py-14">
        <header className="mb-10">
          <span className="eyebrow text-elezaby-gold mb-3 block">
            Your selection
          </span>
          <h1 className="font-heading text-4xl lg:text-5xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
            Your Cart
          </h1>
          <p className="font-serif italic text-lg text-elezaby-taupe mt-2">
            {items.length} item{items.length === 1 ? "" : "s"} ready for checkout.
          </p>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Line items */}
          <div className="col-span-12 lg:col-span-8">
            <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card divide-y divide-elezaby-sand">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize ?? ""}`}
                  className="flex gap-5 p-6 max-md:gap-4 max-md:p-4"
                >
                  {/* Sand placeholder tile */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 max-md:w-16 max-md:h-16 shrink-0 rounded-2xl bg-elezaby-sand object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="eyebrow text-elezaby-gold">{item.brand}</p>
                    <h3 className="font-heading text-lg font-semibold text-elezaby-navy mt-1 leading-snug">
                      {item.name}
                    </h3>
                    {item.selectedSize && (
                      <p className="text-xs text-elezaby-taupe mt-1">
                        Size: {item.selectedSize}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-5 max-md:mt-3 max-md:flex-wrap max-md:gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1,
                              item.selectedSize
                            )
                          }
                          className="w-8 h-8 max-md:w-10 max-md:h-10 rounded-full border border-elezaby-sand text-elezaby-navy flex items-center justify-center hover:border-elezaby-gold hover:text-elezaby-gold transition-colors"
                          aria-label="Decrease"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-heading font-semibold text-elezaby-navy">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1,
                              item.selectedSize
                            )
                          }
                          className="w-8 h-8 max-md:w-10 max-md:h-10 rounded-full border border-elezaby-sand text-elezaby-navy flex items-center justify-center hover:border-elezaby-gold hover:text-elezaby-gold transition-colors"
                          aria-label="Increase"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="font-serif italic text-2xl max-md:text-xl text-elezaby-navy">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.selectedSize)}
                    aria-label="Remove"
                    className="text-elezaby-taupe hover:text-red-600 p-2 max-md:p-3 self-start transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Summary panel */}
          <aside className="col-span-12 lg:col-span-4">
            <div className="bg-elezaby-navy text-ivory rounded-3xl shadow-premium p-7 lg:sticky lg:top-[calc(32px+72px+48px+16px)] overflow-hidden relative">
              <div
                aria-hidden
                className="absolute inset-0 pattern-arabesque opacity-20"
              />
              <div className="relative">
                <span className="eyebrow text-elezaby-gold mb-3 block">
                  Order summary
                </span>
                <h2 className="font-heading text-2xl font-semibold mb-6">
                  Review your total
                </h2>

                <div className="space-y-3.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ivory/70">Subtotal</span>
                    <span className="font-medium">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ivory/70">Delivery</span>
                    <span
                      className={
                        freeDelivery
                          ? "text-elezaby-gold font-medium"
                          : "font-medium"
                      }
                    >
                      {freeDelivery ? "Complimentary" : formatPrice(delivery)}
                    </span>
                  </div>
                  <div className="h-px bg-ivory/15 my-4" />
                  <div className="flex justify-between items-baseline">
                    <span className="font-heading text-base">Total</span>
                    <span className="font-serif italic text-3xl max-md:text-2xl text-elezaby-gold">
                      {formatPrice(totalPrice + delivery)}
                    </span>
                  </div>
                </div>

                <Button
                  asChild
                  size="xl"
                  className="w-full mt-7 bg-elezaby-gold hover:bg-gold-600 text-elezaby-navy"
                >
                  <Link to="/checkout">Proceed to checkout</Link>
                </Button>

                <div className="flex items-center gap-2 mt-5 text-xs text-ivory/70">
                  <ShieldCheck className="w-3.5 h-3.5 text-elezaby-gold" />
                  Secure checkout · 256-bit encryption
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
