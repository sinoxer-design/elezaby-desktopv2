import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Check,
  ChevronLeft,
  CreditCard,
  Lock,
  Shield,
  Truck,
  Clock,
  Tag as TagIcon,
  MapPin,
  Smartphone,
  DollarSign,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/features/cart/store"
import { formatPrice, cn } from "@/lib/utils"

type Step = "address" | "delivery" | "payment" | "review" | "confirmed"

const steps: Array<{ key: Step; label: string }> = [
  { key: "address", label: "Address" },
  { key: "delivery", label: "Delivery" },
  { key: "payment", label: "Payment" },
  { key: "review", label: "Review" },
]

export default function CheckoutPage() {
  const navigate = useNavigate()
  const items = useCart((s) => s.items)
  const totalPrice = useCart((s) => s.totalPrice())
  const clearCart = useCart((s) => s.clearCart)

  const [step, setStep] = useState<Step>("address")
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    governorate: "Cairo",
  })
  const [deliverySlot, setDeliverySlot] = useState("24hr-express")
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash" | "fawry">("card")
  const [card, setCard] = useState({ number: "", holder: "", expiry: "", cvv: "" })
  const [promo, setPromo] = useState("")
  const [promoApplied, setPromoApplied] = useState(false)
  const [processing, setProcessing] = useState(false)

  const discount = promoApplied ? Math.round(totalPrice * 0.1) : 0
  const freeDelivery = totalPrice >= 300
  const deliveryFee =
    deliverySlot === "24hr-express" ? (freeDelivery ? 0 : 40) : 0
  const grandTotal = totalPrice - discount + deliveryFee

  const applyPromo = () => {
    if (promo.trim().length >= 4) setPromoApplied(true)
  }

  const goNext = () => {
    if (step === "address") setStep("delivery")
    else if (step === "delivery") setStep("payment")
    else if (step === "payment") setStep("review")
    else if (step === "review") placeOrder()
  }
  const goBack = () => {
    if (step === "delivery") setStep("address")
    else if (step === "payment") setStep("delivery")
    else if (step === "review") setStep("payment")
  }

  const placeOrder = () => {
    setProcessing(true)
    window.setTimeout(() => {
      clearCart()
      setProcessing(false)
      setStep("confirmed")
    }, 1500)
  }

  const currentStepIndex = steps.findIndex((s) => s.key === step)

  if (items.length === 0 && step !== "confirmed") {
    return (
      <div className="main-container py-16 text-center">
        <h1 className="font-heading text-2xl font-bold text-[#0F1C2E] mb-2">
          Your cart is empty
        </h1>
        <p className="text-[#4A5A6D] mb-6">
          Add items to your cart before checking out.
        </p>
        <Button asChild>
          <Link to="/">Continue shopping</Link>
        </Button>
      </div>
    )
  }

  if (step === "confirmed") {
    return (
      <div className="main-container py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 mx-auto flex items-center justify-center mb-6">
          <Check className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-[#0F1C2E] mb-2">
          Order confirmed!
        </h1>
        <p className="text-[#4A5A6D] mb-1">
          Your order <strong className="text-[#1a3a6e]">#EZB-784321</strong> is
          being prepared.
        </p>
        <p className="text-sm text-[#4A5A6D] mb-8">
          We've sent a confirmation to <strong>{address.email || "your email"}</strong>.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link to="/account/orders">View my orders</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/">Continue shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="main-container py-8">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-sm text-[#4A5A6D] hover:text-[#1a3a6e] mb-5"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to cart
      </button>

      <h1 className="font-heading text-3xl font-bold text-[#0F1C2E] mb-8">
        Checkout
      </h1>

      {/* Stepper */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => {
            const done = i < currentStepIndex
            const active = i === currentStepIndex
            return (
              <div key={s.key} className="flex-1 flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                      done && "bg-green-500 text-white",
                      active && "bg-[#1a3a6e] text-white",
                      !done && !active && "bg-gray-100 text-gray-400"
                    )}
                  >
                    {done ? <Check className="w-5 h-5" /> : i + 1}
                  </div>
                  <p
                    className={cn(
                      "mt-2 text-xs font-semibold",
                      active ? "text-[#1a3a6e]" : "text-[#4A5A6D]"
                    )}
                  >
                    {s.label}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={cn(
                      "flex-1 h-px mx-3 mb-5",
                      done ? "bg-green-500" : "bg-gray-200"
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Form */}
        <div className="col-span-12 lg:col-span-8">
          {/* Step 1: Address */}
          {step === "address" && (
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-1">
                Shipping address
              </h2>
              <p className="text-sm text-[#4A5A6D] mb-6">
                Where should we deliver your order?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="First name">
                  <Input
                    value={address.firstName}
                    onChange={(e) =>
                      setAddress({ ...address, firstName: e.target.value })
                    }
                    placeholder="John"
                  />
                </Field>
                <Field label="Last name">
                  <Input
                    value={address.lastName}
                    onChange={(e) =>
                      setAddress({ ...address, lastName: e.target.value })
                    }
                    placeholder="Doe"
                  />
                </Field>
                <Field label="Email">
                  <Input
                    type="email"
                    value={address.email}
                    onChange={(e) =>
                      setAddress({ ...address, email: e.target.value })
                    }
                    placeholder="you@example.com"
                  />
                </Field>
                <Field label="Phone">
                  <Input
                    type="tel"
                    value={address.phone}
                    onChange={(e) =>
                      setAddress({ ...address, phone: e.target.value })
                    }
                    placeholder="01xxxxxxxxx"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Street address">
                    <Input
                      value={address.street}
                      onChange={(e) =>
                        setAddress({ ...address, street: e.target.value })
                      }
                      placeholder="Building, street, district"
                    />
                  </Field>
                </div>
                <Field label="City">
                  <Input
                    value={address.city}
                    onChange={(e) =>
                      setAddress({ ...address, city: e.target.value })
                    }
                    placeholder="Cairo"
                  />
                </Field>
                <Field label="Governorate">
                  <select
                    value={address.governorate}
                    onChange={(e) =>
                      setAddress({ ...address, governorate: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white text-sm text-[#1a3a6e] focus:outline-none focus:border-[#3ab3e8] focus:ring-2 focus:ring-[#3ab3e8]/20"
                  >
                    <option>Cairo</option>
                    <option>Alexandria</option>
                    <option>Giza</option>
                    <option>Sharqia</option>
                    <option>Qalyubia</option>
                  </select>
                </Field>
              </div>
            </section>
          )}

          {/* Step 2: Delivery */}
          {step === "delivery" && (
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-1">
                Delivery options
              </h2>
              <p className="text-sm text-[#4A5A6D] mb-6">
                Choose how fast you'd like your order.
              </p>
              <div className="space-y-3">
                <DeliveryOption
                  active={deliverySlot === "24hr-express"}
                  onClick={() => setDeliverySlot("24hr-express")}
                  Icon={Clock}
                  title="24hr express"
                  description="Delivered within 24 hours (Cairo only)"
                  price={freeDelivery ? "Free" : "+ 40 EGP"}
                />
                <DeliveryOption
                  active={deliverySlot === "same-day"}
                  onClick={() => setDeliverySlot("same-day")}
                  Icon={Truck}
                  title="Same day"
                  description="Order before 2 PM for same-day arrival"
                  price="+ 80 EGP"
                />
                <DeliveryOption
                  active={deliverySlot === "pickup"}
                  onClick={() => setDeliverySlot("pickup")}
                  Icon={MapPin}
                  title="Pharmacy pickup"
                  description="Pick up at the nearest Elezaby branch"
                  price="Free"
                />
              </div>
            </section>
          )}

          {/* Step 3: Payment */}
          {step === "payment" && (
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-1">
                Payment method
              </h2>
              <p className="text-sm text-[#4A5A6D] mb-6">
                All transactions are encrypted end-to-end.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                <PayTile
                  active={paymentMethod === "card"}
                  onClick={() => setPaymentMethod("card")}
                  Icon={CreditCard}
                  label="Card"
                />
                <PayTile
                  active={paymentMethod === "cash"}
                  onClick={() => setPaymentMethod("cash")}
                  Icon={DollarSign}
                  label="Cash on delivery"
                />
                <PayTile
                  active={paymentMethod === "fawry"}
                  onClick={() => setPaymentMethod("fawry")}
                  Icon={Smartphone}
                  label="Fawry"
                />
              </div>

              {paymentMethod === "card" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Field label="Card number">
                      <div className="relative">
                        <CreditCard className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#4A5A6D] pointer-events-none" />
                        <Input
                          value={card.number}
                          onChange={(e) =>
                            setCard({ ...card, number: e.target.value })
                          }
                          placeholder="1234 5678 9012 3456"
                          className="pl-10"
                        />
                      </div>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Cardholder name">
                      <Input
                        value={card.holder}
                        onChange={(e) =>
                          setCard({ ...card, holder: e.target.value })
                        }
                        placeholder="John Doe"
                      />
                    </Field>
                  </div>
                  <Field label="Expiry">
                    <Input
                      value={card.expiry}
                      onChange={(e) =>
                        setCard({ ...card, expiry: e.target.value })
                      }
                      placeholder="MM/YY"
                    />
                  </Field>
                  <Field label="CVV">
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#4A5A6D] pointer-events-none" />
                      <Input
                        type="password"
                        value={card.cvv}
                        onChange={(e) =>
                          setCard({ ...card, cvv: e.target.value })
                        }
                        placeholder="•••"
                        className="pr-10"
                      />
                    </div>
                  </Field>
                </div>
              )}

              <div className="flex items-center gap-3 mt-6 p-3 rounded-xl bg-green-50 text-green-700 text-xs">
                <Shield className="w-4 h-4 shrink-0" />
                Your payment is secured with SSL encryption.
              </div>
            </section>
          )}

          {/* Step 4: Review */}
          {step === "review" && (
            <section className="bg-white rounded-2xl border border-gray-100 p-6 space-y-6">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-4">
                  Review your order
                </h2>

                <ReviewRow label="Deliver to">
                  {address.firstName} {address.lastName} · {address.street},{" "}
                  {address.city}, {address.governorate} · {address.phone}
                </ReviewRow>
                <ReviewRow label="Delivery slot">
                  {deliverySlot === "24hr-express" && "24hr express"}
                  {deliverySlot === "same-day" && "Same day"}
                  {deliverySlot === "pickup" && "Pharmacy pickup"}
                </ReviewRow>
                <ReviewRow label="Payment">
                  {paymentMethod === "card" &&
                    `Card ending ${card.number.slice(-4) || "••••"}`}
                  {paymentMethod === "cash" && "Cash on delivery"}
                  {paymentMethod === "fawry" && "Fawry"}
                </ReviewRow>
              </div>

              <div>
                <h3 className="font-semibold text-[#0F1C2E] mb-3">
                  Items ({items.length})
                </h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedSize ?? ""}`}
                      className="flex gap-3 bg-gray-50 rounded-xl p-3"
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="w-14 h-14 rounded-lg bg-white object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#0F1C2E] line-clamp-1">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#4A5A6D] mt-0.5">
                          {item.brand} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold text-[#1a3a6e] text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Nav buttons */}
          <div className="flex items-center justify-between mt-6">
            {step !== "address" ? (
              <Button variant="outline" size="lg" onClick={goBack}>
                <ChevronLeft className="w-4 h-4" />
                Back
              </Button>
            ) : (
              <Button variant="outline" size="lg" asChild>
                <Link to="/cart">
                  <ChevronLeft className="w-4 h-4" />
                  Back to cart
                </Link>
              </Button>
            )}
            <Button
              size="lg"
              onClick={goNext}
              disabled={processing}
              className="min-w-[200px]"
            >
              {processing
                ? "Processing..."
                : step === "review"
                  ? "Place order"
                  : "Continue"}
            </Button>
          </div>
        </div>

        {/* Order summary */}
        <aside className="col-span-12 lg:col-span-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 lg:sticky lg:top-[calc(72px+48px+16px)]">
            <h2 className="font-heading font-bold text-lg text-[#0F1C2E] mb-5">
              Order summary
            </h2>

            <div className="max-h-48 overflow-y-auto space-y-3 pb-3 mb-3 border-b">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize ?? ""}`}
                  className="flex gap-3"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="w-12 h-12 rounded-lg bg-gray-50 object-cover"
                  />
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-medium text-[#0F1C2E] line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-[#4A5A6D]">Qty {item.quantity}</p>
                  </div>
                  <p className="text-xs font-semibold text-[#1a3a6e]">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            {/* Promo code */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <TagIcon className="w-4 h-4 text-[#3ab3e8]" />
                <p className="text-xs font-semibold text-[#0F1C2E] uppercase tracking-wider">
                  Promo code
                </p>
              </div>
              <div className="flex gap-2">
                <Input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="WELCOME10"
                  disabled={promoApplied}
                />
                <Button
                  variant="outline-cyan"
                  size="sm"
                  disabled={promoApplied}
                  onClick={applyPromo}
                >
                  {promoApplied ? "Applied" : "Apply"}
                </Button>
              </div>
              {promoApplied && (
                <Badge variant="success" className="mt-2">
                  10% off applied
                </Badge>
              )}
            </div>

            <div className="space-y-2 text-sm border-t pt-3">
              <Row label="Subtotal" value={formatPrice(totalPrice)} />
              {promoApplied && (
                <Row
                  label="Promo (10% off)"
                  value={`- ${formatPrice(discount)}`}
                  className="text-green-600"
                />
              )}
              <Row
                label="Delivery"
                value={deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                className={deliveryFee === 0 ? "text-green-600" : ""}
              />
              <div className="flex items-center justify-between pt-3 mt-3 border-t">
                <span className="font-bold text-[#0F1C2E]">Total</span>
                <span className="font-bold text-xl text-[#1a3a6e]">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 p-3 rounded-xl bg-[#EAF2F8] text-[#1a3a6e] text-xs">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              Checkout is secured end-to-end.
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

// ─── sub-components ────────────────────────────────────────────────────────

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-[#0F1C2E] mb-1.5 uppercase tracking-wider">
        {label}
      </span>
      {children}
    </label>
  )
}

function Row({
  label,
  value,
  className,
}: {
  label: string
  value: string
  className?: string
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[#4A5A6D]">{label}</span>
      <span className={cn("font-medium text-[#0F1C2E]", className)}>
        {value}
      </span>
    </div>
  )
}

function DeliveryOption({
  active,
  onClick,
  Icon,
  title,
  description,
  price,
}: {
  active: boolean
  onClick: () => void
  Icon: typeof Clock
  title: string
  description: string
  price: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-colors",
        active
          ? "border-[#3ab3e8] bg-[#3ab3e8]/5"
          : "border-gray-100 hover:border-[#3ab3e8]/50"
      )}
    >
      <div
        className={cn(
          "w-11 h-11 rounded-full flex items-center justify-center shrink-0",
          active ? "bg-[#1a3a6e] text-white" : "bg-gray-50 text-[#1a3a6e]"
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-[#0F1C2E]">{title}</p>
        <p className="text-xs text-[#4A5A6D]">{description}</p>
      </div>
      <span className="font-semibold text-[#1a3a6e]">{price}</span>
    </button>
  )
}

function PayTile({
  active,
  onClick,
  Icon,
  label,
}: {
  active: boolean
  onClick: () => void
  Icon: typeof CreditCard
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-colors",
        active
          ? "border-[#3ab3e8] bg-[#3ab3e8]/5 text-[#1a3a6e]"
          : "border-gray-100 text-[#4A5A6D] hover:border-[#3ab3e8]/50"
      )}
    >
      <Icon className="w-6 h-6" />
      <span className="text-xs font-semibold">{label}</span>
    </button>
  )
}

function ReviewRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-4 py-2 border-b last:border-0">
      <span className="w-28 text-xs uppercase tracking-wider text-[#4A5A6D] font-semibold">
        {label}
      </span>
      <span className="flex-1 text-sm text-[#0F1C2E]">{children}</span>
    </div>
  )
}
