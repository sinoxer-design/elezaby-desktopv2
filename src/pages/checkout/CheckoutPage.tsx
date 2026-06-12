import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Check,
  ChevronLeft,
  CreditCard,
  Lock,
  Clock,
  Zap,
  DoorOpen,
  BellOff,
  Phone,
  Tag as TagIcon,
  ShieldCheck,
  Banknote,
  ShieldQuestion,
  Link as LinkIcon,
  Wallet,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useCart, useCartItems } from "@/features/cart/store"
import { formatPrice, cn } from "@/lib/utils"
import CheckoutUpsell from "@/features/recommendations/CheckoutUpsell"
import { checkoutExtras } from "@/features/recommendations/logic"

type Step = "address" | "delivery" | "payment" | "review" | "confirmed"

const steps: Array<{ key: Step; label: string }> = [
  { key: "address", label: "Address" },
  { key: "delivery", label: "Delivery" },
  { key: "payment", label: "Payment" },
  { key: "review", label: "Review" },
]

type DeliveryWindow = "next" | "schedule"
type DeliveryPreference = "leave-at-door" | "no-bell" | null
type PaymentMethod = "cod" | "card" | "visa-on-delivery" | "payment-link" | "saved-card"

export default function CheckoutPage() {
  const navigate = useNavigate()
  const items = useCartItems()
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
  const [deliveryWindow, setDeliveryWindow] = useState<DeliveryWindow>("next")
  const [scheduledDate, setScheduledDate] = useState("")
  const [scheduledSlot, setScheduledSlot] = useState("")
  const [preference, setPreference] = useState<DeliveryPreference>(null)
  const [requestCall, setRequestCall] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod")
  const [card, setCard] = useState({ number: "", holder: "", expiry: "", cvv: "" })
  const [promo, setPromo] = useState("")
  const [promoApplied, setPromoApplied] = useState(false)
  const [processing, setProcessing] = useState(false)

  const discount = promoApplied ? Math.round(totalPrice * 0.1) : 0
  const freeDelivery = totalPrice >= 300
  const deliveryFee = freeDelivery ? 0 : 40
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
      <div className="bg-ivory min-h-screen">
        <div className="main-container py-24 max-md:py-12 text-center">
          <span className="ornament-divider mb-6">Checkout</span>
          <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy mb-3">
            Your cart is empty
          </h1>
          <p className="font-serif italic text-lg text-elezaby-taupe mb-8">
            Add a few essentials before checking out.
          </p>
          <Button asChild size="xl">
            <Link to="/">Continue shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (step === "confirmed") {
    return (
      <div className="bg-ivory min-h-screen">
        <div className="main-container py-24 max-md:py-12 text-center">
          <div className="w-20 h-20 rounded-full bg-elezaby-gold mx-auto flex items-center justify-center mb-6 shadow-gold">
            <Check className="w-10 h-10 text-elezaby-navy" />
          </div>
          <span className="ornament-divider mb-4">Confirmed</span>
          <h1 className="font-heading text-4xl lg:text-5xl max-md:text-2xl font-semibold text-elezaby-navy mb-3">
            Thank you for your order
          </h1>
          <p className="text-elezaby-taupe mb-1">
            Your order{" "}
            <strong className="text-elezaby-navy font-heading">
              #EZB-784321
            </strong>{" "}
            is being prepared.
          </p>
          <p className="font-serif italic text-elezaby-taupe mb-10">
            A confirmation has been sent to{" "}
            <strong>{address.email || "your email"}</strong>.
          </p>
          <div className="flex justify-center gap-3 max-md:flex-col">
            <Button asChild size="xl">
              <Link to="/account/orders">View my orders</Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link to="/">Continue shopping</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-ivory min-h-screen">
      <div className="main-container py-10 lg:py-14">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-sm text-elezaby-taupe hover:text-elezaby-navy mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to cart
        </button>

        <header className="mb-10">
          <span className="eyebrow text-elezaby-gold mb-3 block">
            Step {currentStepIndex + 1} of {steps.length}
          </span>
          <h1 className="font-heading text-4xl lg:text-5xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
            Checkout
          </h1>
        </header>

        {/* Stepper */}
        <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-7 max-md:p-4 mb-8">
          <div className="flex items-center justify-between">
            {steps.map((s, i) => {
              const done = i < currentStepIndex
              const active = i === currentStepIndex
              return (
                <div key={s.key} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "w-11 h-11 max-md:w-9 max-md:h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors border-2",
                        done && "bg-elezaby-gold border-elezaby-gold text-elezaby-navy",
                        active &&
                          "bg-elezaby-navy border-elezaby-navy text-ivory",
                        !done &&
                          !active &&
                          "bg-white border-elezaby-sand text-elezaby-taupe"
                      )}
                    >
                      {done ? <Check className="w-5 h-5" /> : i + 1}
                    </div>
                    <p
                      className={cn(
                        "mt-2 text-[11px] max-md:text-[10px] font-semibold uppercase tracking-[0.18em] max-md:tracking-[0.12em]",
                        active
                          ? "text-elezaby-navy"
                          : done
                            ? "text-elezaby-gold"
                            : "text-elezaby-taupe"
                      )}
                    >
                      {s.label}
                    </p>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={cn(
                        "flex-1 h-px mx-3 mb-5 max-md:mx-1.5 max-md:mb-4",
                        done ? "bg-elezaby-gold" : "bg-elezaby-sand"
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
              <section className="bg-white rounded-3xl border border-elezaby-sand shadow-premium p-8 max-md:p-5">
                <span className="eyebrow text-elezaby-gold mb-3 block">
                  Address
                </span>
                <h2 className="font-heading text-2xl font-semibold text-elezaby-navy mb-2">
                  Shipping address
                </h2>
                <p className="font-serif italic text-elezaby-taupe mb-7">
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
                      className="w-full h-10 px-3 rounded-full border border-elezaby-sand bg-white text-sm text-elezaby-navy focus:outline-none focus:border-elezaby-gold transition-colors"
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

            {/* Step 2: Delivery Time + Preferences */}
            {step === "delivery" && (
              <div className="space-y-5">
                {/* Delivery Time */}
                <section className="bg-white rounded-3xl border border-elezaby-sand shadow-premium p-8 max-md:p-5">
                  <header className="flex items-center gap-4 mb-6">
                    <IconTile Icon={Clock} />
                    <div>
                      <span className="eyebrow text-elezaby-gold block">
                        Step 2
                      </span>
                      <h2 className="font-heading text-2xl font-semibold text-elezaby-navy">
                        Delivery Time
                      </h2>
                    </div>
                  </header>

                  <div className="grid grid-cols-2 max-md:grid-cols-1 gap-4">
                    <TimeTile
                      active={deliveryWindow === "next"}
                      onClick={() => setDeliveryWindow("next")}
                      Icon={Zap}
                      title="Next Available"
                      subtitle="1:00 – 3:00 PM"
                    />
                    <TimeTile
                      active={deliveryWindow === "schedule"}
                      onClick={() => setDeliveryWindow("schedule")}
                      Icon={Clock}
                      title="Schedule Later"
                      subtitle={
                        scheduledDate && scheduledSlot
                          ? `${scheduledDate} · ${scheduledSlot}`
                          : "Pick a date & slot"
                      }
                    />
                  </div>

                  {deliveryWindow === "schedule" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-elezaby-sand">
                      <Field label="Date">
                        <Input
                          type="date"
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                        />
                      </Field>
                      <Field label="Time slot">
                        <select
                          value={scheduledSlot}
                          onChange={(e) => setScheduledSlot(e.target.value)}
                          className="w-full h-10 px-3 rounded-full border border-elezaby-sand bg-white text-sm text-elezaby-navy focus:outline-none focus:border-elezaby-gold transition-colors"
                        >
                          <option value="">Select a slot</option>
                          <option>9:00 – 11:00 AM</option>
                          <option>11:00 AM – 1:00 PM</option>
                          <option>1:00 – 3:00 PM</option>
                          <option>3:00 – 5:00 PM</option>
                          <option>5:00 – 7:00 PM</option>
                          <option>7:00 – 9:00 PM</option>
                        </select>
                      </Field>
                    </div>
                  )}
                </section>

                {/* Delivery Preferences */}
                <section className="bg-white rounded-3xl border border-elezaby-sand shadow-premium p-8 max-md:p-5">
                  <header className="flex items-center gap-4 mb-6">
                    <IconTile Icon={DoorOpen} />
                    <div>
                      <span className="eyebrow text-elezaby-gold block">
                        Optional
                      </span>
                      <h2 className="font-heading text-2xl font-semibold text-elezaby-navy">
                        Delivery Preferences
                      </h2>
                    </div>
                  </header>

                  <div className="grid grid-cols-2 max-md:grid-cols-1 gap-3">
                    <PrefChip
                      active={preference === "leave-at-door"}
                      onClick={() =>
                        setPreference(
                          preference === "leave-at-door"
                            ? null
                            : "leave-at-door"
                        )
                      }
                      Icon={DoorOpen}
                      label="Leave at the door"
                    />
                    <PrefChip
                      active={preference === "no-bell"}
                      onClick={() =>
                        setPreference(
                          preference === "no-bell" ? null : "no-bell"
                        )
                      }
                      Icon={BellOff}
                      label="Do not ring the bell"
                    />
                  </div>

                  <label className="mt-5 flex items-center gap-3 cursor-pointer select-none p-3 rounded-2xl bg-ivory border border-elezaby-sand hover:border-elezaby-gold transition-colors">
                    <input
                      type="checkbox"
                      checked={requestCall}
                      onChange={(e) => setRequestCall(e.target.checked)}
                      className="w-4 h-4 rounded accent-elezaby-navy"
                    />
                    <Phone className="w-4 h-4 text-elezaby-gold" />
                    <span className="text-sm text-elezaby-navy">
                      Request a call before delivery
                    </span>
                  </label>
                </section>
              </div>
            )}

            {/* Step 3: Payment Method */}
            {step === "payment" && (
              <section className="bg-white rounded-3xl border border-elezaby-sand shadow-premium p-8 max-md:p-5">
                <header className="flex items-center gap-4 mb-6">
                  <IconTile Icon={CreditCard} />
                  <div>
                    <span className="eyebrow text-elezaby-gold block">
                      Step 3
                    </span>
                    <h2 className="font-heading text-2xl font-semibold text-elezaby-navy">
                      Payment Method
                    </h2>
                  </div>
                </header>

                <div className="space-y-3">
                  <PayRow
                    active={paymentMethod === "cod"}
                    onClick={() => setPaymentMethod("cod")}
                    Icon={Banknote}
                    title="Cash on Delivery"
                  />
                  <PayRow
                    active={paymentMethod === "card"}
                    onClick={() => setPaymentMethod("card")}
                    Icon={CreditCard}
                    title="Credit / Debit Card"
                  />
                  <PayRow
                    active={paymentMethod === "visa-on-delivery"}
                    onClick={() => setPaymentMethod("visa-on-delivery")}
                    Icon={ShieldQuestion}
                    title="Visa on Delivery"
                    subtitle="Pay with card when your order arrives"
                  />
                  <PayRow
                    active={paymentMethod === "payment-link"}
                    onClick={() => setPaymentMethod("payment-link")}
                    Icon={LinkIcon}
                    title="Payment Link"
                    subtitle="Receive a payment link via SMS"
                  />
                  <PayRow
                    active={paymentMethod === "saved-card"}
                    onClick={() => setPaymentMethod("saved-card")}
                    Icon={Wallet}
                    title="Saved Card"
                  />
                </div>

                {paymentMethod === "card" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7 pt-7 border-t border-elezaby-sand">
                    <div className="sm:col-span-2">
                      <Field label="Card number">
                        <div className="relative">
                          <CreditCard className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-elezaby-gold pointer-events-none" />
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
                        <Lock className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-elezaby-gold pointer-events-none" />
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
              </section>
            )}

            {/* Step 4: Review */}
            {step === "review" && (
              <section className="bg-white rounded-3xl border border-elezaby-sand shadow-premium p-8 max-md:p-5 space-y-7">
                <div>
                  <span className="eyebrow text-elezaby-gold mb-3 block">
                    Final touches
                  </span>
                  <h2 className="font-heading text-2xl font-semibold text-elezaby-navy mb-5">
                    Review your order
                  </h2>

                  <ReviewRow label="Deliver to">
                    {address.firstName} {address.lastName} · {address.street},{" "}
                    {address.city}, {address.governorate} · {address.phone}
                  </ReviewRow>
                  <ReviewRow label="Delivery time">
                    {deliveryWindow === "next"
                      ? "Next Available · 1:00 – 3:00 PM"
                      : scheduledDate && scheduledSlot
                        ? `Scheduled · ${scheduledDate} · ${scheduledSlot}`
                        : "Scheduled (slot not set)"}
                  </ReviewRow>
                  {(preference || requestCall) && (
                    <ReviewRow label="Preferences">
                      {[
                        preference === "leave-at-door" && "Leave at the door",
                        preference === "no-bell" && "Do not ring the bell",
                        requestCall && "Request a call before delivery",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </ReviewRow>
                  )}
                  <ReviewRow label="Payment">
                    {paymentMethod === "cod" && "Cash on Delivery"}
                    {paymentMethod === "card" &&
                      `Card ending ${card.number.slice(-4) || "••••"}`}
                    {paymentMethod === "visa-on-delivery" && "Visa on Delivery"}
                    {paymentMethod === "payment-link" && "Payment Link"}
                    {paymentMethod === "saved-card" && "Saved Card"}
                  </ReviewRow>
                </div>

                <div>
                  <h3 className="eyebrow text-elezaby-gold mb-3">
                    Items ({items.length})
                  </h3>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={`${item.id}-${item.selectedSize ?? ""}`}
                        className="flex gap-3 bg-ivory rounded-2xl p-3 border border-elezaby-sand"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-xl bg-elezaby-sand object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-heading font-semibold text-elezaby-navy line-clamp-1">
                            {item.name}
                          </p>
                          <p className="text-xs text-elezaby-taupe mt-0.5">
                            {item.brand} · Qty {item.quantity}
                          </p>
                        </div>
                        <p className="font-serif italic text-elezaby-navy text-base">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {step === "review" && (
              <div className="mt-5">
                <CheckoutUpsell
                  products={checkoutExtras(new Set(items.map((i) => i.id)), 4)}
                />
              </div>
            )}

            {/* Nav buttons */}
            <div className="flex items-center justify-between mt-7 max-md:flex-col max-md:items-stretch max-md:gap-3">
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
                className="min-w-[220px] max-md:w-full bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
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
            <div className="bg-elezaby-sand rounded-3xl p-6 lg:sticky lg:top-[calc(72px+48px+16px)]">
              <div className="bg-white rounded-2xl border border-elezaby-sand p-6 shadow-card">
                <span className="eyebrow text-elezaby-gold mb-2 block">
                  Order summary
                </span>
                <h2 className="font-heading text-xl font-semibold text-elezaby-navy mb-5">
                  Your selection
                </h2>

                <div className="max-h-48 overflow-y-auto space-y-3 pb-4 mb-4 border-b border-elezaby-sand">
                  {items.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedSize ?? ""}`}
                      className="flex gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl bg-elezaby-sand object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 text-xs">
                        <p className="font-medium text-elezaby-navy line-clamp-1">
                          {item.name}
                        </p>
                        <p className="text-elezaby-taupe">Qty {item.quantity}</p>
                      </div>
                      <p className="text-xs font-semibold text-elezaby-navy">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Promo code */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-2">
                    <TagIcon className="w-3.5 h-3.5 text-elezaby-gold" />
                    <p className="eyebrow text-elezaby-gold">Promo code</p>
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
                      className="max-md:h-10"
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

                <div className="space-y-2 text-sm border-t border-elezaby-sand pt-4">
                  <Row label="Subtotal" value={formatPrice(totalPrice)} />
                  {promoApplied && (
                    <Row
                      label="Promo (10% off)"
                      value={`- ${formatPrice(discount)}`}
                      className="text-elezaby-gold"
                    />
                  )}
                  <Row
                    label="Delivery"
                    value={
                      deliveryFee === 0 ? "Complimentary" : formatPrice(deliveryFee)
                    }
                    className={deliveryFee === 0 ? "text-elezaby-gold" : ""}
                  />
                  <div className="flex items-baseline justify-between pt-3 mt-3 border-t border-elezaby-sand">
                    <span className="font-heading font-semibold text-elezaby-navy">
                      Total
                    </span>
                    <span className="font-serif italic text-2xl text-elezaby-navy">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-5 p-3 rounded-2xl bg-ivory border border-elezaby-sand text-elezaby-navy text-xs">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-elezaby-gold" />
                  Checkout is secured end-to-end.
                </div>
              </div>
            </div>
          </aside>
        </div>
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
      <span className="eyebrow text-elezaby-gold mb-2 block">{label}</span>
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
      <span className="text-elezaby-taupe">{label}</span>
      <span className={cn("font-medium text-elezaby-navy", className)}>
        {value}
      </span>
    </div>
  )
}

function IconTile({ Icon }: { Icon: typeof Clock }) {
  return (
    <div className="w-11 h-11 rounded-2xl bg-elezaby-navy text-ivory flex items-center justify-center shrink-0">
      <Icon className="w-5 h-5" />
    </div>
  )
}

function TimeTile({
  active,
  onClick,
  Icon,
  title,
  subtitle,
}: {
  active: boolean
  onClick: () => void
  Icon: typeof Clock
  title: string
  subtitle: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-1 px-5 py-4 rounded-2xl border-2 text-left transition-colors",
        active
          ? "border-elezaby-gold bg-ivory text-elezaby-navy shadow-card"
          : "border-elezaby-sand text-elezaby-taupe hover:border-elezaby-gold/50 hover:text-elezaby-navy"
      )}
    >
      <span className="flex items-center gap-2 font-heading font-semibold text-base">
        <Icon className="w-4 h-4 text-elezaby-gold" />
        {title}
      </span>
      <span className="text-xs">{subtitle}</span>
    </button>
  )
}

function PrefChip({
  active,
  onClick,
  Icon,
  label,
}: {
  active: boolean
  onClick: () => void
  Icon: typeof DoorOpen
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-2 h-12 px-4 rounded-full border-2 text-sm font-medium transition-colors",
        active
          ? "border-elezaby-gold bg-ivory text-elezaby-navy"
          : "border-elezaby-sand text-elezaby-taupe hover:border-elezaby-gold/50 hover:text-elezaby-navy"
      )}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  )
}

function PayRow({
  active,
  onClick,
  Icon,
  title,
  subtitle,
}: {
  active: boolean
  onClick: () => void
  Icon: typeof CreditCard
  title: string
  subtitle?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-colors",
        active
          ? "border-elezaby-gold bg-ivory shadow-card"
          : "border-elezaby-sand hover:border-elezaby-gold/50"
      )}
    >
      <div
        className={cn(
          "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0",
          active
            ? "bg-elezaby-navy text-ivory"
            : "bg-elezaby-sand text-elezaby-navy"
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <p className="font-heading font-semibold text-elezaby-navy">{title}</p>
        {subtitle && (
          <p className="text-xs text-elezaby-taupe mt-0.5">{subtitle}</p>
        )}
      </div>
      <span
        className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors",
          active
            ? "bg-elezaby-gold text-elezaby-navy"
            : "border-2 border-elezaby-sand"
        )}
      >
        {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
      </span>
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
    <div className="flex gap-4 py-3 border-b border-elezaby-sand last:border-0">
      <span className="w-28 eyebrow text-elezaby-gold pt-0.5">{label}</span>
      <span className="flex-1 text-sm text-elezaby-navy">{children}</span>
    </div>
  )
}
