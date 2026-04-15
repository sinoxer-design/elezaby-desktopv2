import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  User,
  Package,
  MapPin,
  Heart,
  Settings,
  FileText,
  Users,
  LogOut,
  TrendingUp,
  Wallet,
  Award,
  Edit2,
  Plus,
  Upload,
  CheckCircle2,
  Clock,
  XCircle,
  Truck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useWishlist } from "@/features/wishlist/store"
import { useAuth, type AuthUser } from "@/features/auth/store"
import ProductGrid from "@/features/product-card/ProductGrid"
import { cn, formatPrice } from "@/lib/utils"
import {
  mockOrders,
  mockAddresses,
  mockFamily,
  mockPrescriptions,
} from "@/data/account"
import { bestSellers } from "@/data/products"
import type { Order } from "@/types"

type TabKey =
  | "dashboard"
  | "orders"
  | "addresses"
  | "wishlist"
  | "prescriptions"
  | "family"
  | "settings"

const tabs: Array<{ key: TabKey; label: string; Icon: typeof User }> = [
  { key: "dashboard", label: "Dashboard", Icon: TrendingUp },
  { key: "orders", label: "My Orders", Icon: Package },
  { key: "addresses", label: "Addresses", Icon: MapPin },
  { key: "wishlist", label: "Wishlist", Icon: Heart },
  { key: "prescriptions", label: "Prescriptions", Icon: FileText },
  { key: "family", label: "Family", Icon: Users },
  { key: "settings", label: "Settings", Icon: Settings },
]

const statusConfig: Record<Order["status"], { label: string; variant: "success" | "info" | "warning" | "default" }> = {
  delivered: { label: "Delivered", variant: "success" },
  processing: { label: "Processing", variant: "info" },
  shipped: { label: "Shipped", variant: "warning" },
  cancelled: { label: "Cancelled", variant: "default" },
}

export default function AccountPage() {
  const navigate = useNavigate()
  const params = useParams<{ tab?: string }>()
  const current = (params.tab as TabKey) ?? "dashboard"
  const wishlist = useWishlist((s) => s.items)
  const isSignedIn = useAuth((s) => s.isSignedIn)
  const user = useAuth((s) => s.user)
  const signOut = useAuth((s) => s.signOut)

  // Redirect unsigned users to the auth flow
  useEffect(() => {
    if (!isSignedIn) navigate("/auth", { replace: true })
  }, [isSignedIn, navigate])

  if (!isSignedIn || !user) return null

  return (
    <div className="main-container py-8">
      <div className="grid grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="col-span-12 lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden lg:sticky lg:top-[calc(72px+48px+16px)]">
            <div className="bg-gradient-to-br from-[#1a3a6e] to-[#2a4a7e] p-6 text-white">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mb-3 text-lg font-bold">
                {user.firstName?.[0] ?? "U"}
                {user.lastName?.[0] ?? ""}
              </div>
              <p className="font-semibold">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-white/70">{user.email}</p>
              <div className="mt-3 flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1 w-fit">
                <Award className="w-3.5 h-3.5 text-[#a5e3fb]" />
                <span className="text-xs font-semibold">
                  {(user.loyaltyPoints ?? 0).toLocaleString()} points
                </span>
              </div>
            </div>
            <nav className="p-3 space-y-1">
              {tabs.map(({ key, label, Icon }) => (
                <Link
                  key={key}
                  to={`/account${key === "dashboard" ? "" : `/${key}`}`}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    current === key
                      ? "bg-[#3ab3e8]/10 text-[#1a3a6e]"
                      : "text-[#4A5A6D] hover:bg-gray-50 hover:text-[#1a3a6e]"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                  {key === "orders" && mockOrders.length > 0 && (
                    <span className="ml-auto bg-[#3ab3e8] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {mockOrders.length}
                    </span>
                  )}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  signOut()
                  navigate("/")
                }}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 w-full mt-2 border-t border-gray-100 pt-4"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="col-span-12 lg:col-span-9">
          {current === "dashboard" && <DashboardTab user={user} />}
          {current === "orders" && <OrdersTab />}
          {current === "addresses" && <AddressesTab />}
          {current === "wishlist" && <WishlistTab items={wishlist} />}
          {current === "prescriptions" && <PrescriptionsTab />}
          {current === "family" && <FamilyTab />}
          {current === "settings" && <SettingsTab user={user} />}
        </div>
      </div>
    </div>
  )
}

// ─── Tabs ───────────────────────────────────────────────────────────────────

function DashboardTab({ user }: { user: AuthUser }) {
  const totalSpent = mockOrders.reduce((s, o) => s + o.total, 0)
  const delivered = mockOrders.filter((o) => o.status === "delivered").length

  const stats = [
    {
      label: "Total orders",
      value: mockOrders.length.toString(),
      Icon: Package,
      tint: "bg-[#3ab3e8]/10 text-[#3ab3e8]",
    },
    {
      label: "Delivered",
      value: delivered.toString(),
      Icon: CheckCircle2,
      tint: "bg-green-50 text-green-600",
    },
    {
      label: "Total spent",
      value: formatPrice(totalSpent),
      Icon: Wallet,
      tint: "bg-[#1a3a6e]/10 text-[#1a3a6e]",
    },
    {
      label: "Loyalty points",
      value: (user.loyaltyPoints ?? 0).toLocaleString(),
      Icon: Award,
      tint: "bg-amber-50 text-amber-600",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[#0F1C2E]">
          Welcome back, {user.firstName}
        </h1>
        <p className="text-sm text-[#4A5A6D] mt-1">
          Here's a quick overview of your recent activity.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, Icon, tint }) => (
          <div
            key={label}
            className="bg-white rounded-2xl border border-gray-100 p-5"
          >
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mb-3", tint)}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-xl font-bold text-[#0F1C2E]">{value}</p>
            <p className="text-xs text-[#4A5A6D] mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-bold text-[#0F1C2E]">Recent orders</h2>
          <Link
            to="/account/orders"
            className="text-sm font-semibold text-[#3ab3e8] hover:text-[#1a3a6e]"
          >
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {mockOrders.slice(0, 3).map((o) => (
            <div
              key={o.id}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50"
            >
              <div className="w-10 h-10 rounded-full bg-[#EAF2F8] flex items-center justify-center">
                <Package className="w-4 h-4 text-[#1a3a6e]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#0F1C2E] text-sm">{o.id}</p>
                <p className="text-xs text-[#4A5A6D]">
                  {new Date(o.date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  · {o.items.length} items
                </p>
              </div>
              <Badge variant={statusConfig[o.status].variant}>
                {statusConfig[o.status].label}
              </Badge>
              <p className="font-bold text-[#1a3a6e] w-24 text-right">
                {formatPrice(o.total)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended */}
      <div>
        <h2 className="font-heading font-bold text-[#0F1C2E] mb-4">
          Recommended for you
        </h2>
        <ProductGrid products={bestSellers.slice(0, 4)} columns={4} compact />
      </div>
    </div>
  )
}

function OrdersTab() {
  const [selectedId, setSelectedId] = useState(mockOrders[0]?.id)
  const selected = mockOrders.find((o) => o.id === selectedId)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      {/* Order list */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-heading font-bold text-[#0F1C2E]">My orders</h2>
          <p className="text-xs text-[#4A5A6D] mt-0.5">{mockOrders.length} total</p>
        </div>
        <div className="divide-y divide-gray-100">
          {mockOrders.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelectedId(o.id)}
              className={cn(
                "w-full text-left p-4 transition-colors",
                selectedId === o.id
                  ? "bg-[#3ab3e8]/5 border-l-2 border-[#3ab3e8]"
                  : "hover:bg-gray-50 border-l-2 border-transparent"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold text-[#0F1C2E] text-sm">{o.id}</p>
                <Badge variant={statusConfig[o.status].variant}>
                  {statusConfig[o.status].label}
                </Badge>
              </div>
              <p className="text-xs text-[#4A5A6D]">
                {new Date(o.date).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
              <p className="text-sm font-bold text-[#1a3a6e] mt-2">
                {formatPrice(o.total)}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Order detail */}
      <div className="lg:col-span-3">
        {selected ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="font-heading text-lg font-bold text-[#0F1C2E]">
                  Order {selected.id}
                </h3>
                <p className="text-xs text-[#4A5A6D]">
                  Placed on{" "}
                  {new Date(selected.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <Badge variant={statusConfig[selected.status].variant}>
                {statusConfig[selected.status].label}
              </Badge>
            </div>

            <h4 className="text-xs font-semibold text-[#0F1C2E] mb-3 uppercase tracking-wider">
              Items ({selected.items.length})
            </h4>
            <div className="space-y-3 mb-6">
              {selected.items.map((it, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50"
                >
                  <div className="w-12 h-12 rounded-lg bg-white border border-gray-100" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-[#0F1C2E] line-clamp-1">
                      {it.name}
                    </p>
                    <p className="text-xs text-[#4A5A6D]">Qty {it.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#1a3a6e]">
                    {formatPrice(it.price * it.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-[#4A5A6D] text-sm">Total</span>
              <span className="font-bold text-xl text-[#1a3a6e]">
                {formatPrice(selected.total)}
              </span>
            </div>

            <div className="flex items-center gap-2 mt-5">
              {selected.status === "shipped" && (
                <Button variant="default" size="sm" className="flex-1">
                  <Truck className="w-4 h-4" />
                  Track package
                </Button>
              )}
              {selected.status === "delivered" && (
                <Button variant="default" size="sm" className="flex-1">
                  Reorder
                </Button>
              )}
              <Button variant="outline" size="sm">
                Download invoice
              </Button>
              {selected.status === "processing" && (
                <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                  Cancel
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-[#4A5A6D]">
            Select an order to view details.
          </div>
        )}
      </div>
    </div>
  )
}

function AddressesTab() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading text-2xl font-bold text-[#0F1C2E]">
          Saved addresses
        </h2>
        <Button size="sm">
          <Plus className="w-4 h-4" />
          Add new
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockAddresses.map((addr) => (
          <div
            key={addr.id}
            className="relative bg-gray-50 rounded-xl p-5 border border-gray-100"
          >
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="soft">{addr.type}</Badge>
              {addr.isDefault && (
                <Badge variant="success">Default</Badge>
              )}
              <button
                type="button"
                className="ml-auto text-gray-400 hover:text-[#1a3a6e]"
                aria-label="Edit address"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
            <p className="font-semibold text-[#0F1C2E]">{addr.name}</p>
            <p className="text-sm text-[#4A5A6D] mt-0.5">{addr.phone}</p>
            <p className="text-sm text-[#4A5A6D] mt-2">{addr.address}</p>
            <p className="text-sm text-[#4A5A6D]">
              {addr.city}, {addr.governorate}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function WishlistTab({ items }: { items: ReturnType<typeof useWishlist.getState>["items"] }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="font-heading text-2xl font-bold text-[#0F1C2E] mb-6">
        Wishlist ({items.length})
      </h2>
      {items.length === 0 ? (
        <div className="py-12 text-center">
          <Heart className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <p className="text-[#4A5A6D] mb-4">Your wishlist is empty.</p>
          <Button asChild>
            <Link to="/">Discover products</Link>
          </Button>
        </div>
      ) : (
        <ProductGrid products={items} columns={3} compact />
      )}
    </div>
  )
}

function PrescriptionsTab() {
  return (
    <div className="space-y-5">
      {/* Upload zone */}
      <div className="bg-white rounded-2xl border-2 border-dashed border-[#3ab3e8]/30 p-8 text-center hover:bg-[#3ab3e8]/5 cursor-pointer transition-colors">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#3ab3e8]/10 flex items-center justify-center mb-3">
          <Upload className="w-6 h-6 text-[#3ab3e8]" />
        </div>
        <p className="font-semibold text-[#0F1C2E]">
          Upload a new prescription
        </p>
        <p className="text-xs text-[#4A5A6D] mt-1">
          Drag & drop an image or PDF — our pharmacists will respond within 1 hour.
        </p>
        <Button variant="outline-cyan" size="sm" className="mt-4">
          Choose file
        </Button>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-4">
          Your prescriptions
        </h2>
        <div className="space-y-3">
          {mockPrescriptions.map((p) => (
            <div
              key={p.id}
              className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"
            >
              <div className="w-10 h-10 rounded-full bg-[#EAF2F8] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-[#1a3a6e]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-[#0F1C2E] text-sm">
                    {p.title}
                  </p>
                  {p.status === "pending" && (
                    <Badge variant="info">
                      <Clock className="w-3 h-3" />
                      Pending
                    </Badge>
                  )}
                  {p.status === "reviewed" && (
                    <Badge variant="warning">Reviewed</Badge>
                  )}
                  {p.status === "filled" && (
                    <Badge variant="success">
                      <CheckCircle2 className="w-3 h-3" />
                      Filled
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-[#4A5A6D] mt-0.5">
                  {p.doctor} · Uploaded{" "}
                  {new Date(p.uploadedAt).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
                {p.notes && (
                  <p className="text-xs text-[#4A5A6D] mt-2 italic">
                    {p.notes}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FamilyTab() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#0F1C2E]">
            Family profiles
          </h2>
          <p className="text-sm text-[#4A5A6D] mt-1">
            Manage profiles for dependents — get tailored product recommendations.
          </p>
        </div>
        <Button size="sm">
          <Plus className="w-4 h-4" />
          Add member
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockFamily.map((m) => (
          <div
            key={m.id}
            className="bg-gray-50 rounded-xl p-5 border border-gray-100 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1a3a6e] to-[#3ab3e8] mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl">
              {m.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <p className="font-semibold text-[#0F1C2E]">{m.name}</p>
            <Badge variant="soft" className="mt-1">
              {m.relation}
            </Badge>
            <p className="text-xs text-[#4A5A6D] mt-2">
              Born{" "}
              {new Date(m.dob).toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsTab({ user }: { user: AuthUser }) {
  const [emailNotifs, setEmailNotifs] = useState(user.notifyEmail ?? true)
  const [smsNotifs, setSmsNotifs] = useState(user.notifySms ?? true)
  const [twoFactor, setTwoFactor] = useState(false)

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-5">
          Personal information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SettingField label="First name" value={user.firstName} />
          <SettingField label="Last name" value={user.lastName} />
          <SettingField label="Email" value={user.email} />
          <SettingField label="Phone" value={user.phone ?? "Not set"} />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-heading text-xl font-bold text-[#0F1C2E] mb-5">
          Notifications & security
        </h2>
        <ToggleRow
          label="Email notifications"
          description="Order updates, price alerts, and exclusive offers"
          checked={emailNotifs}
          onChange={setEmailNotifs}
        />
        <ToggleRow
          label="SMS notifications"
          description="Critical order updates via text message"
          checked={smsNotifs}
          onChange={setSmsNotifs}
        />
        <ToggleRow
          label="Two-factor authentication"
          description="Add an extra layer of security to your account"
          checked={twoFactor}
          onChange={setTwoFactor}
        />
      </div>

      <div className="bg-white rounded-2xl border border-red-200 p-6">
        <h2 className="font-heading text-xl font-bold text-red-600 mb-1">
          Danger zone
        </h2>
        <p className="text-sm text-[#4A5A6D] mb-4">
          Delete your account permanently. This action cannot be undone.
        </p>
        <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
          <XCircle className="w-4 h-4" />
          Delete account
        </Button>
      </div>
    </div>
  )
}

function SettingField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold text-[#4A5A6D] mb-1.5 uppercase tracking-wider">
        {label}
      </p>
      <Input value={value} readOnly className="bg-gray-50" />
    </div>
  )
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
      <div>
        <p className="font-semibold text-[#0F1C2E] text-sm">{label}</p>
        <p className="text-xs text-[#4A5A6D] mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        role="switch"
        aria-checked={checked}
        className={cn(
          "relative w-11 h-6 rounded-full transition-colors shrink-0 ml-4",
          checked ? "bg-[#3ab3e8]" : "bg-gray-200"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform",
            checked && "translate-x-5"
          )}
        />
      </button>
    </div>
  )
}
