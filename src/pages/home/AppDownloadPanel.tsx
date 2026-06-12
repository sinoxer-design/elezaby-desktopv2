import { Apple, Smartphone, ShieldCheck, Truck, Bell, Gift } from "lucide-react"

export default function AppDownloadPanel() {
  return (
    <aside
      className="relative h-full overflow-hidden bg-elezaby-navy text-ivory"
      aria-label="Download the Elezaby mobile app"
    >
      <img
        src="/hero/app-download.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-90"
        loading="lazy"
        decoding="async"
      />
      {/* Left-side readability gradient so copy stays legible on any photo */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-elezaby-navy via-elezaby-navy/85 to-elezaby-navy/0"
      />
      <div
        aria-hidden
        className="absolute inset-0 pattern-arabesque opacity-10 pointer-events-none"
      />

      <div className="relative h-full grid grid-cols-1 lg:grid-cols-12 gap-10 max-md:gap-6 items-center px-12 max-md:px-5 lg:px-16 py-10 max-md:py-8">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] bg-ivory/10 backdrop-blur px-4 py-1.5 rounded-full border border-gold-200/30 text-gold-200">
            <Smartphone className="w-3 h-3" />
            Elezaby App
          </span>

          <h2 className="font-heading text-3xl max-md:text-2xl xl:text-5xl font-semibold leading-[1.05] tracking-tight mt-5 text-ivory">
            Your pharmacy,
            <br />
            <span className="font-serif italic font-medium text-gold-200">in your pocket</span>
          </h2>

          <p className="text-sm lg:text-base text-ivory/75 mt-4 leading-relaxed max-w-[44ch]">
            Order in seconds, track deliveries in real time, and save your
            prescriptions securely.
          </p>

          <div className="mt-6 hidden lg:block">
            <span className="ornament-divider !text-gold-200">Premium</span>
          </div>
        </div>

        <ul className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs lg:text-sm text-ivory/90">
          <li className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-gold-200 shrink-0" />
            1-tap reorder & live tracking
          </li>
          <li className="flex items-center gap-2.5">
            <Bell className="w-4 h-4 text-gold-200 shrink-0" />
            Refill reminders & alerts
          </li>
          <li className="flex items-center gap-2.5">
            <Gift className="w-4 h-4 text-gold-200 shrink-0" />
            App-only offers up to 15% off
          </li>
          <li className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-gold-200 shrink-0" />
            Biometric-secured Rx
          </li>
        </ul>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <a
            href="#"
            className="flex items-center gap-3 bg-elezaby-charcoal hover:bg-black rounded-2xl px-4 py-3 transition-colors border border-gold-200/20 hover:border-gold-200/50"
          >
            <Apple className="w-6 h-6 shrink-0 text-ivory" />
            <div className="text-left leading-tight">
              <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/60">
                Download on the
              </p>
              <p className="text-sm font-semibold text-ivory">App Store</p>
            </div>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 bg-elezaby-charcoal hover:bg-black rounded-2xl px-4 py-3 transition-colors border border-gold-200/20 hover:border-gold-200/50"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 shrink-0 fill-ivory"
              aria-hidden
            >
              <path d="M3.6 2.4c-.3.3-.5.8-.5 1.4v16.4c0 .6.2 1.1.5 1.4l9.5-9.6L3.6 2.4zm10.7 10.5l2.7 2.7-12.3 7.1c-.1 0-.2-.1-.3-.2l9.9-9.6zm3.9-2.2L14.8 8.4 4.5 2.3l.3-.1 13.4 8.5zm1.8 1.1c.6.4.6 1.3 0 1.7l-2.1 1.2-3.1-3.1 3.1-3.1 2.1 1.3z" />
            </svg>
            <div className="text-left leading-tight">
              <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/60">
                Get it on
              </p>
              <p className="text-sm font-semibold text-ivory">Google Play</p>
            </div>
          </a>
          <p className="text-[10px] text-ivory/55 text-center tracking-wider">
            Free · iOS 14+ / Android 8+
          </p>
        </div>
      </div>
    </aside>
  )
}
