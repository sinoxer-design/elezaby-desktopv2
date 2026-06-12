import { useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import {
  Baby,
  BookOpen,
  Building2,
  ChevronDown,
  Eye,
  Heart,
  Home,
  MapPin,
  Pill,
  Scissors,
  Sparkles,
  Stethoscope,
  Store,
  Tag,
  User,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { categories } from "@/data/categories"
import { useAuth } from "@/features/auth/store"
import { useUI } from "@/features/ui/store"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  Baby,
  User,
  Sparkles,
  Pill,
  Stethoscope,
  Eye,
  Scissors,
  Heart,
}

interface MobileMenuProps {
  open: boolean
  onOpenChange: (o: boolean) => void
}

const rowClass = (isActive: boolean) =>
  cn(
    "flex items-center gap-3 min-h-11 px-4 py-2 rounded-full text-sm font-medium transition-colors",
    isActive
      ? "bg-elezaby-navy text-ivory shadow-card"
      : "text-elezaby-taupe hover:bg-elezaby-sand hover:text-elezaby-navy"
  )

const subRowClass = (isActive: boolean) =>
  cn(
    "flex items-center min-h-10 ps-9 pe-4 py-2 rounded-full text-sm font-medium transition-colors",
    isActive
      ? "bg-elezaby-navy text-ivory shadow-card"
      : "text-elezaby-taupe hover:bg-elezaby-sand hover:text-elezaby-navy"
  )

export default function MobileMenu({ open, onOpenChange }: MobileMenuProps) {
  const location = useLocation()
  const showDeliveryToggle = location.pathname === "/"
  const deliveryMode = useUI((s) => s.deliveryMode)
  const setDeliveryMode = useUI((s) => s.setDeliveryMode)
  const isSignedIn = useAuth((s) => s.isSignedIn)
  const user = useAuth((s) => s.user)
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  const close = () => onOpenChange(false)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="w-[320px] max-w-[85vw] p-0 flex flex-col"
      >
        <SheetHeader>
          <img
            src="/logo-light.png"
            className="h-9 w-auto self-start"
            alt="Elezaby Pharmacy"
          />
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Browse categories and pages
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 pb-6 flex flex-col">
          {showDeliveryToggle && (
            <div className="w-full flex items-center bg-white border border-elezaby-sand rounded-full p-1 shrink-0 shadow-xs mb-3">
              <button
                type="button"
                onClick={() => setDeliveryMode("delivery")}
                className={cn(
                  "flex-1 justify-center flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
                  deliveryMode === "delivery"
                    ? "bg-elezaby-navy text-ivory shadow-card"
                    : "text-elezaby-taupe hover:text-elezaby-navy"
                )}
              >
                <MapPin
                  className={cn(
                    "w-3.5 h-3.5",
                    deliveryMode === "delivery" && "text-elezaby-gold"
                  )}
                />
                Delivery
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMode("pickup")}
                className={cn(
                  "flex-1 justify-center flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all",
                  deliveryMode === "pickup"
                    ? "bg-elezaby-navy text-ivory shadow-card"
                    : "text-elezaby-taupe hover:text-elezaby-navy"
                )}
              >
                <Store
                  className={cn(
                    "w-3.5 h-3.5",
                    deliveryMode === "pickup" && "text-elezaby-gold"
                  )}
                />
                Pickup
              </button>
            </div>
          )}

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={close}
              className={({ isActive }) => rowClass(isActive)}
            >
              <Home className="w-4 h-4 shrink-0" />
              Home
            </NavLink>

            {categories.map((c) => {
              const Icon = iconMap[c.icon] ?? Sparkles
              const isExpanded = openSlug === c.slug
              return (
                <div key={c.slug}>
                  <div className="flex items-center gap-1">
                    <NavLink
                      to={`/categories/${c.slug}`}
                      onClick={close}
                      className={({ isActive }) =>
                        cn(rowClass(isActive), "flex-1 min-w-0")
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{c.name}</span>
                    </NavLink>
                    <button
                      type="button"
                      onClick={() => setOpenSlug(isExpanded ? null : c.slug)}
                      aria-label={
                        isExpanded
                          ? `Collapse ${c.name}`
                          : `Expand ${c.name}`
                      }
                      aria-expanded={isExpanded}
                      className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-elezaby-taupe hover:bg-elezaby-sand hover:text-elezaby-navy transition-colors"
                    >
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform",
                          isExpanded && "rotate-180 text-elezaby-gold"
                        )}
                      />
                    </button>
                  </div>

                  {isExpanded && c.subcategories && (
                    <ul className="mt-1 space-y-0.5">
                      {c.subcategories.map((sub) => (
                        <li key={sub.slug}>
                          <NavLink
                            to={`/categories/${sub.slug}`}
                            onClick={close}
                            className={({ isActive }) => subRowClass(isActive)}
                          >
                            {sub.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}

            <div className="my-3 border-t border-elezaby-sand" />

            <NavLink
              to="/deals"
              onClick={close}
              className={({ isActive }) => rowClass(isActive)}
            >
              <Tag className="w-4 h-4 shrink-0" />
              Deals
            </NavLink>
            <NavLink
              to="/brands"
              onClick={close}
              className={({ isActive }) => rowClass(isActive)}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              Brands
            </NavLink>
            <NavLink
              to="/blog"
              onClick={close}
              className={({ isActive }) => rowClass(isActive)}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              Blog
            </NavLink>
          </nav>

          <div className="mt-auto border-t border-elezaby-sand pt-4">
            {isSignedIn ? (
              <NavLink
                to="/account"
                onClick={close}
                className={({ isActive }) => rowClass(isActive)}
              >
                <div className="w-6 h-6 shrink-0 rounded-full bg-elezaby-navy text-ivory text-[10px] font-bold flex items-center justify-center ring-1 ring-elezaby-gold/40">
                  {user?.firstName?.[0] ?? "U"}
                  {user?.lastName?.[0] ?? ""}
                </div>
                Account
              </NavLink>
            ) : (
              <NavLink
                to="/auth"
                onClick={close}
                className={({ isActive }) => rowClass(isActive)}
              >
                <User className="w-4 h-4 shrink-0" />
                Sign in
              </NavLink>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
