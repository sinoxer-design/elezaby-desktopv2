import { useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  Lock,
  User as UserIcon,
  Phone,
  Baby,
  Sparkles,
  Pill,
  Stethoscope,
  Eye,
  Scissors,
  Heart,
  ShieldCheck,
  Truck,
  Bell,
  Gift,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth, type AuthUser } from "@/features/auth/store"
import { cn } from "@/lib/utils"

type Mode = "signin" | "signup"
type Step =
  | "welcome"
  | "credentials"
  | "profile"
  | "preferences"
  | "success"

const INTERESTS = [
  { key: "baby-care", label: "Baby Care", Icon: Baby },
  { key: "skincare", label: "Skincare", Icon: Sparkles },
  { key: "vitamins", label: "Vitamins", Icon: Pill },
  { key: "medical", label: "Medical Devices", Icon: Stethoscope },
  { key: "eye-care", label: "Eye Care", Icon: Eye },
  { key: "hair-care", label: "Hair Care", Icon: Scissors },
  { key: "wellness", label: "Wellness", Icon: Heart },
] as const

const BENEFITS = [
  { Icon: Truck, label: "Complimentary delivery over 300 EGP" },
  { Icon: ShieldCheck, label: "Authentic medicines, every time" },
  { Icon: Bell, label: "Refill & price-drop alerts" },
  { Icon: Gift, label: "Exclusive members-only rewards" },
]

export default function AuthPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initialMode = (params.get("mode") as Mode) ?? "signup"
  const signIn = useAuth((s) => s.signIn)

  const [mode, setMode] = useState<Mode>(initialMode)
  const [step, setStep] = useState<Step>("welcome")

  // Form state
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const [dob, setDob] = useState("")
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male")
  const [interests, setInterests] = useState<string[]>([])
  const [notifyEmail, setNotifyEmail] = useState(true)
  const [notifySms, setNotifySms] = useState(true)

  // Derived step list (sign-in is shorter)
  const stepsForMode: Step[] =
    mode === "signup"
      ? ["welcome", "credentials", "profile", "preferences", "success"]
      : ["welcome", "credentials", "success"]
  const currentIndex = stepsForMode.indexOf(step)

  // Sync mode with the URL when the query param changes after mount
  const urlMode = params.get("mode")
  const [prevUrlMode, setPrevUrlMode] = useState(urlMode)
  if (urlMode !== prevUrlMode) {
    setPrevUrlMode(urlMode)
    if (urlMode === "signin") setMode("signin")
  }

  const toggleInterest = (key: string) =>
    setInterests((prev) =>
      prev.includes(key) ? prev.filter((i) => i !== key) : [...prev, key]
    )

  const canContinueCredentials =
    mode === "signup"
      ? firstName.trim() && lastName.trim() && email.trim() && password.length >= 6
      : email.trim() && password.length >= 6

  const finalize = () => {
    const user: AuthUser = {
      firstName: firstName || "Friend",
      lastName: lastName || "",
      email: email || "you@elezaby.com",
      phone,
      dob,
      gender,
      interests,
      notifyEmail,
      notifySms,
    }
    signIn(user)
    setStep("success")
  }

  const next = () => {
    if (step === "welcome") setStep("credentials")
    else if (step === "credentials") {
      if (mode === "signin") {
        signIn({
          firstName: firstName || "John",
          lastName: lastName || "Doe",
          email: email || "john.doe@example.com",
          phone: "01234567890",
        })
        setStep("success")
      } else {
        setStep("profile")
      }
    } else if (step === "profile") setStep("preferences")
    else if (step === "preferences") finalize()
    else if (step === "success") navigate("/")
  }

  const back = () => {
    if (step === "credentials") setStep("welcome")
    else if (step === "profile") setStep("credentials")
    else if (step === "preferences") setStep("profile")
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-5 bg-ivory">
      {/* Left brand panel */}
      <aside className="hidden lg:flex lg:col-span-2 relative overflow-hidden bg-elezaby-navy text-ivory">
        <div
          aria-hidden
          className="absolute inset-0 pattern-arabesque opacity-30"
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-elezaby-gold/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-3 w-fit">
            <img
              src="/logo-dark.png"
              alt="Elezaby Pharmacy"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <div>
            <span className="ornament-divider mb-5">Maison de santé</span>
            <h1 className="font-heading text-5xl xl:text-6xl font-semibold leading-[1.05] mb-5 tracking-tight">
              The art of
              <br />
              <span className="italic font-serif text-elezaby-gold">
                feeling well
              </span>
            </h1>
            <p className="font-serif italic text-xl text-ivory/80 max-w-md leading-relaxed">
              Your health partner since 1975.
            </p>
            <p className="text-sm text-ivory/70 max-w-md leading-relaxed mt-4">
              Join a community across Egypt who trust Elezaby for authentic
              remedies, considered wellness, and pharmacist counsel.
            </p>

            <ul className="mt-10 space-y-4">
              {BENEFITS.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-sm">
                  <span className="w-9 h-9 rounded-full bg-ivory/10 border border-ivory/15 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-elezaby-gold" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-ivory/50 uppercase tracking-[0.2em]">
            © 2026 Elezaby · Licensed since 1975
          </p>
        </div>
      </aside>

      {/* Right form panel */}
      <main className="lg:col-span-3 flex flex-col min-h-screen bg-ivory">
        {/* Mini topbar */}
        <div className="flex items-center justify-between p-6 lg:p-8 max-md:px-5">
          <Link
            to="/"
            className="flex items-center lg:hidden max-md:min-h-11"
            aria-label="Back to home"
          >
            <img
              src="/logo-light.png"
              alt="Elezaby Pharmacy"
              className="h-9 w-auto"
            />
          </Link>
          {step !== "success" && step !== "welcome" ? (
            <button
              type="button"
              onClick={back}
              className="flex items-center gap-1.5 text-sm text-elezaby-taupe hover:text-elezaby-navy font-medium transition-colors max-md:min-h-11"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          <Link
            to="/"
            className="text-sm text-elezaby-taupe hover:text-elezaby-navy font-medium gold-underline max-md:inline-flex max-md:items-center max-md:min-h-11"
          >
            Continue as guest
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-10 max-md:px-5">
          <div className="w-full max-w-md">
            {/* Progress dots */}
            {step !== "welcome" && step !== "success" && (
              <div className="flex items-center gap-2 mb-10">
                {stepsForMode.slice(1, -1).map((s, i) => {
                  const thisIndex = i + 1
                  const done = thisIndex < currentIndex
                  const active = thisIndex === currentIndex
                  return (
                    <div key={s} className="flex-1">
                      <div
                        className={cn(
                          "h-1 rounded-full transition-colors",
                          done && "bg-elezaby-gold",
                          active && "bg-elezaby-navy",
                          !done && !active && "bg-elezaby-sand"
                        )}
                      />
                    </div>
                  )
                })}
              </div>
            )}

            {/* STEP: Welcome */}
            {step === "welcome" && (
              <div className="text-center">
                <span className="ornament-divider mb-5">
                  Free · 60-second signup
                </span>
                <h2 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy mb-3 tracking-tight">
                  Begin your edit
                </h2>
                <p className="font-serif italic text-lg text-elezaby-taupe mb-8">
                  Track orders, save prescriptions, unlock private offers.
                </p>

                <div className="space-y-3">
                  <Button
                    size="xl"
                    className="w-full bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
                    onClick={() => {
                      setMode("signup")
                      setStep("credentials")
                    }}
                  >
                    Create an account
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button
                    size="xl"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setMode("signin")
                      setStep("credentials")
                    }}
                  >
                    I already have an account
                  </Button>
                </div>

                <div className="flex items-center gap-3 my-7">
                  <div className="flex-1 h-px bg-elezaby-sand" />
                  <span className="text-[10px] text-elezaby-gold uppercase tracking-[0.28em] font-semibold">
                    or
                  </span>
                  <div className="flex-1 h-px bg-elezaby-sand" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 h-11 rounded-full border border-elezaby-sand bg-white hover:border-elezaby-gold text-sm font-semibold text-elezaby-navy transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden>
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Google
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 h-11 rounded-full border border-elezaby-sand bg-white hover:border-elezaby-gold text-sm font-semibold text-elezaby-navy transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4 fill-elezaby-navy"
                      aria-hidden
                    >
                      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.52-3.23 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    Apple
                  </button>
                </div>

                <p className="text-xs text-elezaby-taupe mt-8 font-serif italic">
                  By continuing, you agree to our{" "}
                  <a href="#" className="text-elezaby-navy gold-underline">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-elezaby-navy gold-underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
            )}

            {/* STEP: Credentials */}
            {step === "credentials" && (
              <div>
                <span className="eyebrow text-elezaby-gold mb-3 block">
                  {mode === "signup" ? "New here" : "Welcome"}
                </span>
                <h2 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy mb-2 tracking-tight">
                  {mode === "signup"
                    ? "Create your account"
                    : "Welcome back"}
                </h2>
                <p className="font-serif italic text-lg text-elezaby-taupe mb-8">
                  {mode === "signup"
                    ? "Tell us your name and set a password."
                    : "Sign in to access your orders and prescriptions."}
                </p>

                <div className="space-y-4">
                  {mode === "signup" && (
                    <div className="grid grid-cols-2 max-md:grid-cols-1 gap-3">
                      <FormField label="First name" Icon={UserIcon}>
                        <Input
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="John"
                          className="pl-10 bg-elezaby-sand/50 border-elezaby-sand focus:border-elezaby-gold max-md:min-h-11"
                        />
                      </FormField>
                      <FormField label="Last name">
                        <Input
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Doe"
                          className="bg-elezaby-sand/50 border-elezaby-sand focus:border-elezaby-gold max-md:min-h-11"
                        />
                      </FormField>
                    </div>
                  )}

                  <FormField label="Email" Icon={Mail}>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="pl-10 bg-elezaby-sand/50 border-elezaby-sand focus:border-elezaby-gold max-md:min-h-11"
                    />
                  </FormField>

                  <FormField label="Password" Icon={Lock}>
                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="pl-10 bg-elezaby-sand/50 border-elezaby-sand focus:border-elezaby-gold max-md:min-h-11"
                    />
                  </FormField>

                  {mode === "signin" && (
                    <a
                      href="#"
                      className="block text-right text-xs font-semibold text-elezaby-navy gold-underline w-fit ms-auto max-md:flex max-md:items-center max-md:min-h-11"
                    >
                      Forgot password?
                    </a>
                  )}

                  <Button
                    size="xl"
                    className="w-full bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
                    disabled={!canContinueCredentials}
                    onClick={next}
                  >
                    {mode === "signup" ? "Continue" : "Sign in"}
                    <ArrowRight className="w-4 h-4" />
                  </Button>

                  <p className="text-sm text-elezaby-taupe text-center pt-2">
                    {mode === "signup" ? (
                      <>
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setMode("signin")}
                          className="text-elezaby-navy font-semibold gold-underline"
                        >
                          Sign in
                        </button>
                      </>
                    ) : (
                      <>
                        New here?{" "}
                        <button
                          type="button"
                          onClick={() => setMode("signup")}
                          className="text-elezaby-navy font-semibold gold-underline"
                        >
                          Create an account
                        </button>
                      </>
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* STEP: Profile (sign-up only) */}
            {step === "profile" && (
              <div>
                <span className="eyebrow text-elezaby-gold mb-3 block">
                  About you
                </span>
                <h2 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy mb-2 tracking-tight">
                  A bit about you
                </h2>
                <p className="font-serif italic text-lg text-elezaby-taupe mb-8">
                  Helps us personalize. You can skip this step.
                </p>

                <div className="space-y-4">
                  <FormField label="Phone number" Icon={Phone}>
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01xxxxxxxxx"
                      className="pl-10 bg-elezaby-sand/50 border-elezaby-sand focus:border-elezaby-gold max-md:min-h-11"
                    />
                  </FormField>

                  <FormField label="Date of birth">
                    <Input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="bg-elezaby-sand/50 border-elezaby-sand focus:border-elezaby-gold max-md:min-h-11"
                    />
                  </FormField>

                  <div>
                    <span className="eyebrow text-elezaby-gold mb-2.5 block">
                      Gender
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Male", "Female", "Other"] as const).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGender(g)}
                          className={cn(
                            "h-11 rounded-full border-2 text-sm font-semibold transition-colors",
                            gender === g
                              ? "border-elezaby-gold bg-ivory text-elezaby-navy"
                              : "border-elezaby-sand text-elezaby-taupe hover:border-elezaby-gold/50"
                          )}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3">
                    <Button
                      variant="outline"
                      size="xl"
                      onClick={() => setStep("preferences")}
                      className="flex-1"
                    >
                      Skip
                    </Button>
                    <Button
                      size="xl"
                      onClick={next}
                      className="flex-1 bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP: Preferences */}
            {step === "preferences" && (
              <div>
                <span className="eyebrow text-elezaby-gold mb-3 block">
                  Tailor it
                </span>
                <h2 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy mb-2 tracking-tight">
                  What matters to you?
                </h2>
                <p className="font-serif italic text-lg text-elezaby-taupe mb-7">
                  Pick a few categories so we can curate the best edits.
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {INTERESTS.map(({ key, label, Icon }) => {
                    const active = interests.includes(key)
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleInterest(key)}
                        className={cn(
                          "inline-flex items-center gap-2 px-4 py-2.5 rounded-full border-2 text-sm font-medium transition-colors",
                          active
                            ? "border-elezaby-gold bg-ivory text-elezaby-navy"
                            : "border-elezaby-sand text-elezaby-taupe hover:border-elezaby-gold/50"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {label}
                      </button>
                    )
                  })}
                </div>

                <div className="bg-elezaby-sand rounded-3xl p-6 mb-6 space-y-3">
                  <p className="eyebrow text-elezaby-gold">Notifications</p>
                  <ToggleRow
                    label="Email updates"
                    description="Order confirmations and monthly offers"
                    checked={notifyEmail}
                    onChange={setNotifyEmail}
                  />
                  <ToggleRow
                    label="SMS alerts"
                    description="Urgent delivery & refill reminders"
                    checked={notifySms}
                    onChange={setNotifySms}
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="xl"
                    onClick={finalize}
                    className="flex-1"
                  >
                    Skip
                  </Button>
                  <Button
                    size="xl"
                    onClick={next}
                    className="flex-1 bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
                  >
                    Finish
                    <Check className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* STEP: Success */}
            {step === "success" && (
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-elezaby-gold mx-auto flex items-center justify-center mb-6 shadow-gold">
                  <Check className="w-10 h-10 text-elezaby-navy" />
                </div>
                <span className="ornament-divider mb-4">Welcome</span>
                <h2 className="font-heading text-4xl max-md:text-2xl font-semibold text-elezaby-navy mb-2 tracking-tight">
                  You're all set{firstName ? `, ${firstName}` : ""}
                </h2>
                <p className="font-serif italic text-lg text-elezaby-taupe mb-7">
                  {mode === "signup"
                    ? "Your account is ready. Let's find what keeps you well."
                    : "Welcome back. Let's keep you well."}
                </p>

                <div className="bg-elezaby-sand rounded-3xl p-6 mb-8 text-left">
                  <p className="eyebrow text-elezaby-gold mb-3">What's next</p>
                  <ul className="space-y-2.5 text-sm text-elezaby-navy">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-elezaby-gold shrink-0" />
                      Browse today's daily edits
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-elezaby-gold shrink-0" />
                      Upload a prescription for 1-hour pharmacist review
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-elezaby-gold shrink-0" />
                      Add a default delivery address from your account
                    </li>
                  </ul>
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="xl"
                    asChild
                    className="flex-1"
                  >
                    <Link to="/account">Go to account</Link>
                  </Button>
                  <Button
                    size="xl"
                    asChild
                    className="flex-1 bg-elezaby-navy hover:bg-elezaby-navy-hover text-ivory"
                  >
                    <Link to="/">
                      Start shopping
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

// ─── sub-components ────────────────────────────────────────────────────────

function FormField({
  label,
  Icon,
  children,
}: {
  label: string
  Icon?: typeof Mail
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="eyebrow text-elezaby-gold mb-2 block">{label}</span>
      <div className="relative">
        {Icon && (
          <Icon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-elezaby-gold pointer-events-none" />
        )}
        {children}
      </div>
    </label>
  )
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <p className="font-heading font-semibold text-elezaby-navy text-sm">
          {label}
        </p>
        <p className="text-xs text-elezaby-taupe mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        role="switch"
        aria-checked={checked}
        className={cn(
          "relative w-11 h-6 rounded-full transition-colors shrink-0 ml-4",
          checked ? "bg-elezaby-navy" : "bg-elezaby-sand"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-ivory shadow-sm transition-transform",
            checked && "translate-x-5"
          )}
        />
      </button>
    </div>
  )
}
