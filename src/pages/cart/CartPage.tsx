import { Link } from "react-router-dom"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/features/cart/store"
import { formatPrice } from "@/lib/utils"

export default function CartPage() {
  const items = useCart((s) => s.items)
  const updateQuantity = useCart((s) => s.updateQuantity)
  const removeItem = useCart((s) => s.removeItem)
  const totalPrice = useCart((s) => s.totalPrice())

  const freeDelivery = totalPrice >= 300
  const delivery = freeDelivery ? 0 : 30

  if (items.length === 0) {
    return (
      <div className="main-container py-16 text-center">
        <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h1 className="font-heading text-2xl font-bold text-[#0F1C2E] mb-2">
          Your cart is empty
        </h1>
        <p className="text-[#4A5A6D] mb-6">Add items to get started.</p>
        <Button asChild>
          <Link to="/">Continue shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="main-container py-8">
      <h1 className="font-heading text-3xl font-bold text-[#0F1C2E] mb-8">
        Your Cart
      </h1>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.id}-${item.selectedSize ?? ""}`}
              className="flex gap-5 bg-white rounded-2xl border border-gray-100 p-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-xl bg-gray-50"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs uppercase tracking-wider font-semibold text-[#3ab3e8]">
                  {item.brand}
                </p>
                <h3 className="font-semibold text-[#0F1C2E] mt-0.5">
                  {item.name}
                </h3>
                {item.selectedSize && (
                  <p className="text-xs text-[#4A5A6D] mt-1">
                    Size: {item.selectedSize}
                  </p>
                )}
                <div className="flex items-center justify-between mt-4">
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
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#3ab3e8]"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center font-semibold">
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
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#3ab3e8]"
                      aria-label="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-bold text-[#1a3a6e] text-lg">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.id, item.selectedSize)}
                aria-label="Remove"
                className="text-gray-400 hover:text-red-500 p-2 self-start"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <aside className="col-span-12 lg:col-span-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:sticky lg:top-[calc(32px+72px+48px+16px)]">
            <h2 className="font-heading font-semibold text-lg text-[#0F1C2E] mb-5">
              Order summary
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#4A5A6D]">Subtotal</span>
                <span className="font-medium">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4A5A6D]">Delivery</span>
                <span
                  className={
                    freeDelivery ? "text-green-600 font-medium" : "font-medium"
                  }
                >
                  {freeDelivery ? "Free" : formatPrice(delivery)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t">
                <span className="font-semibold text-[#0F1C2E]">Total</span>
                <span className="font-bold text-lg text-[#1a3a6e]">
                  {formatPrice(totalPrice + delivery)}
                </span>
              </div>
            </div>
            <Button asChild size="xl" className="w-full mt-6">
              <Link to="/checkout">Proceed to checkout</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}
