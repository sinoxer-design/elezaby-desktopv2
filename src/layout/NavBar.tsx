import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { NavLink } from "react-router-dom"
import {
  Home,
  Baby,
  User,
  Sparkles,
  Pill,
  Stethoscope,
  Eye,
  Scissors,
  Heart,
  Tag,
  Building2,
  BookOpen,
  ChevronDown,
  ArrowRight,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { categories } from "@/data/categories"
import type { SubcategoryInfo } from "@/types"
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

type NavItem = {
  to: string
  label: string
  Icon: LucideIcon
  end?: boolean
  description?: string
  subcategories?: SubcategoryInfo[]
}

const leftItems: NavItem[] = [
  { to: "/", label: "Home", Icon: Home, end: true },
  ...categories.map((c) => ({
    to: `/categories/${c.slug}`,
    label: c.name,
    Icon: iconMap[c.icon] ?? Sparkles,
    description: c.description,
    subcategories: c.subcategories,
  })),
]

const rightItems: NavItem[] = [
  { to: "/deals", label: "Deals", Icon: Tag },
  { to: "/brands", label: "Brands", Icon: Building2 },
  { to: "/blog", label: "Blog", Icon: BookOpen },
]

const pillClass = (isActive: boolean, isOpen: boolean) =>
  cn(
    "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors",
    isActive
      ? "bg-elezaby-navy text-ivory shadow-card"
      : isOpen
      ? "bg-elezaby-sand text-elezaby-navy"
      : "text-elezaby-taupe hover:bg-elezaby-sand hover:text-elezaby-navy"
  )

function MegaPanel({
  item,
  anchorTop,
  onClose,
  cancelClose,
  scheduleClose,
}: {
  item: NavItem
  anchorTop: number
  onClose: () => void
  cancelClose: () => void
  scheduleClose: () => void
}) {
  const subs = item.subcategories ?? []
  // Split into up to 3 columns, ~4 items each
  const columnCount = Math.min(3, Math.max(1, Math.ceil(subs.length / 4)))
  const perColumn = Math.ceil(subs.length / columnCount)
  const columns: SubcategoryInfo[][] = Array.from({ length: columnCount }, (_, i) =>
    subs.slice(i * perColumn, i * perColumn + perColumn)
  )

  return createPortal(
    <div
      role="menu"
      style={{ top: anchorTop }}
      className="fixed left-0 right-0 z-[200]"
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
    >
      <div className="bg-white border-t border-elezaby-sand shadow-premium">
        <div className="main-container py-10 max-lg:py-6">
          <div className="grid grid-cols-12 gap-10 max-lg:gap-6">
            <div className="col-span-3 pe-6 border-e border-elezaby-sand">
              <span className="eyebrow text-elezaby-gold">Explore</span>
              <div className="mt-2 flex items-center gap-2 text-elezaby-navy">
                <item.Icon className="w-5 h-5 text-elezaby-gold" />
                <span className="font-heading text-lg font-semibold">
                  {item.label}
                </span>
              </div>
              {item.description && (
                <p className="mt-3 text-xs text-elezaby-taupe leading-relaxed">
                  {item.description}
                </p>
              )}
              <NavLink
                to={item.to}
                end={item.end}
                onClick={onClose}
                className="gold-underline mt-5 inline-flex items-center gap-1 text-xs font-semibold text-elezaby-navy"
              >
                Shop all {item.label}
                <ArrowRight className="w-3.5 h-3.5" />
              </NavLink>
            </div>

            <div
              className={cn(
                "col-span-6 max-lg:col-span-9 grid gap-x-8 gap-y-1 divide-x divide-elezaby-sand",
                columnCount === 1 && "grid-cols-1",
                columnCount === 2 && "grid-cols-2",
                columnCount === 3 && "grid-cols-3"
              )}
            >
              {columns.map((col, i) => (
                <ul key={i} className={cn("space-y-1", i > 0 && "ps-6")}>
                  <li>
                    <span className="eyebrow text-elezaby-gold mb-2 block">
                      Section {i + 1}
                    </span>
                  </li>
                  {col.map((sub) => (
                    <li key={sub.slug}>
                      <NavLink
                        to={`/categories/${sub.slug}`}
                        onClick={onClose}
                        className="block px-2 py-1.5 rounded-md text-xs font-medium text-elezaby-taupe hover:bg-elezaby-sand hover:text-elezaby-navy transition-colors"
                      >
                        {sub.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            <div className="col-span-3 max-lg:hidden">
              <div className="relative h-full min-h-[240px] rounded-3xl overflow-hidden bg-elezaby-navy shadow-premium">
                <img
                  src={`/mega/${item.to.replace("/categories/", "")}.jpg`}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-elezaby-navy/90 via-elezaby-navy/30 to-transparent"
                />
                <div className="relative h-full p-5 flex flex-col justify-end">
                  <span className="eyebrow text-elezaby-cyan">Featured</span>
                  <p className="mt-2 text-ivory font-heading text-base font-semibold leading-snug">
                    Top picks in {item.label}
                  </p>
                  <p className="mt-1 text-ivory/75 text-[11px]">
                    Curated by our pharmacists
                  </p>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-semibold text-elezaby-cyan hover:text-ivory transition-colors"
                  >
                    Explore
                    <ArrowRight className="w-3 h-3" />
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

function NavItemLink({
  item,
  isOpen,
  onOpen,
  onScheduleClose,
}: {
  item: NavItem
  isOpen: boolean
  onOpen: () => void
  onScheduleClose: () => void
}) {
  const hasSubs = !!item.subcategories?.length

  return (
    <div
      className="relative"
      onMouseEnter={hasSubs ? onOpen : undefined}
      onMouseLeave={hasSubs ? onScheduleClose : undefined}
    >
      <NavLink
        to={item.to}
        end={item.end}
        className={({ isActive }) => pillClass(isActive, isOpen)}
        onFocus={hasSubs ? onOpen : undefined}
        onBlur={hasSubs ? onScheduleClose : undefined}
      >
        <item.Icon className="w-3.5 h-3.5" />
        {item.label}
        {hasSubs && (
          <ChevronDown
            className={cn(
              "w-3 h-3 transition-transform",
              isOpen ? "rotate-180 text-elezaby-gold" : "group-hover:text-elezaby-gold"
            )}
          />
        )}
      </NavLink>
    </div>
  )
}

export default function NavBar() {
  const navRef = useRef<HTMLElement | null>(null)
  const [activeLabel, setActiveLabel] = useState<string | null>(null)
  const [anchorTop, setAnchorTop] = useState(0)
  const closeTimer = useRef<number | null>(null)

  const cancelClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setActiveLabel(null), 140)
  }
  const openItem = (label: string) => {
    cancelClose()
    const nav = navRef.current
    if (nav) setAnchorTop(nav.getBoundingClientRect().bottom)
    setActiveLabel(label)
  }

  useEffect(() => {
    if (!activeLabel) return
    const update = () => {
      const nav = navRef.current
      if (nav) setAnchorTop(nav.getBoundingClientRect().bottom)
    }
    window.addEventListener("scroll", update, true)
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update, true)
      window.removeEventListener("resize", update)
    }
  }, [activeLabel])

  const activeItem = activeLabel
    ? leftItems.find((i) => i.label === activeLabel) ?? null
    : null

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="bg-white border-b border-elezaby-sand max-md:hidden"
    >
      <div className="main-container h-12 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1 shrink-0">
          {leftItems.map((item) => (
            <NavItemLink
              key={item.label}
              item={item}
              isOpen={activeLabel === item.label}
              onOpen={() => openItem(item.label)}
              onScheduleClose={scheduleClose}
            />
          ))}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <div className="h-5 w-px bg-elezaby-sand mx-1" />
          {rightItems.map((item) => (
            <NavItemLink
              key={item.label}
              item={item}
              isOpen={false}
              onOpen={() => setActiveLabel(null)}
              onScheduleClose={scheduleClose}
            />
          ))}
        </div>
      </div>

      {activeItem && activeItem.subcategories && (
        <MegaPanel
          item={activeItem}
          anchorTop={anchorTop}
          onClose={() => setActiveLabel(null)}
          cancelClose={cancelClose}
          scheduleClose={scheduleClose}
        />
      )}
    </nav>
  )
}
