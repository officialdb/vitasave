import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarCheck2,
  CheckCircle2,
  FileText,
  FlaskConical,
  Home,
  Menu,
  Pill,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wallet,
} from "lucide-react";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import {
  PublicBreadcrumb,
  PublicFooter,
} from "@/components/landing/PublicPageChrome";
import { PatientJourneyTabs } from "@/components/landing/SubpageInteractiveWidgets";

export const metadata: Metadata = {
  title: "For Patients & Families | VitaSave",
  description:
    "Set aside dedicated medical savings, lock in visit budgets before care, share allergies and prescriptions only when you say so, and empower trusted caregivers.",
};

const BUDGET_OUTCOMES = [
  {
    title: "Dedicated Health Wallet",
    description:
      "Build medical savings separate from rent, groceries, and everyday spending money so health costs never catch your household off guard.",
  },
  {
    title: "Pre-Planned Visit Budgets",
    description:
      "Set a clear spending limit before walking into a clinic, hospital, lab, or pharmacy, and share a quick check-in code at reception.",
  },
  {
    title: "Approve Every Charge Yourself",
    description:
      "Review an itemized visit summary and explicitly confirm payment. If your visit costs less than planned, the leftover money stays in your wallet.",
  },
];

const CARE_OUTCOMES = [
  {
    title: "Portable Health History",
    description:
      "Keep allergies, prescriptions, and lab summaries organized in one place and decide which doctors or facilities can view them.",
  },
  {
    title: "Trusted Caregiver Support",
    description:
      "Give a spouse, parent, or trusted adult child permission to help coordinate appointments, check-in approvals, and follow-ups.",
  },
  {
    title: "Connected Care Network",
    description:
      "Move smoothly across participating hospitals, clinics, diagnostic labs, and pharmacies, or carry crisp printable referrals anywhere.",
  },
];

export default function ForPatientsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f9f9ff] text-[#1a1c21]">
      <PublicNavbar />

      <main>
        <section className="relative overflow-hidden border-b border-[#e8e7ef] bg-gradient-to-b from-[#eef2ff] via-[#f6f7fe] to-[#f9f9ff] pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <PublicBreadcrumb currentLabel="For Patients" />

            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0] shadow-xs">
                  For Patients and Families
                </span>
                <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#1a1c21] sm:text-5xl">
                  Better access, clearer costs, and calmer care visits
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#434655] sm:text-lg">
                  Whether you are visiting a family doctor, picking up medication, or
                  caring for an aging parent, VitaSave keeps healthcare understandable,
                  predictable, and completely under your control.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#0030a0] py-2 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0]"
                  >
                    <span>Get the Patient App</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0030a0]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#e2e4f0] bg-white px-6 py-2.5 text-sm font-semibold text-[#1a1c21] transition-colors hover:border-[#0030a0] hover:text-[#0030a0]"
                  >
                    See How a Visit Works
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  aria-label="Patient App overview preview"
                  className="mx-auto w-full max-w-[360px] rounded-[2.75rem] border-[6px] border-[#1a1c21] bg-white p-3.5 shadow-[0_28px_70px_-20px_rgba(0,48,160,0.28)]"
                >
                  <div className="rounded-[2rem] bg-[#f9f9ff] px-4 pt-2 pb-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#1a1c21]">
                      <span>9:41</span>
                      <span
                        aria-hidden="true"
                        className="h-4 w-20 rounded-full bg-[#1a1c21]"
                      />
                      <span className="font-mono text-[10px] text-[#0030a0]">App</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <Menu className="h-4 w-4 text-[#434655]" aria-hidden="true" />
                      <span className="rounded-full bg-white p-1.5 shadow-xs">
                        <Bell className="h-3.5 w-3.5 text-[#0030a0]" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-3">
                      <p className="text-xs text-[#434655]">Good morning,</p>
                      <p className="text-lg font-bold leading-snug text-[#1a1c21]">
                        Plan ahead for{" "}
                        <span className="text-[#0030a0]">every visit.</span>
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-full border border-[#e2e4f0] bg-white px-3 py-2 text-[11px] text-[#434655]">
                      <span className="flex items-center gap-1.5">
                        <Search className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Find clinics, labs, pharmacies...</span>
                      </span>
                      <SlidersHorizontal className="h-3.5 w-3.5 text-[#0030a0]" aria-hidden="true" />
                    </div>

                    <div className="mt-3.5 rounded-2xl bg-gradient-to-br from-[#0030a0] to-[#0f45cf] p-4 text-white">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold">Dedicated Health Wallet</p>
                          <p className="mt-1 text-[11px] leading-4 text-[#dbe1ff]">
                            Separate from rent and daily bills. Set a clear visit limit upfront.
                          </p>
                        </div>
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#c7f32c]">
                          <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0030a0]">
                        <span>Set Visit Budget</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-semibold text-[#1a1c21]">Care Tools</p>
                      <div className="mt-2 grid grid-cols-4 gap-2 text-center">
                        <div className="rounded-xl border border-[#e8e7ef] bg-white p-2">
                          <span className="mx-auto inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef2ff] text-[#0030a0]">
                            <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1 block text-[10px] font-semibold text-[#1a1c21]">
                            Wallet
                          </span>
                        </div>
                        <div className="rounded-xl border border-[#e8e7ef] bg-white p-2">
                          <span className="mx-auto inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef2ff] text-[#0030a0]">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1 block text-[10px] font-semibold text-[#1a1c21]">
                            Budget
                          </span>
                        </div>
                        <div className="rounded-xl border border-[#e8e7ef] bg-white p-2">
                          <span className="mx-auto inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef2ff] text-[#0030a0]">
                            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1 block text-[10px] font-semibold text-[#1a1c21]">
                            Labs
                          </span>
                        </div>
                        <div className="rounded-xl border border-[#e8e7ef] bg-white p-2">
                          <span className="mx-auto inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef2ff] text-[#0030a0]">
                            <Pill className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span className="mt-1 block text-[10px] font-semibold text-[#1a1c21]">
                            Meds
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#e8e7ef] bg-white p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eef2ff] text-[#0030a0]">
                            <Users className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-[#1a1c21]">
                              Trusted Caregiver Access
                            </p>
                            <p className="text-[10px] text-[#434655]">
                              Allergies & summaries shared only by you
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#e9f0ff] px-2.5 py-0.5 text-[10px] font-semibold text-[#0030a0]">
                          Active
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-around border-t border-[#e8e7ef] pt-2.5 text-[10px] font-medium text-[#434655]">
                      <span className="flex flex-col items-center gap-0.5 text-[#0030a0]">
                        <Home className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Home</span>
                      </span>
                      <span className="flex flex-col items-center gap-0.5">
                        <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Wallet</span>
                      </span>
                      <span className="flex flex-col items-center gap-0.5">
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>History</span>
                      </span>
                      <span className="flex flex-col items-center gap-0.5">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Family</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                Everyday Journeys
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                Choose a care moment to follow it from start to finish
              </h2>
            </div>

            <PatientJourneyTabs />
          </div>
        </section>

        <section className="border-y border-[#e8e7ef] bg-[#f9f9ff] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                What Matters Most
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                Financial peace of mind paired with continuous care
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#e2e4f0] bg-white p-7 shadow-sm sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#0030a0]">
                    <Wallet className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                    Part 01 / Your Money & Budget
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  {BUDGET_OUTCOMES.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#f9f9ff] p-4 sm:p-5"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#0030a0]"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="text-base font-semibold text-[#1a1c21]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-[#434655]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#e2e4f0] bg-white p-7 shadow-sm sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f1f6db] text-[#516600]">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#516600]">
                    Part 02 / Your Health & Family
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  {CARE_OUTCOMES.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-[#f9f9ff] p-4 sm:p-5"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#516600]"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="text-base font-semibold text-[#1a1c21]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-[#434655]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#e2e4f0] bg-[#f9f9ff] p-8 sm:p-10 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-medium text-[#1a1c21] sm:text-3xl">
                  Request early access to the Patient App
                </h2>
                <p className="mt-2 text-base text-[#434655]">
                  Leave your contact details or check common questions before you get started.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0030a0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf]"
                >
                  Get the Patient App
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/faq"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#e2e4f0] bg-white px-6 py-3 text-sm font-semibold text-[#1a1c21] transition-colors hover:border-[#0030a0] hover:text-[#0030a0]"
                >
                  Read Patient FAQ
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
