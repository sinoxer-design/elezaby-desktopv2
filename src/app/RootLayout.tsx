import { Outlet } from "react-router-dom"
import AnnouncementStrip from "@/layout/AnnouncementStrip"
import Header from "@/layout/Header"
import Footer from "@/layout/Footer"
import CartPanel from "@/features/cart/CartPanel"
import ComparisonModal from "@/features/compare/ComparisonModal"

export default function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F8FA]">
      <AnnouncementStrip />
      <Header />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
      <Footer />
      <CartPanel />
      <ComparisonModal />
    </div>
  )
}
