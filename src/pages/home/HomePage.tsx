import { useEffect } from "react"
import Hero from "@/pages/home/Hero"
import AppDownloadPanel from "@/pages/home/AppDownloadPanel"
import CategoryTiles from "@/pages/home/CategoryTiles"
import DailyDealsGrid from "@/pages/home/DailyDealsGrid"
import BrandsSection from "@/pages/home/BrandsSection"
import BestSellersGrid from "@/pages/home/BestSellersGrid"
import PromoMosaic from "@/pages/home/PromoMosaic"
import ContentHub from "@/pages/home/ContentHub"

export default function HomePage() {
  useEffect(() => {
    document.documentElement.classList.add("snap-hero")
    return () => document.documentElement.classList.remove("snap-hero")
  }, [])

  return (
    <div className="bg-ivory">
      <section className="w-full">
        <div className="h-[calc(100vh-120px)] snap-start">
          <Hero />
        </div>
      </section>

      {/* Centralized content — rhythm: discovery → deals → bestsellers → app → brands → editorial */}
      <div className="main-container pt-24 pb-20 space-y-24">
        <CategoryTiles />
        <DailyDealsGrid />
        <BestSellersGrid />
      </div>

      <section className="w-full my-24">
        <div className="h-[340px] lg:h-[380px]">
          <AppDownloadPanel />
        </div>
      </section>

      <div className="main-container pb-20 space-y-24">
        <BrandsSection />
        <PromoMosaic />
        <ContentHub />
      </div>
    </div>
  )
}
