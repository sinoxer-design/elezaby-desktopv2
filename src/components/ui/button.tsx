import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-elezaby-cyan/40 aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-[#1a3a6e] text-white hover:bg-[#142c54]",
        cyan: "bg-[#3ab3e8] text-white hover:bg-[#2a9ed1]",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90",
        outline:
          "border border-gray-200 bg-white shadow-xs hover:bg-gray-50 text-[#1a3a6e]",
        "outline-cyan":
          "border border-[#3ab3e8]/40 bg-white hover:bg-[#3ab3e8]/10 text-[#1a3a6e]",
        secondary:
          "bg-[#EAF2F8] text-[#1a3a6e] hover:bg-[#3ab3e8]/20",
        ghost:
          "hover:bg-gray-100 text-[#1a3a6e]",
        link: "text-[#3ab3e8] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-md gap-1.5 px-3",
        lg: "h-12 rounded-xl px-7 text-base",
        xl: "h-14 rounded-xl px-8 text-base font-semibold",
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
