/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      screens: {
        // Desktop-first breakpoints
        "3xl": "1600px",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Elezaby brand — navy / cyan / cool blue-grey (restored)
        elezaby: {
          navy: "#1a3a6e",
          "navy-hover": "#142c54",
          "navy-600": "#1a3a6e",
          "navy-700": "#142c54",
          cyan: "#3ab3e8",
          "cyan-hover": "#2a9ed1",
          // "gold" utilities kept as aliases for brand consistency
          gold: "#3ab3e8",
          "gold-dark": "#2a9ed1",
          "gold-soft": "#EAF2F8",
          ivory: "#F6F8FA",
          sand: "#EAF2F8",
          "sand-hover": "#D9E6F2",
          charcoal: "#0F1C2E",
          taupe: "#4A5A6D",
          bg: "#F6F8FA",
          "bg-wellness": "#EAF2F8",
          "text-primary": "#0F1C2E",
          "text-secondary": "#4A5A6D",
        },
        // "gold" color group — aliased to brand cyan scale
        gold: {
          50: "#F6FBFD",
          100: "#EAF2F8",
          200: "#C9E4F3",
          300: "#8FCBEB",
          400: "#5EBCE5",
          500: "#3ab3e8",
          600: "#2a9ed1",
          700: "#1a78a1",
          800: "#0F5874",
        },
        navy: {
          50: "#EAF0F7",
          100: "#C7D3E7",
          400: "#3A5A8F",
          600: "#1a3a6e",
          700: "#142c54",
          800: "#0F2340",
          900: "#0F1C2E",
          950: "#081220",
        },
        ivory: {
          DEFAULT: "#F6F8FA",
          50: "#FBFCFD",
          100: "#F6F8FA",
          200: "#EFF3F6",
          300: "#EAF2F8",
        },
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Poppins", "system-ui", "sans-serif"],
        serif: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(15 28 46 / 0.04)",
        card:
          "0 1px 2px 0 rgb(15 28 46 / 0.04), 0 2px 6px -2px rgb(15 28 46 / 0.06)",
        "card-hover":
          "0 18px 40px -18px rgb(26 58 110 / 0.18), 0 8px 16px -8px rgb(26 58 110 / 0.08)",
        premium:
          "0 24px 60px -24px rgb(26 58 110 / 0.22), 0 2px 8px -2px rgb(26 58 110 / 0.08)",
        gold: "0 0 0 1px rgba(58,179,232,0.35), 0 12px 30px -14px rgba(58,179,232,0.35)",
        "gold-glow": "0 0 40px -10px rgba(58,179,232,0.45)",
      },
      backgroundImage: {
        "gradient-gold":
          "linear-gradient(135deg, #3ab3e8 0%, #1a3a6e 100%)",
        "gradient-navy-gold":
          "linear-gradient(135deg, #1a3a6e 0%, #142c54 55%, #3ab3e8 100%)",
        "gradient-ivory":
          "linear-gradient(180deg, #FBFCFD 0%, #EAF2F8 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
        "slide-in-right": "slide-in-right 0.3s ease-out forwards",
        shimmer: "shimmer 1.5s infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
