# Elezaby Desktop v2 — Conversion Plan

Target: a desktop-first web experience for Elezaby Pharmacy, rebuilt from the mobile-first v1 (`Kimi_Agent_Pharmacy Site Branding Revamp (1)/app`). Feature parity, desktop-native interaction model.

---

## 1. Source App Feature Inventory (v1)

The existing mobile-first app ships these features. The desktop v2 must reach parity on all of them.

### Global chrome
- Top announcement bar (4 rotating messages incl. Arabic tagline)
- Sticky header with logo, delivery/pickup toggle, large search, notifications, wishlist, cart, account
- Horizontal primary nav: Home, Categories, Deals, Brands, Blog
- Mobile-only bottom tab bar (5 tabs) — **drop on desktop**
- Cart drawer (`Sheet`) with line-item quantity control + checkout handoff
- Dark footer: 4 columns (brand, links, support, newsletter), social row, payment badges

### Homepage sections (in render order)
1. `HeroSection` — full-bleed hero, primary CTAs, category pills
2. `BabyCareSection` — category hero with 30% off bundle
3. `PersonalCareSection` — category hero + quick filters
4. `SkincareSection` — category hero with "New In" badge
5. `CategoriesSection` — 8-tile icon grid
6. `ProductCarousel` — Daily Deals (with countdown)
7. `ProductCarousel` — Best Sellers
8. `CuratedSection` — 3 full-width editorial banners
9. `DealsOffersSection` — 3 deal cards
10. `BrandsSection` — 10 brand tiles
11. `ProductCarousel` — Skincare Picks
12. `ProductCarousel` — Vitamins & Supplements
13. `MoreSavingsSection` — 3 savings cards
14. `SymptomsSection` — 8 symptom tiles
15. `BundlesSection` — 4 bundle cards (horizontal scroll)
16. `WellnessSection` — 3 wellness cards
17. `HealthTipsSection` — 4 videos + 3 articles

### Other pages
- `CheckoutPage` — 3-step (Shipping → Payment → Confirmation) + sticky order summary
- `AccountPage` — sidebar nav + 5 tabs (Profile, Orders, Addresses, Wishlist, Settings)

### State & data
- `CartContext` — items, add/remove/update, totals, open state
- Types: `Product`, `CartItem`, `Order`, `Address`
- Static mock data in `data/products.ts`

### Brand tokens
- Navy `#1a3a6e`, hover `#142c54`
- Cyan `#3ab3e8`, hover `#2a9ed1`
- Page `#F6F8FA`, wellness accent `#EAF2F8`
- Text primary `#0F1C2E`, secondary `#4A5A6D`
- Fonts: Inter (body), Poppins (headings)
- Radius default `1rem`

---

## 2. Desktop Design Principles

The v1 is essentially a mobile app scaled up — everything is a single column of stacked full-bleed sections, horizontal scroll carousels, and collapsing nav. Desktop v2 should reverse those defaults.

### Principle 1 — Density over breath
Mobile breathes vertically because screen width is tight. Desktop has ~1280–1920px to work with. Stop stacking; **start arranging**. A 1440px viewport should show ~3× the content per scroll as the mobile layout does.

### Principle 2 — Persistent navigation, not discoverability
Mobile hides everything behind menus/drawers because it must. Desktop should expose structure. A persistent left-rail category tree replaces "Categories" dropdown. Recently viewed products and saved lists stay visible. The cart is a persistent right-rail sheet (not a slide-out).

### Principle 3 — Pointer-native interactions
No more horizontal touch-scroll carousels — those are a phone compromise. Desktop gets grids with pagination/lazy-load, hover previews on product cards (quick-view popover), right-click context menus on list items, and keyboard shortcuts (`/` for search, `g h` for home, `c` for cart).

### Principle 4 — Parallel workflows
Mobile forces serial flow: tap → navigate → tap back. Desktop can hold multiple contexts open. Quick-view product modals (no page change). Compare mode (select 2–4 products, compare side-by-side). Inline cart editing without leaving a listing page.

### Principle 5 — Information density in product cards
Mobile cards show: image, brand, name, price, +button. Desktop cards should add: rating stars, short strength/size, stock status, delivery ETA, quick-add with qty stepper, wishlist heart, compare checkbox — all in the same footprint.

### Principle 6 — No hamburger, no bottom tab bar, no "mobile menu"
Every drawer/sheet/overlay from v1 is up for re-evaluation. Desktop should use popovers anchored to their trigger, inline panels, and split-panes.

---

## 3. Global Layout Architecture

Inspired by the v1 screenshot (wide header, centered search, hero w/ pill filters), the v2 desktop shell uses a **three-zone persistent layout**:

```
┌──────────────────────────────────────────────────────────────────────┐
│  Announcement strip (Daily Deals · Free Delivery · 24hr · Arabic)    │  ← 32px
├──────────────────────────────────────────────────────────────────────┤
│  Logo │  Delivery/Pickup │  Search (flex-1)      │  🔔 ♥ 🛒 👤        │  ← 72px
├──────┬───────────────────────────────────────────────────────────────┤
│      │                                                               │
│      │                                                               │
│ Left │           Main content column                                 │
│ Rail │           (max-w-[1280px] · centered)                         │
│      │                                                               │
│ 240  │                                                               │
│      │                                                               │
│      │                                                               │
├──────┴───────────────────────────────────────────────────────────────┤
│  Footer (4 cols + newsletter + payment strip)                        │
└──────────────────────────────────────────────────────────────────────┘
```

- **Announcement strip** — 32px, same 4 messages as v1
- **Header** — 72px, sticky on scroll with subtle shadow after 80px
- **Left rail** — 240px persistent category tree (collapsible to 56px icon-only at < 1280px)
- **Main column** — max-width 1280px, 32px gutter each side, no full-bleed sections except the hero
- **Right rail (contextual)** — 320px slide-out for cart, wishlist quick-view, compare tray. Pushes content, doesn't overlay
- **Footer** — full-width dark, same structure as v1

### Breakpoints (desktop-first)
| Name | Min width | Layout change |
|---|---|---|
| `xl` | 1440px | Full 3-zone layout + 4-col product grid |
| `lg` | 1280px | 3-zone + 3-col product grid |
| `md` | 1024px | Left rail collapses to icon-only; 3-col |
| `sm` | 768px | Left rail hidden; hamburger returns; 2-col |
| `base` | <768px | Hand off to v1 / mobile-aware fallback |

The v2 app is **desktop-first but not desktop-only**. The `<md` breakpoint uses v1-compatible components so users on narrow windows still get a working UI.

---

## 4. Page-by-Page Conversion

### 4.1 Home page

The v1 home is 17 sections in a vertical stack. That's ~7 full scrolls on desktop. The v2 home **flattens** this into ~5 high-density viewports using grid composition.

**Viewport 1 — Hero + active promos**
- Left 66%: Hero (keeps "Your health partner" copy + Shop Now / View Deals + pill filters — same as v1 but contained in the main column, not full-bleed)
- Right 33%: **Active promo card stack** — the 3 current deals (Hydration, Anti-Aging, BOGO) as tall vertical cards instead of a separate 3-wide strip below. This collapses `HeroSection` + `DealsOffersSection` into one viewport.

**Viewport 2 — Shop by category / symptom (merged)**
- One row, 2 tabs: "Shop by Category" (8 tiles) / "Shop by Symptom" (8 tiles). Tabs share the same grid rail, no vertical duplication. Replaces `CategoriesSection` + `SymptomsSection` (2 sections → 1).

**Viewport 3 — Daily Deals grid**
- Replaces `ProductCarousel` horizontal scroll with a **4-col grid (8 visible) + countdown header + "See all 40" link**. Hover on a card reveals quick-view / add-to-cart / compare controls inline.

**Viewport 4 — Brands + Best Sellers (split)**
- Left 25%: Brand rail (`BrandsSection` converted from a grid to a compact vertical list of 10 brands — click filters the right side)
- Right 75%: Best Sellers grid (4-col × 2 rows = 8 products)
- Filter interaction: click a brand → grid filters in place. No navigation.

**Viewport 5 — Editorial promos**
- Replaces `CuratedSection` + `MoreSavingsSection` + `WellnessSection` + `BundlesSection` with a **4-col mosaic tile grid** (mix 1×1 and 1×2 tiles, masonry-style). Each tile routes to a landing page.

**Viewport 6 — Health content**
- Replaces `HealthTipsSection`. Left 60%: featured video (large, autoplays muted on hover). Right 40%: 3 article cards stacked + "Browse all articles" link.

**Net effect:** 17 sections → 6 viewports, all information retained, no horizontal scroll, no infinite vertical scroll.

### 4.2 Category / Listing page (NEW — v1 stubs to HomePage)

Currently `/categories`, `/deals`, `/brands` all route to HomePage. Desktop v2 needs a real listing page.

**Layout:**
```
┌────────┬──────────────────────────────────────┐
│ Left   │  Breadcrumb: Home / Skincare         │
│ rail   │  Title + result count + sort dropdown│
│ (filt- │ ─────────────────────────────────────│
│ ers)   │                                      │
│        │  Active filter chips                 │
│ Brand  │                                      │
│ Price  │  ┌──┐ ┌──┐ ┌──┐ ┌──┐                 │
│ Rating │  │  │ │  │ │  │ │  │                 │
│ Avail. │  └──┘ └──┘ └──┘ └──┘   4-col grid    │
│ Type   │  ┌──┐ ┌──┐ ┌──┐ ┌──┐                 │
│ Size   │  │  │ │  │ │  │ │  │                 │
│        │  └──┘ └──┘ └──┘ └──┘                 │
│        │                                      │
│        │  Pagination · Load more · 24/page    │
└────────┴──────────────────────────────────────┘
```

**Filters** (left column, 280px): brand multi-select, price slider, rating, availability, product type, size — all applied instantly without page reload.

**Sort**: Featured, Best Sellers, Price asc/desc, Newest, Highest rated, Biggest discount.

**Cards**: richer than v1 — image, brand, 2-line name, rating, price, stock badge, hover-reveal "Quick view" and "Add to cart" buttons.

### 4.3 Product detail page (NEW)

Neither v1 nor the screenshot has a PDP. Desktop v2 needs one.

**Layout:**
```
Breadcrumb
┌─────────────────┬──────────────────────────────┐
│ Gallery         │ Brand · Title                │
│ ┌──┐ main       │ ★★★★☆ 124 reviews · SKU      │
│ │  │            │ ──────────────────────────── │
│ └──┘            │ Price (current + strike +    │
│ ┌┐┌┐┌┐┌┐ thumbs │   discount pill)             │
│                 │ Size selector                │
│                 │ Qty stepper                  │
│                 │ [Add to cart] [Buy now]      │
│                 │ ♥ Wishlist · ⇄ Compare       │
│                 │ ──────────────────────────── │
│                 │ Delivery ETA · Free over 300 │
│                 │ Return policy                │
└─────────────────┴──────────────────────────────┘
Tabs: Description | Ingredients | How to use | Reviews (124) | Q&A
Related products (4-col carousel → grid)
Recently viewed (4-col)
```

### 4.4 Checkout

v1 checkout is already 2-col on desktop (form left, sticky summary right). Keep that, but upgrade:

- **Step progress as horizontal stepper at top** with 4 steps: Address → Delivery → Payment → Review (split v1's "Shipping" into Address + Delivery to accommodate delivery slot picking)
- **Address autocomplete** via Google Places (or v2-equiv) — v1 has raw text inputs
- **Map picker** for delivery location — desktop has space for a 400×300 map
- **Saved addresses selector** — if user is logged in, show saved addresses as cards at the top of the address step
- **Delivery slot picker** — new step, calendar with 2hr time slots (Elezaby offers 24hr express — show ETA live)
- **Payment method saved cards** — show stored cards with last 4 digits
- **Promo code input** — missing in v1, must add
- **Order summary**: collapsible line-items, itemised totals (subtotal, delivery, tax, discount, total), "edit cart" link back

### 4.5 Account page

v1 has sidebar + 5 tabs. Keep the structure, upgrade the density:

- **Dashboard tab (new default)** — grid of 4 stat cards (orders, spent, wishlist, loyalty points) + 2 lists (recent orders, recommended products based on history)
- **Orders tab** — 2-col split: order list on left, selected order detail on right (no drill-down navigation)
- **Addresses** — map with pins showing saved addresses, add via map click
- **Wishlist** — same grid, add bulk actions (move all to cart, share list)
- **Settings** — same
- **Prescriptions (new)** — upload prescription images, view pharmacist responses. This is pharmacy-native and missing from v1.
- **Family profiles (new)** — manage dependents (kids, elderly parents) for personalized recommendations

### 4.6 Search results (NEW)

v1 has a search input with no results page. Desktop v2 needs:
- **Instant suggestions popover** as user types — products, categories, brands, symptoms
- **Full results page** at `/search?q=...` — same layout as category listing + query highlight
- **"No results" state** with suggestions ("Did you mean...", "Browse these categories instead")
- **Keyboard shortcut** `/` focuses the search bar

---

## 5. Component-Level Transformations

| v1 Component | Desktop v2 Equivalent | Change rationale |
|---|---|---|
| `Header` (mobile sheet drawer + bottom nav) | `TopBar` + `LeftRail` | Nav becomes persistent; no hamburger; no bottom tab bar |
| `ProductCarousel` (horizontal scroll) | `ProductGrid` with `ProductCard` + pagination | Scroll carousels are a mobile compromise |
| `HeroSection` (full-bleed 80vh) | `Hero` (contained, ~480px, 2-col with promo rail) | Full-bleed wastes desktop real estate |
| `BabyCareSection` / `PersonalCareSection` / `SkincareSection` (3 separate category heroes) | `CategoryRibbon` component reused with props | DRY — v1 duplicates the same pattern 3 times |
| `CategoriesSection` (8 grid) | `CategoryTiles` as inline grid OR left-rail tree | Tree is primary nav; grid is supplementary |
| `SymptomsSection` (8 grid) | `SymptomFinder` tab within same category tiles row | Merge related concepts |
| `CuratedSection` / `DealsOffersSection` / `MoreSavingsSection` / `WellnessSection` (4 near-duplicate sections) | `PromoMosaic` — single masonry grid | Kill the duplication |
| `BundlesSection` (horizontal scroll) | `BundleGrid` (2×2) | Same treatment as carousels |
| `BrandsSection` (grid) | `BrandRail` (compact left-side filter) | Becomes a filter, not a destination |
| `HealthTipsSection` (2 subsections) | `ContentHub` (1 featured + 3 articles) | Tighter composition |
| `Footer` | Unchanged structure, reviewed padding | Already desktop-appropriate |
| Cart `Sheet` (slide-in drawer) | `CartPanel` (pushes main content left) | Parallel editing — don't block the grid |
| v1 `Button`, `Input`, `Badge`, `Sheet` | Same shadcn primitives | Keep the component library |

---

## 6. New Features (desktop-specific, not in v1)

These aren't scaling the mobile app — they exploit desktop affordances:

1. **Quick view modal** — hover a product card → "Quick view" button → opens full PDP in overlay without page change
2. **Compare drawer** — check 2–4 products → right rail slides out with side-by-side comparison
3. **Persistent recently-viewed rail** — bottom-right floating strip of last 5 products viewed
4. **Keyboard shortcuts**
   - `/` focus search
   - `g h` go home · `g c` go cart · `g a` go account · `g o` go orders
   - `?` show shortcut help
   - `Esc` close any modal / drawer
5. **Right-click context menu on product cards** — Quick view, Add to cart, Add to wishlist, Compare, Share
6. **Bulk actions in wishlist/cart** — select multiple → move, delete, share
7. **Live delivery ETA badge** — based on governorate + time, shown on PDPs and in cart
8. **Prescription upload** (Account page) — drag-and-drop zone, image preview, submit to pharmacist
9. **Family profiles** — multi-user personalization within one account
10. **Reorder button** on past orders — one click re-adds entire order to cart
11. **Saved searches / alerts** — "notify me when back in stock" / "notify me on price drop"
12. **Print-friendly invoices** in order details

---

## 7. Tech Stack & Architecture

Mostly inherit from v1. Changes called out.

| Area | v1 | v2 | Why |
|---|---|---|---|
| Framework | React 19 + Vite | **React 19 + Vite** | Keep — fast, modern |
| Routing | `react-router-dom` HashRouter | **BrowserRouter** | Hash routing was a static-host workaround; desktop app deserves real URLs |
| State | React Context (Cart only) | **Zustand** for Cart, Wishlist, Compare, RecentlyViewed, Filters | Context re-renders everything; zustand is lighter and ergonomic |
| Styling | Tailwind 3 + shadcn | **Tailwind 3 + shadcn** | Keep tokens; port `components/ui/*` verbatim |
| Forms | raw `<input>` | **react-hook-form + zod** | Checkout has real validation needs |
| Data fetching | static imports | **TanStack Query** (backed by mock API initially) | Real pharmacy needs server state, caching, background refetch |
| Icons | `lucide-react` | **`lucide-react`** | Keep |
| Fonts | Inter + Poppins | **Inter + Poppins** | Keep brand |
| Images | `/public/*.jpg` | **Same + `<img loading="lazy">`** | Keep; wire to CDN later |
| A11y | partial | **axe-core CI check, focus-visible everywhere, ARIA on all interactive** | Desktop keyboard users demand it |
| i18n | none | **`react-i18next`** (EN / AR with RTL) | The announcement strip already has Arabic |
| Testing | none | **Vitest + Playwright** | CI on PRs |

### File structure

```
elezaby-desktopv2/
├── public/
│   ├── logo-light.png
│   ├── logo-dark.png
│   ├── hero_baby_mom.jpg
│   └── ... (asset parity with v1)
├── src/
│   ├── app/
│   │   ├── root.tsx              # Root layout (AnnouncementStrip + TopBar + LeftRail + Outlet + Footer)
│   │   ├── router.tsx            # Route definitions
│   │   └── main.tsx
│   ├── layout/
│   │   ├── AnnouncementStrip.tsx
│   │   ├── TopBar.tsx
│   │   ├── LeftRail.tsx          # Category tree + filters context
│   │   ├── RightRail.tsx         # Cart/Compare slide-out
│   │   ├── Footer.tsx
│   │   └── CommandMenu.tsx       # `/` search + keyboard shortcut help
│   ├── pages/
│   │   ├── home/
│   │   │   ├── HomePage.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── PromoRail.tsx
│   │   │   ├── CategoryTiles.tsx
│   │   │   ├── DailyDealsGrid.tsx
│   │   │   ├── BrandsRail.tsx
│   │   │   ├── BestSellersGrid.tsx
│   │   │   ├── PromoMosaic.tsx
│   │   │   └── ContentHub.tsx
│   │   ├── listing/
│   │   │   ├── ListingPage.tsx
│   │   │   ├── FilterSidebar.tsx
│   │   │   ├── SortBar.tsx
│   │   │   └── ProductGrid.tsx
│   │   ├── product/
│   │   │   ├── ProductPage.tsx
│   │   │   ├── Gallery.tsx
│   │   │   ├── BuyBox.tsx
│   │   │   └── InfoTabs.tsx
│   │   ├── cart/
│   │   │   └── CartPage.tsx      # standalone cart (in addition to right-rail panel)
│   │   ├── checkout/
│   │   │   ├── CheckoutPage.tsx
│   │   │   ├── AddressStep.tsx
│   │   │   ├── DeliveryStep.tsx
│   │   │   ├── PaymentStep.tsx
│   │   │   ├── ReviewStep.tsx
│   │   │   └── OrderSummary.tsx
│   │   ├── account/
│   │   │   ├── AccountLayout.tsx
│   │   │   ├── DashboardTab.tsx
│   │   │   ├── OrdersTab.tsx
│   │   │   ├── AddressesTab.tsx
│   │   │   ├── WishlistTab.tsx
│   │   │   ├── PrescriptionsTab.tsx   # NEW
│   │   │   ├── FamilyTab.tsx          # NEW
│   │   │   └── SettingsTab.tsx
│   │   └── search/
│   │       └── SearchResultsPage.tsx
│   ├── features/
│   │   ├── product-card/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductCardHoverActions.tsx
│   │   │   └── ProductCardQuickView.tsx
│   │   ├── cart/
│   │   │   ├── store.ts              # zustand
│   │   │   ├── CartPanel.tsx         # right-rail version
│   │   │   └── CartBadge.tsx
│   │   ├── wishlist/
│   │   │   └── store.ts
│   │   ├── compare/
│   │   │   ├── store.ts
│   │   │   └── CompareDrawer.tsx
│   │   ├── recently-viewed/
│   │   │   ├── store.ts
│   │   │   └── FloatingRail.tsx
│   │   ├── search/
│   │   │   ├── SearchInput.tsx
│   │   │   └── SuggestionsPopover.tsx
│   │   └── keyboard/
│   │       └── useKeyboardShortcuts.ts
│   ├── components/
│   │   └── ui/                    # shadcn primitives (ported from v1)
│   ├── data/
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   ├── brands.ts
│   │   └── mock-api.ts            # simulated backend
│   ├── types/
│   │   └── index.ts
│   ├── hooks/
│   ├── lib/
│   │   └── utils.ts               # cn()
│   ├── styles/
│   │   ├── index.css              # token layer (ported from v1 index.css)
│   │   └── rtl.css                # RTL overrides for Arabic
│   └── i18n/
│       ├── en.json
│       └── ar.json
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 8. Build Phases

Each phase is a coherent deliverable. Don't mix phases in one PR.

### Phase 0 — Scaffold
- `npm create vite@latest` with React/TS/SWC template
- Install: Tailwind 3, shadcn init, lucide, react-router-dom, zustand, react-hook-form, zod, TanStack Query, react-i18next, vitest, playwright
- Port brand tokens to `tailwind.config.js` (navy, cyan, F6F8FA, EAF2F8, Inter, Poppins, radius 1rem)
- Port `src/index.css` global styles
- Port `src/components/ui/*` from v1 verbatim
- Set up `app/root.tsx` with empty AnnouncementStrip / TopBar / LeftRail / Footer shells

**Exit criteria:** empty shell renders at 1440px, all shadcn primitives importable, brand tokens available.

### Phase 1 — Global chrome
- `AnnouncementStrip` (identical copy to v1)
- `TopBar` with logo, delivery/pickup toggle, search input, icon actions
- `LeftRail` with hardcoded category tree (8 categories), collapse/expand state in zustand
- `Footer` (port from v1)
- `CommandMenu` skeleton (opens on `/`)
- `useKeyboardShortcuts` hook wired at root

**Exit criteria:** navigate between empty routes, persistent chrome, `/` focuses search, `g h` works.

### Phase 2 — Product card + grid primitives
- `ProductCard` with full desktop affordances (hover actions, rating, stock, qty stepper, wishlist, compare)
- `ProductGrid` responsive 4/3/2 col
- `cart/store.ts` (zustand: items, addItem, removeItem, updateQty, totals)
- `CartBadge` in TopBar
- `CartPanel` right-rail (push layout, not overlay)
- `wishlist/store.ts`, `compare/store.ts`, `recently-viewed/store.ts`
- `FloatingRail` for recently viewed

**Exit criteria:** can add/remove products from any grid, cart persists to localStorage, compare tray opens with selections.

### Phase 3 — Home page
- Port all 6 desktop home viewports per §4.1
- `Hero`, `PromoRail`, merged `CategoryTiles` w/ symptoms tab, `DailyDealsGrid`, `BrandsRail` + `BestSellersGrid`, `PromoMosaic`, `ContentHub`
- Wire mock data from `data/products.ts`

**Exit criteria:** homepage renders all v1 content in ~6 viewports, no horizontal scrollers, all CTAs route (even if to stubs).

### Phase 4 — Listing page
- `ListingPage` layout with FilterSidebar + SortBar + ProductGrid
- Filter state in URL params (brand, price, rating, sort)
- Instant filter application
- Pagination

**Exit criteria:** `/categories/skincare`, `/deals`, `/brands/cerave` all land on functional listing pages with working filters.

### Phase 5 — Product detail page
- `ProductPage` layout with gallery + buy box + info tabs + related
- Size/qty selection flows through to cart store
- Quick-view modal (same component) invokable from any ProductCard

**Exit criteria:** PDP works as both full page and quick-view modal, add-to-cart flow complete.

### Phase 6 — Search
- `SearchInput` with `SuggestionsPopover` (debounced, mock data)
- `SearchResultsPage` (reuses listing layout)
- Query highlighting
- No-results state

**Exit criteria:** `/` focuses search, typing shows suggestions, enter navigates to results page.

### Phase 7 — Checkout
- 4-step checkout (Address → Delivery → Payment → Review)
- react-hook-form + zod schemas per step
- Promo code input
- Delivery slot picker
- Saved cards mock
- Order confirmation page

**Exit criteria:** complete a test order end-to-end with validation.

### Phase 8 — Account
- `AccountLayout` with sidebar
- Dashboard, Orders, Addresses, Wishlist, Settings tabs
- Prescriptions upload tab (stubbed backend)
- Family profiles tab (stubbed backend)

**Exit criteria:** all tabs render with mock data, orders drill-down works as master-detail split.

### Phase 9 — i18n + RTL
- Wire `react-i18next` with EN/AR JSON files
- Extract all strings from components
- Add `dir="rtl"` handling on `<html>` when AR selected
- Test left-rail flips to right-rail, icons mirror correctly

**Exit criteria:** language switcher works, no layout breakage in AR.

### Phase 10 — Polish & a11y
- Keyboard navigation audit (tab order, focus trap in modals)
- Screen reader pass (all interactive elements labeled)
- axe-core CI check
- Lighthouse desktop score ≥ 95 across all pages
- Playwright smoke tests for critical flows (add to cart, checkout, search)

**Exit criteria:** green a11y, green lighthouse, green CI.

---

## 9. Open Questions (decide before Phase 0)

1. **Backend?** — v1 is 100% static. Desktop v2 still has no backend in the plan. Do we:
   - (a) continue with static mock data + localStorage persistence, or
   - (b) stand up a mock API layer (msw + TanStack Query) that can be swapped for real endpoints later?
   - Recommendation: **(b)** — enables realistic loading states and the Query cache.
2. **Auth?** — v1 AccountPage assumes logged-in. Desktop v2 needs a login/signup flow or continues faking it with a hardcoded user. Which?
3. **Real product catalog?** — mock `products.ts` has 5 items. Desktop v2 demo needs ~200 products across categories to exercise listing/filter/search properly. Is there a real catalog export we can use, or do we generate a fixture?
4. **Logo assets** — v1 uses `/logo-light.png` and `/logo-dark.png`. Do we have the source SVGs to ensure crisp rendering at 2x/3x?
5. **Analytics** — any requirement for GA4, Mixpanel, etc. from day one?
6. **Deployment target** — Vercel, Netlify, S3+CloudFront, self-hosted? Affects routing choice (BrowserRouter requires server rewrites).
7. **The second screenshot** — your message said "these screenshots" but only one was attached. If there was a second reference, please share it — specifically if it showed a different layout style I should be matching.

---

## 10. What maps where — quick reference

| v1 artifact | v2 destination |
|---|---|
| `src/sections/Header.tsx` | split across `layout/AnnouncementStrip.tsx`, `layout/TopBar.tsx`, `layout/LeftRail.tsx`, `features/cart/CartPanel.tsx` |
| `src/sections/HeroSection.tsx` | `pages/home/Hero.tsx` |
| `src/sections/BabyCareSection.tsx` + `PersonalCareSection.tsx` + `SkincareSection.tsx` | `pages/home/PromoRail.tsx` (cards) + full landing pages at `/categories/{baby,personal,skincare}` |
| `src/sections/CategoriesSection.tsx` + `SymptomsSection.tsx` | `pages/home/CategoryTiles.tsx` (tabbed) + `layout/LeftRail.tsx` tree |
| `src/components/ProductCarousel.tsx` (×4 uses on home) | `pages/home/DailyDealsGrid.tsx`, `pages/home/BestSellersGrid.tsx`, section in `PromoMosaic` |
| `src/sections/CuratedSection.tsx` + `DealsOffersSection.tsx` + `MoreSavingsSection.tsx` + `WellnessSection.tsx` | `pages/home/PromoMosaic.tsx` |
| `src/sections/BrandsSection.tsx` | `pages/home/BrandsRail.tsx` + `pages/listing/FilterSidebar.tsx` |
| `src/sections/BundlesSection.tsx` | part of `PromoMosaic` + `/deals/bundles` landing |
| `src/sections/HealthTipsSection.tsx` | `pages/home/ContentHub.tsx` + `/blog` listing page |
| `src/sections/Footer.tsx` | `layout/Footer.tsx` (near-verbatim port) |
| `src/pages/HomePage.tsx` | `pages/home/HomePage.tsx` (composition of 6 viewports) |
| `src/pages/CheckoutPage.tsx` | `pages/checkout/*` (4 steps split) |
| `src/pages/AccountPage.tsx` | `pages/account/*` (tab-per-file) |
| `src/context/CartContext.tsx` + `useCart.ts` | `features/cart/store.ts` (zustand) |
| `src/data/products.ts` | `data/products.ts` (extended fixture, ~200 products) |
| `src/types/index.ts` | `types/index.ts` (extended with `Order`, `Review`, `Prescription`, `FamilyMember`) |
| `src/index.css` tokens | `styles/index.css` + `tailwind.config.js` theme |
| `src/components/ui/*` | `components/ui/*` (verbatim) |

---

## TL;DR

The current app is a mobile-first pharmacy that scales awkwardly onto desktop via stacked full-bleed sections and horizontal scroll carousels. Desktop v2 should:

1. **Persistent three-zone layout**: announcement + top bar / left rail categories / main / right rail cart-compare / footer.
2. **Flatten the 17 home sections into ~6 information-dense viewports** using grids instead of stacks.
3. **Replace all horizontal scroll carousels with paginated grids** and hover/quick-view affordances.
4. **Build the 3 missing pages**: category listing, product detail, search results.
5. **Add desktop-native features**: quick view, compare tray, recently viewed rail, keyboard shortcuts, instant filters, prescription upload, family profiles.
6. **Swap HashRouter → BrowserRouter, Context → zustand, add react-hook-form + TanStack Query + i18n**.
7. **Ship in 10 phases**, each a self-contained PR, starting from a Vite scaffold.
