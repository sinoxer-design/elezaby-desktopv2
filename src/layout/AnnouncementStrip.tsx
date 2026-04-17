import { Tag, MapPin, Zap } from "lucide-react"

export default function AnnouncementStrip() {
  return (
    <div className="w-full bg-elezaby-navy text-ivory h-9 flex items-center justify-center text-xs font-medium border-b border-gold-500/30">
      <div className="flex items-center gap-8 px-6 overflow-x-auto whitespace-nowrap scrollbar-none">
        <span className="flex items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-elezaby-gold" />
          Daily Deals — Up to 50% Off
        </span>
        <span className="hidden md:flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-elezaby-gold" />
          Free Delivery over 300 EGP
        </span>
        <span className="hidden lg:flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-elezaby-gold" />
          Express 24hr Delivery Available
        </span>
        <span className="hidden xl:flex items-center gap-2 font-serif italic text-elezaby-gold">
          Your Health Partner — شريكك لحياة أفضل
        </span>
      </div>
    </div>
  )
}
