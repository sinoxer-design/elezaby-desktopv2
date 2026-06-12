import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { Link } from "react-router-dom"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useCart, useCartItems } from "@/features/cart/store"
import { formatPrice } from "@/lib/utils"

export default function CartPanel() {
  const items = useCartItems()
  const isOpen = useCart((s) => s.isOpen)
  const setIsOpen = useCart((s) => s.setIsOpen)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const removeItem = useCart((s) => s.removeItem)
  const totalItems = useCart((s) => s.totalItems())
  const totalPrice = useCart((s) => s.totalPrice())

  const freeDelivery = totalPrice >= 300
  const delivery = freeDelivery ? 0 : 30
  const grand = totalPrice + delivery

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 bg-ivory">
        <SheetHeader className="border-b border-elezaby-sand bg-white">
          <SheetTitle className="flex items-center gap-3 font-heading text-xl text-elezaby-navy">
            <span className="w-9 h-9 rounded-full bg-elezaby-sand flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-elezaby-navy" />
            </span>
            <span>
              Your cart
              <span className="font-serif italic text-elezaby-gold ms-2 text-base">
                ({totalItems})
              </span>
            </span>
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 flex flex-col overflow-hidden">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-elezaby-sand rounded-full flex items-center justify-center mb-5">
                <ShoppingBag className="w-9 h-9 text-elezaby-navy" />
              </div>
              <span className="ornament-divider mb-3">Empty</span>
              <p className="font-heading text-2xl font-semibold text-elezaby-navy">
                Your cart is empty
              </p>
              <p className="font-serif italic text-elezaby-taupe mt-2">
                Begin a thoughtful edit.
              </p>
              <Button
                onClick={() => setIsOpen(false)}
                className="mt-6"
                size="xl"
              >
                Continue shopping
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-5 divide-y divide-elezaby-sand">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize ?? ""}`}
                    className="flex gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 max-md:w-16 max-md:h-16 shrink-0 rounded-2xl bg-elezaby-sand object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="eyebrow text-elezaby-gold text-[10px]">
                        {item.brand}
                      </p>
                      <p className="font-heading font-semibold text-sm text-elezaby-navy line-clamp-2 mt-0.5">
                        {item.name}
                      </p>
                      {item.selectedSize && (
                        <p className="text-xs text-elezaby-taupe mt-0.5">
                          Size: {item.selectedSize}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-2.5 max-md:flex-wrap max-md:gap-y-1">
                        <p className="font-serif italic text-base text-elezaby-navy">
                          {formatPrice(item.price)}
                        </p>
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
                            className="w-7 h-7 max-md:w-10 max-md:h-10 rounded-full bg-white border border-elezaby-sand flex items-center justify-center hover:border-elezaby-gold hover:text-elezaby-gold text-elezaby-navy transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm w-6 text-center font-heading font-semibold text-elezaby-navy">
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
                            className="w-7 h-7 max-md:w-10 max-md:h-10 rounded-full bg-white border border-elezaby-sand flex items-center justify-center hover:border-elezaby-gold hover:text-elezaby-gold text-elezaby-navy transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id, item.selectedSize)}
                      aria-label="Remove item"
                      className="text-elezaby-taupe hover:text-red-600 p-1 max-md:p-3 self-start transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-elezaby-sand bg-white p-6">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-elezaby-taupe">Subtotal</span>
                  <span className="font-medium text-elezaby-navy">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between mb-3 text-sm">
                  <span className="text-elezaby-taupe">Delivery</span>
                  <span
                    className={
                      freeDelivery
                        ? "text-elezaby-gold font-medium"
                        : "font-medium text-elezaby-navy"
                    }
                  >
                    {freeDelivery ? "Complimentary" : formatPrice(delivery)}
                  </span>
                </div>
                {!freeDelivery && (
                  <p className="text-xs text-elezaby-taupe italic font-serif mb-3">
                    Add {formatPrice(300 - totalPrice)} more for complimentary
                    delivery
                  </p>
                )}
                <div className="flex justify-between items-baseline pt-3 mb-5 border-t border-elezaby-sand">
                  <span className="font-heading text-base font-semibold text-elezaby-navy">
                    Total
                  </span>
                  <span className="font-serif italic text-2xl text-elezaby-navy">
                    {formatPrice(grand)}
                  </span>
                </div>
                <Button
                  asChild
                  size="xl"
                  className="w-full bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
                  onClick={() => setIsOpen(false)}
                >
                  <Link to="/checkout">Proceed to checkout</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-2"
                >
                  Continue shopping
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
