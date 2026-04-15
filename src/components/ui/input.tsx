import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "placeholder:text-gray-400 selection:bg-[#3ab3e8] selection:text-white border border-gray-200 h-10 w-full min-w-0 rounded-md bg-white px-3 py-1 text-sm shadow-xs transition-[color,box-shadow,border-color] outline-none",
        "focus-visible:border-[#3ab3e8] focus-visible:ring-[3px] focus-visible:ring-[#3ab3e8]/20",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
