import type { Product } from "@/types"
import ProductCard from "@/features/product-card/ProductCard"
import { cn } from "@/lib/utils"

interface ProductGridProps {
  products: Product[]
  className?: string
  columns?: 2 | 3 | 4 | 5
  compact?: boolean
}

const colClasses: Record<number, string> = {
  2: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  3: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
  5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6",
}

export default function ProductGrid({
  products,
  className,
  columns = 4,
  compact,
}: ProductGridProps) {
  return (
    <div className={cn("grid gap-4 md:gap-5", colClasses[columns], className)}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} compact={compact} />
      ))}
    </div>
  )
}
