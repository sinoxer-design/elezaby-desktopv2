import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "placeholder:text-elezaby-taupe/70 selection:bg-elezaby-gold selection:text-elezaby-navy border border-elezaby-sand h-10 w-full min-w-0 rounded-full bg-white px-4 py-1 text-sm text-elezaby-charcoal shadow-xs transition-[color,box-shadow,border-color,background-color] outline-none",
        "focus-visible:border-elezaby-gold focus-visible:bg-ivory focus-visible:ring-[3px] focus-visible:ring-elezaby-gold/25",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
