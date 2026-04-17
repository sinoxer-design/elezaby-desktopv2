import { useEffect, useRef, useState } from "react"
import TopBar from "@/layout/TopBar"
import NavBar from "@/layout/NavBar"
import { cn } from "@/lib/utils"

export default function Header() {
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const threshold = 8
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        const y = window.scrollY
        const dy = y - lastY.current
        if (Math.abs(dy) > threshold) {
          if (y < 80) {
            setHidden(false)
          } else if (dy > 0) {
            setHidden(true)
          } else {
            setHidden(false)
          }
          lastY.current = y
        }
        ticking = false
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("header-hidden", hidden)
  }, [hidden])

  return (
    <div
      className={cn(
        "sticky top-0 z-40 transition-transform duration-300 ease-out",
        hidden && "-translate-y-full"
      )}
    >
      <TopBar />
      <NavBar />
    </div>
  )
}
