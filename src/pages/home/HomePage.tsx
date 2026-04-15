import Hero from "@/pages/home/Hero"
import AppDownloadPanel from "@/pages/home/AppDownloadPanel"
import CategoryTiles from "@/pages/home/CategoryTiles"
import DailyDealsGrid from "@/pages/home/DailyDealsGrid"
import BrandsSection from "@/pages/home/BrandsSection"
import BestSellersGrid from "@/pages/home/BestSellersGrid"
import PromoMosaic from "@/pages/home/PromoMosaic"
import ContentHub from "@/pages/home/ContentHub"

export default function HomePage() {
  return (
    <>
      {/* Hero row: FULL-WIDTH edge-to-edge. 2/3 promotional hero + 1/3 app-download CTA. */}
      <section className="w-full pt-6 pb-0 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[480px]">
          <div className="lg:col-span-2 h-full">
            <Hero />
          </div>
          <div className="lg:col-span-1 h-full">
            <AppDownloadPanel />
          </div>
        </div>
      </section>

      {/* CENTRALIZED content — everything below the hero */}
      <div className="main-container pt-20 pb-16 space-y-16">
        <CategoryTiles />
        <DailyDealsGrid />
        <BrandsSection />
        <BestSellersGrid />
        <PromoMosaic />
        <ContentHub />
      </div>
    </>
  )
}
