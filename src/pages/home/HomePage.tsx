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
        <div className="h-[calc(100vh-120px)] max-lg:h-auto snap-start">
          <Hero />
        </div>
      </section>

      {/* Centralized content — rhythm: discovery → deals → bestsellers → app → brands → editorial */}
      <div className="main-container pt-16 max-md:pt-12 pb-16 max-md:pb-12 space-y-16 max-md:space-y-12">
        <CategoryTiles />
        <DailyDealsGrid />
        <BestSellersGrid />
      </div>

      <section className="w-full">
        <div className="h-[340px] max-lg:h-auto lg:h-[380px]">
          <AppDownloadPanel />
        </div>
      </section>

      <div className="main-container pt-16 max-md:pt-12 pb-20 max-md:pb-12 space-y-16 max-md:space-y-12">
        <BrandsSection />
        <PromoMosaic />
        <ContentHub />
      </div>
    </div>
  )
}
