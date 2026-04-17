import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-elezaby-gold/30 aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-elezaby-navy text-ivory hover:bg-elezaby-navy-hover shadow-card hover:shadow-card-hover",
        cyan: "bg-elezaby-cyan text-white hover:bg-elezaby-cyan-hover",
        gold:
          "bg-elezaby-gold text-elezaby-navy hover:bg-gold-600 shadow-card hover:shadow-gold",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90",
        outline:
          "border border-elezaby-sand bg-white hover:border-elezaby-gold hover:bg-ivory text-elezaby-navy",
        "outline-cyan":
          "border border-elezaby-cyan/40 bg-white hover:bg-elezaby-cyan/10 text-elezaby-navy",
        secondary:
          "bg-elezaby-sand text-elezaby-navy hover:bg-elezaby-sand-hover",
        ghost:
          "text-elezaby-navy hover:bg-elezaby-sand/60",
        link: "text-elezaby-navy underline-offset-4 hover:underline decoration-elezaby-gold",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 gap-1.5 px-3",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-8 text-base font-semibold",
        icon: "size-10",
        "icon-sm": "size-8",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants }
