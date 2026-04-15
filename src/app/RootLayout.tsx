import { Outlet } from "react-router-dom"
import AnnouncementStrip from "@/layout/AnnouncementStrip"
import TopBar from "@/layout/TopBar"
import NavBar from "@/layout/NavBar"
import Footer from "@/layout/Footer"
import CartPanel from "@/features/cart/CartPanel"

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F8FA]">
      <AnnouncementStrip />
      <TopBar />
      <NavBar />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
      <Footer />
      <CartPanel />
    </div>
  )
}
