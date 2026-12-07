import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  FlaskConical,
  Pill,
  Stethoscope,
} from "lucide-react";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import {
  PublicBreadcrumb,
  PublicFooter,
} from "@/components/landing/PublicPageChrome";
import { ProviderFacilityExplorer } from "@/components/landing/SubpageInteractiveWidgets";

export const metadata: Metadata = {
  title: "For Healthcare Organizations | VitaSave",
  description:
    "One connected portal built for hospitals, standalone clinics, diagnostic laboratories, and pharmacies to coordinate check-ins, referrals, and predictable billing.",
};

const MATRIX_ROWS = [
  {
    feature: "Check-in & queue flow",
    hospital: "Multi-department & ward intake",
    clinic: "Streamlined front-desk arrival",
    lab: "Sample intake & test queues",
    pharmacy: "Walk-in & referral pickup",
  },
  {
    feature: "Patient health summary",
    hospital: "Patient-approved across departments",
    clinic: "Allergies & past meds at point of care",
    lab: "Test order context",
    pharmacy: "Active allergy alerts before dispensing",
  },
  {
    feature: "Referrals & orders",
    hospital: "Internal departments & outside partners",
    clinic: "Direct to partner labs & pharmacies",
    lab: "Receives requests, returns verified results",
    pharmacy: "Validates prescriptions cleanly",
  },
  {
    feature: "Refills & stock expiry",
    hospital: "Internal pharmacy dispensing",
    clinic: "Prescription follow-up visibility",
    lab: "Sample turnaround tracking",
    pharmacy: "Partial refills & batch expiry oversight",
  },
  {
    feature: "Pre-planned visit billing",
    hospital: "Itemized claims inside approved budget",
    clinic: "Fast payout without payment chases",
    lab: "Settled cleanly inside visit coverage",
    pharmacy: "Dispensed items verified by patient",
  },
];

const ONBOARDING_STEPS = [
  {
    number: "01",
    title: "Submit your facility application",
    description:
      "Tell us whether you operate a hospital, standalone clinic, diagnostic lab, or pharmacy.",
  },
  {
    number: "02",
    title: "Configure your branches and teams",
    description:
      "We help connect your active departments and staff roles cleanly inside one portal without unused modules.",
  },
  {
    number: "03",
    title: "Welcome VitaSave patients and referrals",
    description:
      "Confirm check-in codes at reception, exchange referrals seamlessly, and receive predictable payment.",
  },
];

export default function ForProvidersPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f9f9ff] text-[#1a1c21]">
      <PublicNavbar />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0030a0] via-[#093bbb] to-[#0f45cf] pt-10 pb-16 text-white sm:pt-14 sm:pb-24">
          <svg
            viewBox="0 0 1200 220"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full opacity-20"
            aria-hidden="true"
          >
            <path
              d="M 0 140 L 210 140 L 235 90 L 260 185 L 285 65 L 310 165 L 330 140 L 660 140 L 685 100 L 710 175 L 735 75 L 758 155 L 775 140 L 1200 140"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
            <PublicBreadcrumb currentLabel="For Providers" variant="dark" />

            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#c7f32c]">
                  For Healthcare Organizations
                </span>
                <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-white sm:text-5xl">
                  Smoother check-ins, connected referrals, and faster billing
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#dbe1ff] sm:text-lg">
                  One simple portal built for hospitals, clinics, diagnostic labs, and
                  pharmacies, without forcing your staff to juggle disconnected tools.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/provider/login"
                    className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-white py-2 pl-6 pr-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:bg-[#f3f3fa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Sign In to Provider Portal</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0030a0] text-white">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Apply to Join Network
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-[#c7f32c]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-semibold text-white">
                      Hospitals
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-[#dbe1ff]">
                      Outpatient clinics, wards, internal labs, and pharmacies connected in
                      one flow.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs sm:translate-y-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-[#c7f32c]">
                      <Stethoscope className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-semibold text-white">
                      Clinics & Specialists
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-[#dbe1ff]">
                      Run cleanly without hospital clutter while sending referrals out smoothly.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-[#c7f32c]">
                      <FlaskConical className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-semibold text-white">
                      Diagnostic Labs
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-[#dbe1ff]">
                      Structured test requests, sample tracking, and automatic verified
                      results.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs sm:translate-y-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-[#c7f32c]">
                      <Pill className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-3 text-base font-semibold text-white">
                      Pharmacies
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-[#dbe1ff]">
                      Allergy alerts before dispensing, partial refills, and expiry
                      oversight.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                Facility Walkthrough
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                Choose your care setting to inspect daily workflows
              </h2>
            </div>

            <ProviderFacilityExplorer />
          </div>
        </section>

        <section className="border-y border-[#e8e7ef] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                Side-By-Side Scope
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                What each facility manages inside VitaSave
              </h2>
            </div>

            <div className="hidden overflow-hidden rounded-3xl border border-[#e2e4f0] bg-white shadow-sm lg:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e2e4f0] bg-[#f3f3fa] text-xs font-semibold uppercase tracking-[0.12em] text-[#1a1c21]">
                    <th scope="col" className="w-1/5 px-5 py-4">
                      Area
                    </th>
                    <th scope="col" className="w-1/5 border-l border-[#e2e4f0] px-5 py-4">
                      Hospitals
                    </th>
                    <th scope="col" className="w-1/5 border-l border-[#e2e4f0] px-5 py-4">
                      Clinics & Specialists
                    </th>
                    <th scope="col" className="w-1/5 border-l border-[#e2e4f0] px-5 py-4">
                      Diagnostic Labs
                    </th>
                    <th scope="col" className="w-1/5 border-l border-[#e2e4f0] px-5 py-4">
                      Pharmacies
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e4f0]">
                  {MATRIX_ROWS.map((row) => (
                    <tr key={row.feature} className="align-top">
                      <th scope="row" className="bg-[#f9f9ff] px-5 py-4 font-semibold text-[#1a1c21]">
                        {row.feature}
                      </th>
                      <td className="border-l border-[#e2e4f0] px-5 py-4 text-[#434655]">
                        <span className="flex items-start gap-2 leading-6">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0030a0]" aria-hidden="true" />
                          <span>{row.hospital}</span>
                        </span>
                      </td>
                      <td className="border-l border-[#e2e4f0] px-5 py-4 text-[#434655]">
                        <span className="flex items-start gap-2 leading-6">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0030a0]" aria-hidden="true" />
                          <span>{row.clinic}</span>
                        </span>
                      </td>
                      <td className="border-l border-[#e2e4f0] px-5 py-4 text-[#434655]">
                        <span className="flex items-start gap-2 leading-6">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0030a0]" aria-hidden="true" />
                          <span>{row.lab}</span>
                        </span>
                      </td>
                      <td className="border-l border-[#e2e4f0] px-5 py-4 text-[#434655]">
                        <span className="flex items-start gap-2 leading-6">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0030a0]" aria-hidden="true" />
                          <span>{row.pharmacy}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4 lg:hidden">
              {MATRIX_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="rounded-2xl border border-[#e2e4f0] bg-[#f9f9ff] p-5"
                >
                  <h3 className="font-serif text-lg font-medium text-[#1a1c21]">
                    {row.feature}
                  </h3>
                  <dl className="mt-3 grid gap-3 border-t border-[#e2e4f0] pt-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0030a0]">
                        Hospitals
                      </dt>
                      <dd className="mt-0.5 text-[#434655]">{row.hospital}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0030a0]">
                        Clinics & Specialists
                      </dt>
                      <dd className="mt-0.5 text-[#434655]">{row.clinic}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0030a0]">
                        Diagnostic Labs
                      </dt>
                      <dd className="mt-0.5 text-[#434655]">{row.lab}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0030a0]">
                        Pharmacies
                      </dt>
                      <dd className="mt-0.5 text-[#434655]">{row.pharmacy}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f3f3fa] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl bg-[#002275] p-8 text-white sm:p-10 lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#c7f32c]">
                  Join VitaSave
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-white">
                  How your facility joins the network
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#cbd7ff]">
                  Whether you run a multi-branch hospital or an independent clinic, lab,
                  or pharmacy, onboarding takes three clear steps.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/provider/login"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:bg-[#f3f3fa]"
                  >
                    Sign In to Portal
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-white/35 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Apply to Join Network
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                {ONBOARDING_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-sm"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eef2ff] font-mono text-xs font-semibold text-[#0030a0]">
                      {step.number}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[#1a1c21]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#434655]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
