import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function CheckoutPage() {
  return (
    <div className="main-container py-12">
      <h1 className="font-heading text-3xl font-bold text-[#0F1C2E]">Checkout</h1>
      <p className="text-[#4A5A6D] mt-2 mb-8">
        Full 4-step checkout (Address → Delivery → Payment → Review) ships in Phase 7.
      </p>
      <Button asChild>
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  )
}
