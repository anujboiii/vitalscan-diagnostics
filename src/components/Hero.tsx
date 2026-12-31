import {
  ArrowRight,
  Clock,
  FileCheck2,
  Home,
  ShieldCheck,
} from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/90 via-white to-white"
    >
      {/* Subtle ambient background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] h-[520px] w-[520px] rounded-full bg-teal-100/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[360px] w-[360px] rounded-full bg-navy-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-7">
            <h1 className="text-[40px] sm:text-[52px] lg:text-[58px] font-extrabold leading-[1.06] tracking-[-0.03em] text-navy-900">
              Your Health Deserves Clarity.
            </h1>

            <p className="text-[17px] sm:text-[19px] leading-relaxed text-slate-600 max-w-xl">
              Advanced diagnostics. Trusted insights. Better healthcare decisions.
              Explore preventive health packages, individual blood tests, and
              convenient home sample collection in one streamlined experience.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                id="hero-book-btn"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_25px_-10px_rgba(11,37,69,0.55)] hover:bg-navy-800 active:scale-[0.99] transition-all"
              >
                Book a Test
                <ArrowRight className="h-4.5 w-4.5 text-teal-400" />
              </button>

              <a
                href="#packages"
                id="hero-packages-btn"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-[15px] font-semibold text-navy-900 hover:border-teal-600 hover:text-teal-700 hover:bg-teal-50/40 transition-all"
              >
                Explore Health Packages
              </a>
            </div>

            {/* Subtle Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200/80">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <Home className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold text-navy-900">Home Collection</p>
                  <p className="text-[12px] text-slate-500">Scheduled morning slots</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-900">
                  <FileCheck2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold text-navy-900">Digital Reports</p>
                  <p className="text-[12px] text-slate-500">Clear online access</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold text-navy-900">Demo Experience</p>
                  <p className="text-[12px] text-slate-500">Simulated brand preview</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Imagery & Floating Cards */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[580px]">
              {/* Main laboratory photography */}
              <div className="relative overflow-hidden rounded-[24px] bg-slate-100 shadow-[0_24px_60px_-20px_rgba(11,37,69,0.22)] ring-1 ring-slate-200/80 aspect-[4/3]">
                <img
                  src="./images/hero-lab.jpg"
                  alt="Clinical pathologist operating an automated diagnostic analyzer in a bright modern laboratory"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/35 to-transparent"
                />
              </div>

              {/* Floating Card 1: Top-left turnaround info */}
              <div className="animate-float-slow hidden sm:flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_14px_35px_-12px_rgba(11,37,69,0.2)] ring-1 ring-slate-200/80 absolute -left-5 top-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-medium text-slate-500">Typical Demo Turnaround</p>
                  <p className="text-[14px] font-bold text-navy-900">Same-Day Routine Reports</p>
                </div>
              </div>

              {/* Floating Card 2: Bottom-right digital preview */}
              <div className="animate-float-slower flex items-center gap-3.5 rounded-2xl bg-navy-900 px-4.5 py-3.5 text-white shadow-[0_18px_40px_-14px_rgba(11,37,69,0.45)] absolute right-3 -bottom-5 sm:-right-4 sm:bottom-6 max-w-[260px]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-400">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                    Online Report Portal
                  </p>
                  <p className="text-[13.5px] font-semibold leading-snug text-white">
                    Structured results ready to review
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
