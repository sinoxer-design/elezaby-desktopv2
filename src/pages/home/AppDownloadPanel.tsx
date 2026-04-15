import { Apple, Smartphone, ShieldCheck, Truck, Bell, Gift } from "lucide-react"

export default function AppDownloadPanel() {
  return (
    <aside
      className="relative h-full rounded-3xl overflow-hidden border border-[#3ab3e8]/20 bg-gradient-to-br from-[#1a3a6e] via-[#1f437f] to-[#3ab3e8] text-white p-8 flex flex-col justify-between"
      aria-label="Download the Elezaby mobile app"
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-64 h-64 bg-[#3ab3e8] rounded-full blur-3xl opacity-30 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-16 -left-16 w-48 h-48 bg-white rounded-full blur-3xl opacity-10 pointer-events-none"
      />

      <div className="relative">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] bg-white/15 backdrop-blur px-3 py-1 rounded-full border border-white/20">
          <Smartphone className="w-3 h-3" />
          Elezaby App
        </span>

        <h2 className="font-heading text-3xl xl:text-4xl font-bold leading-tight mt-5">
          Your pharmacy,<br />
          <span className="text-[#a5e3fb]">in your pocket</span>
        </h2>

        <p className="text-sm text-white/80 mt-3 leading-relaxed max-w-[28ch]">
          Order in seconds, track deliveries in real-time, and save your
          prescriptions securely.
        </p>

        <ul className="mt-5 space-y-2.5 text-xs text-white/85">
          <li className="flex items-center gap-2">
            <Truck className="w-3.5 h-3.5 text-[#a5e3fb]" />
            1-tap reorder & live delivery tracking
          </li>
          <li className="flex items-center gap-2">
            <Bell className="w-3.5 h-3.5 text-[#a5e3fb]" />
            Refill reminders & price-drop alerts
          </li>
          <li className="flex items-center gap-2">
            <Gift className="w-3.5 h-3.5 text-[#a5e3fb]" />
            App-exclusive offers up to 15% off
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#a5e3fb]" />
            Biometric-secured prescriptions
          </li>
        </ul>
      </div>

      <div className="relative mt-6">
        <div className="flex flex-col gap-2.5">
          <a
            href="#"
            className="flex items-center gap-3 bg-black hover:bg-black/80 rounded-xl px-4 py-2.5 transition-colors"
          >
            <Apple className="w-6 h-6 shrink-0" />
            <div className="text-left leading-tight">
              <p className="text-[9px] uppercase tracking-wider text-white/70">
                Download on the
              </p>
              <p className="text-sm font-semibold">App Store</p>
            </div>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 bg-black hover:bg-black/80 rounded-xl px-4 py-2.5 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 shrink-0 fill-white"
              aria-hidden
            >
              <path d="M3.6 2.4c-.3.3-.5.8-.5 1.4v16.4c0 .6.2 1.1.5 1.4l9.5-9.6L3.6 2.4zm10.7 10.5l2.7 2.7-12.3 7.1c-.1 0-.2-.1-.3-.2l9.9-9.6zm3.9-2.2L14.8 8.4 4.5 2.3l.3-.1 13.4 8.5zm1.8 1.1c.6.4.6 1.3 0 1.7l-2.1 1.2-3.1-3.1 3.1-3.1 2.1 1.3z" />
            </svg>
            <div className="text-left leading-tight">
              <p className="text-[9px] uppercase tracking-wider text-white/70">
                Get it on
              </p>
              <p className="text-sm font-semibold">Google Play</p>
            </div>
          </a>
        </div>

        <p className="text-[10px] text-white/60 mt-3 text-center">
          Free · iOS 14+ / Android 8+
        </p>
      </div>
    </aside>
  )
}
