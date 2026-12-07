import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Stethoscope,
  Wallet,
} from "lucide-react";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import {
  PublicBreadcrumb,
  PublicFooter,
} from "@/components/landing/PublicPageChrome";
import { WorkflowInteractiveStepper } from "@/components/landing/SubpageInteractiveWidgets";

export const metadata: Metadata = {
  title: "How It Works | VitaSave",
  description:
    "Four simple steps from planning health savings to approving itemized bills across connected clinics, hospitals, labs, and pharmacies.",
};

const WAVE_STEPS = [
  {
    step: "1",
    title: "Plan ahead",
    detail:
      "Keep health money separate from daily bills and find participating clinics, labs, and pharmacies nearby.",
    icon: "wallet" as const,
    offsetClass: "lg:pt-12",
  },
  {
    step: "2",
    title: "Set your visit budget",
    detail:
      "Decide your spending limit before arriving and share your quick check-in code at reception.",
    icon: "credit" as const,
    offsetClass: "lg:pt-0",
  },
  {
    step: "3",
    title: "Receive coordinated care",
    detail:
      "Doctors review allergies you approved and send lab tests or prescriptions straight to partners.",
    icon: "care" as const,
    offsetClass: "lg:pt-12",
  },
  {
    step: "4",
    title: "Approve and close",
    detail:
      "Review the itemized bill inside your budget ceiling; any unused money stays inside your wallet.",
    icon: "shield" as const,
    offsetClass: "lg:pt-0",
  },
];

const SAFEGUARDS = [
  {
    number: "01",
    title: "No surprise charges, ever",
    description:
      "Every provider charge stays within the visit budget you approved upfront. If your visit costs less than planned, the leftover money stays safely in your wallet.",
  },
  {
    number: "02",
    title: "You control your medical records",
    description:
      "Originating clinics keep their clinical notes intact while you decide which doctors or facilities can view your allergies, prescriptions, and test summaries.",
  },
  {
    number: "03",
    title: "Referrals that close the loop",
    description:
      "Send electronic referrals, lab orders, and prescriptions directly to partner facilities, or generate clean printable referrals for outside providers.",
  },
];

function WaveStepIcon({ name }: { name: "wallet" | "credit" | "care" | "shield" }) {
  switch (name) {
    case "wallet":
      return <Wallet className="h-5 w-5" aria-hidden="true" />;
    case "credit":
      return <CreditCard className="h-5 w-5" aria-hidden="true" />;
    case "care":
      return <Stethoscope className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f9f9ff] text-[#1a1c21]">
      <PublicNavbar />

      <main>
        <section className="relative overflow-hidden border-b border-[#e8e7ef] bg-white pt-10 pb-16 sm:pt-14 sm:pb-24">
          <svg
            viewBox="0 0 1200 500"
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-full w-full max-w-6xl opacity-75"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="archGlow" cx="50%" cy="35%" r="55%">
                <stop offset="0%" stopColor="#dbe4ff" stopOpacity="0.65" />
                <stop offset="65%" stopColor="#eef2ff" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="600" cy="240" r="320" fill="url(#archGlow)" />
            <circle
              cx="600"
              cy="250"
              r="210"
              fill="none"
              stroke="#dbe4ff"
              strokeWidth="1.5"
            />
            <circle
              cx="600"
              cy="250"
              r="300"
              fill="none"
              stroke="#e8ecf9"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
            <div className="flex justify-center">
              <PublicBreadcrumb currentLabel="How It Works" />
            </div>

            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center rounded-full border border-[#e2e4f0] bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0] shadow-xs">
                How The Network Works
              </span>
              <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#1a1c21] sm:text-5xl">
                Four simple steps from planning to settled care
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#434655] sm:text-lg">
                VitaSave connects dedicated medical savings with check-in, clinical care,
                partner referrals, and itemized payment approval in one continuous flow.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="#walkthrough"
                  className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#0030a0] py-2 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0]"
                >
                  <span>Explore Step-by-Step Screens</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0030a0]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-[48px] items-center rounded-full border border-[#e2e4f0] bg-white px-6 py-2.5 text-sm font-semibold text-[#1a1c21] transition-colors hover:border-[#0030a0] hover:text-[#0030a0]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                The Care Curve
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                One continuous path before, during, and after your visit
              </h2>
            </div>

            <div className="relative mt-14">
              <svg
                viewBox="0 0 1200 180"
                className="pointer-events-none absolute top-4 left-0 hidden h-40 w-full lg:block"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="waveLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0f45cf" stopOpacity="0.25" />
                    <stop offset="50%" stopColor="#0030a0" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#0f45cf" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <path
                  d="M 60 125 C 210 125, 290 42, 430 42 C 580 42, 650 125, 790 125 C 930 125, 1000 42, 1140 42"
                  fill="none"
                  stroke="url(#waveLineGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <ol
                aria-label="Four stages overview"
                className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6"
              >
                {WAVE_STEPS.map((item) => (
                  <li key={item.step} className={`relative ${item.offsetClass}`}>
                    <div className="relative overflow-hidden rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_12px_34px_-16px_rgba(0,48,160,0.12)]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2 right-4 font-sans text-7xl font-bold leading-none text-[#f3f3fa] select-none"
                      >
                        {item.step}
                      </span>

                      <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0030a0] text-white shadow-sm">
                        <WaveStepIcon name={item.icon} />
                      </div>

                      <p className="relative mt-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                        Step 0{item.step}
                      </p>
                      <h3 className="relative mt-1 font-serif text-xl font-medium text-[#1a1c21]">
                        {item.title}
                      </h3>
                      <p className="relative mt-2 text-sm leading-6 text-[#434655]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="walkthrough" className="border-y border-[#e8e7ef] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                Interactive Walkthrough
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                Both sides of every care step
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#434655]">
                Switch steps below to compare what patients confirm in the app alongside
                what reception and clinicians see in the portal.
              </p>
            </div>

            <WorkflowInteractiveStepper />
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0030a0] to-[#0f45cf] p-8 text-white shadow-[0_20px_50px_-20px_rgba(0,48,160,0.45)] sm:p-12 lg:p-14">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#c7f32c]">
                  Built-In Safeguards
                </span>
                <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
                  Protection built into every single visit
                </h2>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {SAFEGUARDS.map((item) => (
                  <div
                    key={item.number}
                    className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#c7f32c]">
                        SAFEGUARD {item.number}
                      </span>
                      <CheckCircle2
                        className="h-4 w-4 text-[#c7f32c]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#dbe1ff]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f3f3fa] py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:px-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#e2e4f0] bg-white p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                For Families
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1a1c21]">
                Ready to plan ahead for medical care?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#434655]">
                Explore patient benefits, caregiver permissions, and everyday care journeys.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/for-patients"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0030a0] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf]"
                >
                  Explore For Patients
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e2e4f0] bg-white p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#516600]">
                For Facilities
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1a1c21]">
                Running a hospital, clinic, lab, or pharmacy?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#434655]">
                See how each department operates inside VitaSave or sign in directly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/for-providers"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#e2e4f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1a1c21] transition-colors hover:border-[#0030a0] hover:text-[#0030a0]"
                >
                  Explore For Providers
                </Link>
                <Link
                  href="/provider/login"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#1a1c21] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0030a0]"
                >
                  Provider Portal Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
