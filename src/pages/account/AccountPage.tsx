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
import { useWishlistItems } from "@/features/wishlist/store"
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
import type { Order, Product } from "@/types"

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

const statusConfig: Record<
  Order["status"],
  { label: string; variant: "success" | "info" | "warning" | "default" }
> = {
  delivered: { label: "Delivered", variant: "success" },
  processing: { label: "Processing", variant: "info" },
  shipped: { label: "Shipped", variant: "warning" },
  cancelled: { label: "Cancelled", variant: "default" },
}

const statusBadgeClass: Record<Order["status"], string> = {
  delivered: "bg-elezaby-gold/15 text-elezaby-gold-dark border border-elezaby-gold/40",
  processing: "bg-elezaby-navy/10 text-elezaby-navy border border-elezaby-navy/20",
  shipped: "bg-gold-100 text-elezaby-gold-dark border border-gold-200",
  cancelled: "bg-elezaby-sand text-elezaby-taupe border border-elezaby-sand-hover",
}

function StatusBadge({ status }: { status: Order["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em]",
        statusBadgeClass[status]
      )}
    >
      {statusConfig[status].label}
    </span>
  )
}

export default function AccountPage() {
  const navigate = useNavigate()
  const params = useParams<{ tab?: string }>()
  const current = (params.tab as TabKey) ?? "dashboard"
  const wishlist = useWishlistItems()
  const isSignedIn = useAuth((s) => s.isSignedIn)
  const user = useAuth((s) => s.user)
  const signOut = useAuth((s) => s.signOut)

  // Redirect unsigned users to the auth flow
  useEffect(() => {
    if (!isSignedIn) navigate("/auth", { replace: true })
  }, [isSignedIn, navigate])

  if (!isSignedIn || !user) return null

  return (
    <div className="bg-ivory min-h-screen">
      <div className="main-container py-10 max-md:py-6 lg:py-14">
        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="col-span-12 lg:col-span-3">
            <div className="rounded-3xl overflow-hidden shadow-premium lg:sticky lg:top-[calc(72px+48px+16px)]">
              <div className="bg-elezaby-navy p-7 text-ivory relative overflow-hidden">
                <div
                  aria-hidden
                  className="absolute inset-0 pattern-arabesque opacity-25"
                />
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-elezaby-gold flex items-center justify-center mb-4 text-elezaby-navy font-heading font-semibold text-xl">
                    {user.firstName?.[0] ?? "U"}
                    {user.lastName?.[0] ?? ""}
                  </div>
                  <span className="eyebrow text-elezaby-gold block mb-1">
                    Member since 2026
                  </span>
                  <p className="font-heading text-lg font-semibold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-ivory/60 mt-0.5">{user.email}</p>
                </div>
              </div>
              <nav className="bg-elezaby-navy py-3 px-3 space-y-0.5 max-md:flex max-md:flex-row max-md:items-center max-md:gap-2 max-md:space-y-0 max-md:overflow-x-auto scrollbar-none">
                {tabs.map(({ key, label, Icon }) => {
                  const active = current === key
                  return (
                    <Link
                      key={key}
                      to={`/account${key === "dashboard" ? "" : `/${key}`}`}
                      className={cn(
                        "relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors max-md:shrink-0 max-md:whitespace-nowrap max-md:rounded-full",
                        active
                          ? "bg-ivory/5 text-ivory"
                          : "text-ivory/70 hover:text-ivory hover:bg-ivory/5"
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-elezaby-gold rounded-full max-md:hidden" />
                      )}
                      <Icon
                        className={cn(
                          "w-4 h-4",
                          active ? "text-elezaby-gold" : ""
                        )}
                      />
                      {label}
                      {key === "orders" && mockOrders.length > 0 && (
                        <span className="ms-auto bg-elezaby-gold text-elezaby-navy text-[10px] px-2 py-0.5 rounded-full font-bold">
                          {mockOrders.length}
                        </span>
                      )}
                    </Link>
                  )
                })}
                <button
                  type="button"
                  onClick={() => {
                    signOut()
                    navigate("/")
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-ivory/60 hover:text-ivory hover:bg-ivory/5 w-full mt-2 border-t border-ivory/10 pt-4 max-md:w-auto max-md:shrink-0 max-md:mt-0 max-md:border-t-0 max-md:pt-2.5 max-md:whitespace-nowrap max-md:rounded-full"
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
    </div>
  )
}

// ─── Tabs ───────────────────────────────────────────────────────────────────

function DashboardTab({ user }: { user: AuthUser }) {
  const totalSpent = mockOrders.reduce((s, o) => s + o.total, 0)
  const delivered = mockOrders.filter((o) => o.status === "delivered").length
  const processing = mockOrders.filter((o) => o.status === "processing").length

  const stats = [
    {
      label: "Total orders",
      value: mockOrders.length.toString(),
      Icon: Package,
    },
    {
      label: "Delivered",
      value: delivered.toString(),
      Icon: CheckCircle2,
    },
    {
      label: "In progress",
      value: processing.toString(),
      Icon: Clock,
    },
    {
      label: "Total spent",
      value: formatPrice(totalSpent),
      Icon: Wallet,
    },
  ]

  return (
    <div className="space-y-7">
      <header>
        <span className="eyebrow text-elezaby-gold mb-3 block">Dashboard</span>
        <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
          Welcome back, {user.firstName}
        </h1>
        <p className="font-serif italic text-lg text-elezaby-taupe mt-2">
          A glance at your recent activity.
        </p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, Icon }) => (
          <div
            key={label}
            className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-5"
          >
            <div className="w-10 h-10 rounded-full bg-elezaby-sand flex items-center justify-center mb-4">
              <Icon className="w-5 h-5 text-elezaby-navy" />
            </div>
            <p className="font-heading text-2xl font-semibold text-elezaby-navy">
              {value}
            </p>
            <p className="eyebrow text-elezaby-gold mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-7">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="eyebrow text-elezaby-gold block">History</span>
            <h2 className="font-heading text-2xl font-semibold text-elezaby-navy">
              Recent orders
            </h2>
          </div>
          <Link
            to="/account/orders"
            className="text-sm font-semibold text-elezaby-navy gold-underline"
          >
            View all
          </Link>
        </div>
        <div className="divide-y divide-elezaby-sand">
          {mockOrders.slice(0, 3).map((o) => (
            <div
              key={o.id}
              className="flex items-center gap-4 py-4 first:pt-0 last:pb-0 max-md:flex-wrap"
            >
              <div className="w-11 h-11 rounded-full bg-elezaby-sand flex items-center justify-center">
                <Package className="w-4 h-4 text-elezaby-navy" />
              </div>
              <div className="flex-1 min-w-0 max-md:basis-[calc(100%_-_3.75rem)]">
                <p className="font-heading font-semibold text-elezaby-navy text-sm">
                  {o.id}
                </p>
                <p className="text-xs text-elezaby-taupe">
                  {new Date(o.date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  · {o.items.length} items
                </p>
              </div>
              <StatusBadge status={o.status} />
              <p className="font-serif italic text-elezaby-navy w-24 text-right text-lg max-md:ms-auto">
                {formatPrice(o.total)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended */}
      <div>
        <header className="mb-5">
          <span className="eyebrow text-elezaby-gold mb-2 block">For you</span>
          <h2 className="font-heading text-2xl font-semibold text-elezaby-navy">
            Recommended edit
          </h2>
        </header>
        <ProductGrid products={bestSellers.slice(0, 4)} columns={4} compact />
      </div>
    </div>
  )
}

function OrdersTab() {
  const [selectedId, setSelectedId] = useState(mockOrders[0]?.id)
  const selected = mockOrders.find((o) => o.id === selectedId)

  return (
    <div className="space-y-6">
      <header>
        <span className="eyebrow text-elezaby-gold mb-3 block">Orders</span>
        <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
          My orders
        </h1>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Order list */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-elezaby-sand shadow-card overflow-hidden">
          <div className="p-5 border-b border-elezaby-sand">
            <p className="eyebrow text-elezaby-gold">All orders</p>
            <p className="text-xs text-elezaby-taupe mt-1">
              {mockOrders.length} total
            </p>
          </div>
          <div className="divide-y divide-elezaby-sand">
            {mockOrders.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedId(o.id)}
                className={cn(
                  "w-full text-left p-4 transition-colors relative",
                  selectedId === o.id
                    ? "bg-ivory"
                    : "hover:bg-ivory/60"
                )}
              >
                {selectedId === o.id && (
                  <span className="absolute left-0 top-3 bottom-3 w-0.5 bg-elezaby-gold rounded-full" />
                )}
                <div className="flex items-center justify-between mb-1.5">
                  <p className="font-heading font-semibold text-elezaby-navy text-sm">
                    {o.id}
                  </p>
                  <StatusBadge status={o.status} />
                </div>
                <p className="text-xs text-elezaby-taupe">
                  {new Date(o.date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
                <p className="font-serif italic text-elezaby-navy mt-2 text-base">
                  {formatPrice(o.total)}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Order detail */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-7">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="eyebrow text-elezaby-gold block">
                    Order detail
                  </span>
                  <h3 className="font-heading text-2xl font-semibold text-elezaby-navy mt-1">
                    {selected.id}
                  </h3>
                  <p className="text-xs text-elezaby-taupe mt-0.5">
                    Placed on{" "}
                    {new Date(selected.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <StatusBadge status={selected.status} />
              </div>

              <p className="eyebrow text-elezaby-gold mb-3">
                Items ({selected.items.length})
              </p>
              <div className="space-y-3 mb-6">
                {selected.items.map((it, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-ivory border border-elezaby-sand"
                  >
                    <div className="w-12 h-12 rounded-xl bg-elezaby-sand flex items-center justify-center shrink-0">
                      <span className="font-heading text-base text-elezaby-navy">
                        {it.name?.[0]?.toUpperCase() ?? "E"}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-semibold text-sm text-elezaby-navy line-clamp-1">
                        {it.name}
                      </p>
                      <p className="text-xs text-elezaby-taupe">
                        Qty {it.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-serif italic text-elezaby-navy">
                      {formatPrice(it.price * it.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-baseline justify-between pt-5 border-t border-elezaby-sand">
                <span className="text-elezaby-taupe text-sm">Total</span>
                <span className="font-serif italic text-2xl text-elezaby-navy">
                  {formatPrice(selected.total)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-6">
                {selected.status === "shipped" && (
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1 bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory max-md:h-10"
                  >
                    <Truck className="w-4 h-4" />
                    Track package
                  </Button>
                )}
                {selected.status === "delivered" && (
                  <Button
                    variant="default"
                    size="lg"
                    className="flex-1 bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
                  >
                    Reorder
                  </Button>
                )}
                <Button variant="outline" size="lg" className="flex-1">
                  Download invoice
                </Button>
                {selected.status === "processing" && (
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-red-600 border-red-200 hover:bg-red-50"
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-12 max-md:p-6 text-center text-elezaby-taupe font-serif italic">
              Select an order to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function AddressesTab() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <span className="eyebrow text-elezaby-gold mb-3 block">Addresses</span>
          <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
            Saved addresses
          </h1>
        </div>
        <Button
          size="sm"
          className="bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory max-md:h-10"
        >
          <Plus className="w-4 h-4" />
          Add new
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockAddresses.map((addr) => (
          <div
            key={addr.id}
            className="relative bg-white rounded-3xl p-6 border border-elezaby-sand shadow-card"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="eyebrow text-elezaby-gold">{addr.type}</span>
              {addr.isDefault && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-elezaby-gold/15 text-elezaby-gold-dark border border-elezaby-gold/40">
                  Default
                </span>
              )}
              <button
                type="button"
                className="ms-auto text-elezaby-taupe hover:text-elezaby-gold transition-colors"
                aria-label="Edit address"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
            <p className="font-heading text-lg font-semibold text-elezaby-navy">
              {addr.name}
            </p>
            <p className="text-sm text-elezaby-taupe mt-0.5">{addr.phone}</p>
            <div className="h-px bg-elezaby-sand my-3" />
            <p className="text-sm text-elezaby-taupe">{addr.address}</p>
            <p className="text-sm text-elezaby-taupe">
              {addr.city}, {addr.governorate}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function WishlistTab({ items }: { items: Product[] }) {
  return (
    <div className="space-y-6">
      <header>
        <span className="eyebrow text-elezaby-gold mb-3 block">Wishlist</span>
        <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
          Wishlist
          <span className="font-serif italic text-elezaby-gold ms-3 text-2xl max-md:text-xl">
            ({items.length})
          </span>
        </h1>
      </header>
      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card py-16 max-md:py-8 text-center">
          <div className="w-16 h-16 rounded-full bg-elezaby-sand mx-auto flex items-center justify-center mb-4">
            <Heart className="w-7 h-7 text-elezaby-navy" />
          </div>
          <span className="ornament-divider mb-3">Empty</span>
          <p className="font-heading text-2xl font-semibold text-elezaby-navy mb-2">
            Your wishlist is empty
          </p>
          <p className="font-serif italic text-elezaby-taupe mb-6">
            Save the items you love for later.
          </p>
          <Button asChild size="lg">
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
    <div className="space-y-6">
      <header>
        <span className="eyebrow text-elezaby-gold mb-3 block">
          Prescriptions
        </span>
        <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
          Your prescriptions
        </h1>
      </header>

      {/* Upload zone */}
      <div className="bg-white rounded-3xl border-2 border-dashed border-elezaby-gold/40 p-10 max-md:p-6 text-center hover:bg-elezaby-sand/40 cursor-pointer transition-colors">
        <div className="w-14 h-14 mx-auto rounded-full bg-elezaby-gold/15 flex items-center justify-center mb-4">
          <Upload className="w-6 h-6 text-elezaby-gold" />
        </div>
        <p className="font-heading text-xl font-semibold text-elezaby-navy">
          Upload a new prescription
        </p>
        <p className="font-serif italic text-elezaby-taupe mt-2 max-w-md mx-auto">
          Drag & drop an image or PDF — our pharmacists will respond within
          1 hour.
        </p>
        <Button variant="outline" size="sm" className="mt-5 max-md:h-10">
          Choose file
        </Button>
      </div>

      {/* List */}
      <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-7">
        <p className="eyebrow text-elezaby-gold mb-4">Recent uploads</p>
        <div className="divide-y divide-elezaby-sand">
          {mockPrescriptions.map((p) => (
            <div
              key={p.id}
              className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="w-11 h-11 rounded-full bg-elezaby-sand flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-elezaby-navy" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-heading font-semibold text-elezaby-navy text-sm">
                    {p.title}
                  </p>
                  {p.status === "pending" && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-elezaby-navy/10 text-elezaby-navy border border-elezaby-navy/20">
                      <Clock className="w-3 h-3" />
                      Pending
                    </span>
                  )}
                  {p.status === "reviewed" && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-gold-100 text-elezaby-gold-dark border border-gold-200">
                      Reviewed
                    </span>
                  )}
                  {p.status === "filled" && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-elezaby-gold/15 text-elezaby-gold-dark border border-elezaby-gold/40">
                      <CheckCircle2 className="w-3 h-3" />
                      Filled
                    </span>
                  )}
                </div>
                <p className="text-xs text-elezaby-taupe mt-1">
                  {p.doctor} · Uploaded{" "}
                  {new Date(p.uploadedAt).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
                {p.notes && (
                  <p className="text-sm text-elezaby-taupe mt-2 font-serif italic">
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

type FamilyMember = { id: string; name: string; relation: string; dob: string }

function FamilyTab() {
  const [members, setMembers] = useState<FamilyMember[]>(() => [...mockFamily])
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: "", relation: "Spouse", dob: "" })

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.dob) return
    setMembers((prev) => [
      ...prev,
      { id: `f-${Date.now()}`, name: form.name.trim(), relation: form.relation, dob: form.dob },
    ])
    setForm({ name: "", relation: "Spouse", dob: "" })
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between max-md:flex-col max-md:items-start max-md:gap-4">
        <div>
          <span className="eyebrow text-elezaby-gold mb-3 block">Profiles</span>
          <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
            Family
          </h1>
          <p className="font-serif italic text-lg text-elezaby-taupe mt-2 max-w-lg">
            Manage profiles for dependents — get tailored recommendations.
          </p>
        </div>
        <Button
          size="lg"
          onClick={() => setOpen((v) => !v)}
          className="bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
        >
          <Plus className="w-4 h-4" />
          Add member
        </Button>
      </header>

      {open && (
        <form
          onSubmit={handleAdd}
          className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-6 space-y-4"
        >
          <div className="flex items-start justify-between">
            <div>
              <span className="eyebrow text-elezaby-gold mb-1 block">New profile</span>
              <h2 className="font-heading text-xl font-semibold text-elezaby-navy">
                Add a family member
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-elezaby-taupe hover:text-elezaby-navy text-sm"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="block text-xs font-semibold text-elezaby-charcoal mb-1.5 uppercase tracking-wider">
                Name
              </span>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full name"
                required
              />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-elezaby-charcoal mb-1.5 uppercase tracking-wider">
                Relation
              </span>
              <select
                value={form.relation}
                onChange={(e) => setForm({ ...form, relation: e.target.value })}
                className="w-full h-10 px-3 rounded-full border border-elezaby-sand bg-white text-sm text-elezaby-navy focus:outline-none focus:border-elezaby-cyan focus:ring-2 focus:ring-elezaby-cyan/20"
              >
                <option>Spouse</option>
                <option>Child</option>
                <option>Parent</option>
                <option>Sibling</option>
                <option>Other</option>
              </select>
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-elezaby-charcoal mb-1.5 uppercase tracking-wider">
                Date of birth
              </span>
              <Input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                required
              />
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="lg">
              Save profile
            </Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {members.map((m) => (
          <div
            key={m.id}
            className="bg-white rounded-3xl p-6 border border-elezaby-sand shadow-card text-center"
          >
            <div className="w-16 h-16 rounded-full bg-elezaby-sand mx-auto mb-3 flex items-center justify-center text-elezaby-navy font-heading font-semibold text-xl">
              {m.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <p className="font-heading text-lg font-semibold text-elezaby-navy">
              {m.name}
            </p>
            <span className="eyebrow text-elezaby-gold block mt-1.5">
              {m.relation}
            </span>
            <p className="text-xs text-elezaby-taupe mt-2 font-serif italic">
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
    <div className="space-y-6">
      <header>
        <span className="eyebrow text-elezaby-gold mb-3 block">Settings</span>
        <h1 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy tracking-tight">
          Account settings
        </h1>
      </header>

      <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-7">
        <p className="eyebrow text-elezaby-gold mb-1">Profile</p>
        <h2 className="font-heading text-2xl font-semibold text-elezaby-navy mb-5">
          Personal information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SettingField label="First name" value={user.firstName} />
          <SettingField label="Last name" value={user.lastName} />
          <SettingField label="Email" value={user.email} />
          <SettingField label="Phone" value={user.phone ?? "Not set"} />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-elezaby-sand shadow-card p-7">
        <p className="eyebrow text-elezaby-gold mb-1">Privacy</p>
        <h2 className="font-heading text-2xl font-semibold text-elezaby-navy mb-5">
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

      <div className="bg-white rounded-3xl border border-red-200 shadow-card p-7">
        <p className="eyebrow text-red-600 mb-1">Danger zone</p>
        <h2 className="font-heading text-2xl font-semibold text-red-600 mb-2">
          Delete account
        </h2>
        <p className="font-serif italic text-elezaby-taupe mb-5">
          Delete your account permanently. This action cannot be undone.
        </p>
        <Button
          variant="outline"
          className="border-red-200 text-red-600 hover:bg-red-50"
        >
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
      <p className="eyebrow text-elezaby-gold mb-2">{label}</p>
      <Input
        value={value}
        readOnly
        className="bg-elezaby-sand/50 border-elezaby-sand text-elezaby-navy"
      />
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
    <div className="flex items-start justify-between py-4 border-b border-elezaby-sand last:border-0">
      <div>
        <p className="font-heading font-semibold text-elezaby-navy text-sm">
          {label}
        </p>
        <p className="text-xs text-elezaby-taupe mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        role="switch"
        aria-checked={checked}
        className={cn(
          "relative w-11 h-6 rounded-full transition-colors shrink-0 ml-4",
          checked ? "bg-elezaby-navy" : "bg-elezaby-sand"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-ivory shadow-sm transition-transform",
            checked && "translate-x-5"
          )}
        />
      </button>
    </div>
  )
}
