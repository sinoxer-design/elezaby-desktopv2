import { PlayCircle, Clock, ArrowRight } from "lucide-react"

const featured = {
  title: "Morning Skincare Routine",
  description: "A dermatologist walks through a 5-step morning routine for sensitive skin.",
  duration: "2:30",
  thumbnail: "/skincare_scene.jpg",
}

const articles = [
  {
    title: "Essential Vitamins for Energy",
    readTime: "5 min read",
    category: "Wellness",
    image: "/wellness_vitamins.jpg",
  },
  {
    title: "Summer Skincare Guide",
    readTime: "3 min read",
    category: "Skincare",
    image: "/skincare_scene.jpg",
  },
  {
    title: "Baby Care Tips for New Parents",
    readTime: "4 min read",
    category: "Baby Care",
    image: "/baby_care_scene.jpg",
  },
]

export default function ContentHub() {
  return (
    <section>
      <div className="flex items-end max-md:flex-wrap max-md:gap-3 justify-between mb-6">
        <div>
          <h2 className="section-title text-2xl">Health tips & videos</h2>
          <p className="text-sm text-[#4A5A6D] mt-1">
            Expert-approved advice from our in-house pharmacists.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1 max-md:py-2 text-sm font-semibold text-[#3ab3e8] hover:text-[#1a3a6e]"
        >
          Browse all <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Featured video */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-gray-100 group cursor-pointer h-[320px]">
          <img
            src={featured.thumbnail}
            alt={featured.title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(15,28,46,0.2) 0%, rgba(15,28,46,0.85) 100%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <PlayCircle className="w-9 h-9 text-[#1a3a6e]" />
            </div>
          </div>
          <div className="absolute left-6 right-6 bottom-6">
            <span className="inline-block text-[10px] font-semibold uppercase tracking-wider bg-[#3ab3e8] text-white px-2.5 py-1 rounded-full mb-2">
              Featured · {featured.duration}
            </span>
            <h3 className="text-white font-heading text-xl font-semibold">
              {featured.title}
            </h3>
            <p className="text-white/80 text-sm mt-1 max-w-md">
              {featured.description}
            </p>
          </div>
        </div>

        {/* Article list */}
        <div className="lg:col-span-5 space-y-4 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-4 md:max-lg:space-y-0">
          {articles.map((a) => (
            <article
              key={a.title}
              className="flex gap-4 bg-white rounded-2xl border border-gray-100 p-3 hover-lift hover:border-[#3ab3e8]/40 cursor-pointer"
            >
              <img
                src={a.image}
                alt={a.title}
                className="w-28 h-28 object-cover rounded-xl shrink-0"
                loading="lazy"
              />
              <div className="flex-1 min-w-0 py-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#3ab3e8] mb-1">
                  {a.category}
                </p>
                <h3 className="font-heading font-semibold text-[#0F1C2E] text-base leading-snug line-clamp-2">
                  {a.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-[#4A5A6D] mt-2">
                  <Clock className="w-3 h-3" />
                  {a.readTime}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
