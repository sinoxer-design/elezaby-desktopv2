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
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { categories } from "@/data/categories"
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
}

// Home first, then every category inline, then utility links
const leftItems: NavItem[] = [
  { to: "/", label: "Home", Icon: Home, end: true },
  ...categories.map((c) => ({
    to: `/categories/${c.slug}`,
    label: c.name,
    Icon: iconMap[c.icon] ?? Sparkles,
  })),
]

const rightItems: NavItem[] = [
  { to: "/deals", label: "Deals", Icon: Tag },
  { to: "/brands", label: "Brands", Icon: Building2 },
  { to: "/blog", label: "Blog", Icon: BookOpen },
]

function NavItemLink({ item }: { item: NavItem }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        cn(
          "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors",
          isActive
            ? "bg-[#1a3a6e] text-white shadow-sm"
            : "text-[#4A5A6D] hover:text-[#1a3a6e] hover:bg-gray-50"
        )
      }
    >
      <item.Icon className="w-3.5 h-3.5" />
      {item.label}
    </NavLink>
  )
}

export default function NavBar() {
  return (
    <nav
      aria-label="Primary"
      className="sticky top-[72px] z-30 bg-white border-b border-gray-100"
    >
      <div className="main-container h-12 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-0.5 shrink-0">
          {leftItems.map((item) => (
            <NavItemLink key={item.label} item={item} />
          ))}
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <div className="h-5 w-px bg-gray-200 mx-1" />
          {rightItems.map((item) => (
            <NavItemLink key={item.label} item={item} />
          ))}
        </div>
      </div>
    </nav>
  )
}
