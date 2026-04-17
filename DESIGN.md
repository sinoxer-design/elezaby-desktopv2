# Elezaby Premium Design System

> Aesthetic target: **Premium Middle Eastern pharmacy** — Ounass / Sephora ME / Carrefour UAE Premium. Understated luxury. Warm ivory + deep navy with brass-gold accents. Editorial typography. Generous whitespace. Never flashy, never kitsch.

---

## 1. Color tokens (Tailwind classes live now)

Use Tailwind utility classes — DO NOT hardcode hex.

| Purpose | Utility | Hex |
| --- | --- | --- |
| Page background | `bg-ivory` | `#FAF6EF` |
| Warm card / panel bg | `bg-elezaby-sand` | `#F2EADC` |
| Card (surface) | `bg-white` | `#FFFFFF` |
| Primary action / brand | `bg-elezaby-navy` / `text-elezaby-navy` | `#0D2140` |
| Primary hover | `hover:bg-elezaby-navy-hover` | `#1A3558` |
| Fresh CTA / links | `bg-elezaby-cyan` / `text-elezaby-cyan` | `#3AB3E8` |
| Premium accent (use sparingly) | `bg-elezaby-gold` / `text-elezaby-gold` | `#C9A661` |
| Soft gold wash | `bg-gold-100` / `bg-gold-200` | `#F5ECD4` / `#E8D4A1` |
| Primary text | `text-elezaby-charcoal` | `#1A1F2E` |
| Secondary text | `text-elezaby-taupe` | `#7A6E5D` |
| Hairline borders | `border-elezaby-sand` or `border-gold-200` | — |
| Destructive / sale | `text-red-600` (not pink) | — |

**The old `#1a3a6e`, `#3ab3e8`, `#4A5A6D`, `#0F1C2E`, `#EAF2F8`, `#F6F8FA` hex codes — REPLACE them wherever you see them.** Use the palette above instead.

## 2. Typography

- Headings: `font-heading` → **Playfair Display**, `font-semibold`/`font-bold`, tight tracking `letter-spacing: -0.015em`
- Body: default sans → **Inter**
- Lux italic callouts (prices in PDP hero, blog pulls, testimonials): `font-serif italic` → **Cormorant Garamond italic**
- Eyebrow labels: use `.eyebrow` (uppercase, `0.28em` tracking, `#C9A661` gold)

Recommended sizes:
- H1 hero: `text-5xl lg:text-6xl font-heading font-semibold`
- H2 section: `text-3xl lg:text-4xl font-heading font-semibold`
- H3 card / subsection: `text-xl font-heading font-semibold`
- Body: `text-sm` or `text-base`
- Caption: `text-xs`

## 3. Shape language

- **Radii:** cards `rounded-3xl` (28px) for hero / feature cards, `rounded-2xl` for product cards, `rounded-full` for pills/buttons
- **Shadows:** `shadow-card` (resting), `shadow-card-hover` on hover, `shadow-premium` for hero panels, `shadow-gold` for featured/pro moments
- **Borders:** hairline `border border-elezaby-sand` by default; `border-gold-200` for premium state; `border-elezaby-navy/10` on dark surfaces

## 4. Motifs & ornaments (use sparingly)

- **`.ornament-divider`** — gold horizontal rule with hairlines. Use above section labels, e.g. `<span class="ornament-divider">Featured</span>`
- **`.pattern-arabesque`** — subtle gold-dot grid. Use as wash on warm panels or section separators
- **`.gold-underline`** — hover-reveal gold underline for quiet links
- **`.gradient-gold`** — premium header fills (`bg-gradient-gold`)
- **`.bg-gradient-navy-gold`** — hero/CTA gradient
- **`.gradient-text`** — navy→gold text gradient for hero headlines (sparingly, one per page)

## 5. Buttons

**Primary:** navy fill, ivory text — `bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory rounded-full px-6 py-3 font-medium`
**Secondary:** ivory fill, navy text, sand border — `bg-white border border-elezaby-sand hover:border-elezaby-gold text-elezaby-navy rounded-full`
**Premium / featured:** gold outline on dark, filled gold on light — `bg-elezaby-gold hover:bg-gold-600 text-elezaby-navy`
**Ghost:** no fill, navy text, gold underline on hover — use `.gold-underline`

## 6. Cards

- Product card: `bg-white rounded-2xl border border-elezaby-sand hover:border-gold-200 shadow-card hover:shadow-card-hover`
- Feature card: `bg-white rounded-3xl border border-elezaby-sand shadow-premium`
- Dark/feature CTA: `bg-elezaby-navy text-ivory rounded-3xl` — add `pattern-arabesque` overlay at `opacity-20`
- Gold/luxury card: `bg-gradient-to-br from-gold-100 to-gold-200 border border-gold-300`

## 7. Hero / editorial sections

- Ornament eyebrow ABOVE heading: `<span class="eyebrow text-elezaby-gold">Since 1975</span>`
- H1 in Playfair, with one or two words styled with `gradient-text` or italicized in Cormorant
- Sub-headline in Inter, `text-elezaby-taupe`, max 60ch

## 8. Photography / imagery placeholders

Pictures are currently **blank/placeholder** per user direction. Do NOT add new image URLs. Where product/category imagery is missing, render a warm sand-filled tile (`bg-elezaby-sand`) with the brand initial/category glyph in Playfair Display, navy, centered — it should feel intentional, not empty.

## 9. RTL-friendliness

Site is English LTR for now. But: avoid hard-coded `left-4 / right-4` when `ms-4 / me-4` work; prefer logical properties; keep icon directionality safe (don't flip semantic arrows).

## 10. DO NOT

- Don't reintroduce the old bright-cyan floaty AI-gradient backgrounds
- Don't use emoji unless explicitly asked
- Don't use `rounded-lg` or sharp corners — the brand is rounded
- Don't overuse gold — it's for punctuation, not fill. Navy + ivory first, gold last
- Don't use `Poppins` anywhere (replaced by Playfair)
- Don't write new image URLs, don't remove existing placeholder images

---

## Section brief

When revamping a component:
1. Replace hex colors with the palette utilities above
2. Swap `font-heading` → already Playfair via config; make sure component is using `font-heading` class on H1/H2/H3
3. Upgrade padding/spacing for generosity (often bump `p-4`/`gap-4` → `p-6`/`gap-8`)
4. Add an `.eyebrow` label above the section title
5. Add one `ornament-divider` or subtle gold detail per section — not more
6. Upgrade shadows: `shadow-sm` → `shadow-card`; add `shadow-card-hover`
7. Cards go to `rounded-3xl` or `rounded-2xl`
8. Replace `Poppins` `font-heading` with the config default (already Playfair)
