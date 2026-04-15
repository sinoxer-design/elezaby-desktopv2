import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { Link } from "react-router-dom"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useCart } from "@/features/cart/store"
import { formatPrice } from "@/lib/utils"

export default function CartPanel() {
  const items = useCart((s) => s.items)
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
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="border-b">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1a3a6e]" />
            Your Cart ({totalItems})
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 flex flex-col overflow-hidden">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-lg font-semibold text-[#0F1C2E]">
                Your cart is empty
              </p>
              <p className="text-sm text-[#4A5A6D] mt-1">
                Add items to get started
              </p>
              <Button
                onClick={() => setIsOpen(false)}
                className="mt-6 rounded-full px-8"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize ?? ""}`}
                    className="flex gap-4 p-3 bg-gray-50 rounded-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg bg-white"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-[#0F1C2E] line-clamp-2">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#4A5A6D] mt-0.5">
                        {item.brand}
                      </p>
                      {item.selectedSize && (
                        <p className="text-xs text-[#4A5A6D]">
                          Size: {item.selectedSize}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <p className="font-semibold text-[#1a3a6e]">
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
                            className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-[#3ab3e8]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm w-6 text-center font-medium">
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
                            className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-[#3ab3e8]"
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
                      className="text-gray-400 hover:text-red-500 p-1 self-start"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t p-6">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-[#4A5A6D]">Subtotal</span>
                  <span className="font-medium">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between mb-4 text-sm">
                  <span className="text-[#4A5A6D]">Delivery</span>
                  <span
                    className={
                      freeDelivery
                        ? "text-green-600 font-medium"
                        : "font-medium"
                    }
                  >
                    {freeDelivery ? "Free" : formatPrice(delivery)}
                  </span>
                </div>
                {!freeDelivery && (
                  <p className="text-xs text-[#4A5A6D] mb-3">
                    Add {formatPrice(300 - totalPrice)} more for free delivery
                  </p>
                )}
                <div className="flex justify-between pt-3 mb-4 border-t">
                  <span className="font-semibold text-[#0F1C2E]">Total</span>
                  <span className="font-bold text-lg text-[#1a3a6e]">
                    {formatPrice(grand)}
                  </span>
                </div>
                <Button
                  asChild
                  size="xl"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  <Link to="/checkout">Proceed to Checkout</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-2"
                >
                  Continue Shopping
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
