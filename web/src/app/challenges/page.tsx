import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  FlaskConical,
  Minus,
  Share2,
  ShieldCheck,
  Stethoscope,
  Wallet,
} from "lucide-react";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import {
  PublicBreadcrumb,
  PublicFooter,
} from "@/components/landing/PublicPageChrome";

export const metadata: Metadata = {
  title: "Challenges We Solve | VitaSave",
  description:
    "Why getting and delivering medical care feels harder than it should, and how VitaSave removes front-desk shock, repeated intake, bill anxiety, and dead-end referrals.",
};

const CHALLENGES = [
  {
    id: "challenge-01",
    number: "01",
    title: "The shock at the front desk",
    detail:
      "When medical savings sit inside your daily spending account alongside rent and groceries, an unexpected visit turns reception into a scramble.",
    resolution:
      "Dedicated health savings stay protected inside VitaSave so care funds are ready before arrival.",
    panelClass: "bg-white text-[#1a1c21]",
    mutedClass: "text-[#434655]",
    numeralClass: "text-[#1a1c21]",
    dividerClass: "border-[#e2e4f0]",
    badgeClass: "bg-[#f3f3fa] text-[#0030a0]",
    iconName: "wallet" as const,
  },
  {
    id: "challenge-02",
    number: "02",
    title: "Repeating your story from scratch",
    detail:
      "Disconnected clinic folders force patients to remember old medications, repeat allergy warnings, and pay twice for duplicate blood tests.",
    resolution:
      "Your verified allergies, prescriptions, and past summaries move with you and open only when approved.",
    panelClass: "bg-[#f3f3fa] text-[#1a1c21]",
    mutedClass: "text-[#434655]",
    numeralClass: "text-[#1a1c21]",
    dividerClass: "border-[#d8daea]",
    badgeClass: "bg-white text-[#0030a0]",
    iconName: "file" as const,
  },
  {
    id: "challenge-03",
    number: "03",
    title: "Bill anxiety and payment delays",
    detail:
      "Families worry about surprise add-on charges after care ends, while clinic teams lose hours chasing delayed payment approvals.",
    resolution:
      "Every visit starts within a pre-planned budget ceiling and settles once you confirm the itemized summary.",
    panelClass: "bg-[#0f45cf] text-white",
    mutedClass: "text-[#dbe1ff]",
    numeralClass: "text-white",
    dividerClass: "border-white/25",
    badgeClass: "bg-white/15 text-[#c7f32c]",
    iconName: "shield" as const,
  },
  {
    id: "challenge-04",
    number: "04",
    title: "Dead-end referrals",
    detail:
      "When a doctor sends a patient to an outside lab or pharmacy, paper requests go missing and test results rarely flow back cleanly.",
    resolution:
      "Doctors route structured lab orders and prescriptions straight to partner facilities or clean printable slips.",
    panelClass: "bg-[#002275] text-white",
    mutedClass: "text-[#cbd7ff]",
    numeralClass: "text-white",
    dividerClass: "border-white/20",
    badgeClass: "bg-white/15 text-[#c7f32c]",
    iconName: "share" as const,
  },
];

const VISIT_COMPARISON = [
  {
    stage: "Before you arrive",
    before: "Uncertainty about whether household money can cover the visit.",
    withVitaSave:
      "Dedicated health wallet set aside in advance, with a clear visit budget selected upfront.",
  },
  {
    stage: "At clinic reception",
    before: "Long intake forms and awkward deposit negotiations at the front desk.",
    withVitaSave:
      "Share a quick check-in code so staff verify coverage and see approved history right away.",
  },
  {
    stage: "Lab & pharmacy referrals",
    before: "Handwritten slips that can be lost, misread, or re-ordered unnecessarily.",
    withVitaSave:
      "Orders route directly to partner labs and pharmacies, with printable backup anytime.",
  },
  {
    stage: "After your visit",
    before: "Unexpected follow-on charges or delayed billing follow-ups for staff.",
    withVitaSave:
      "Review an itemized bill inside your budget ceiling; unspent money returns straight to your wallet.",
  },
];

function ChallengeIcon({ name }: { name: "wallet" | "file" | "shield" | "share" }) {
  switch (name) {
    case "wallet":
      return <Wallet className="h-5 w-5" aria-hidden="true" />;
    case "file":
      return <FileText className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "share":
      return <Share2 className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function ChallengesPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f9f9ff] text-[#1a1c21]">
      <PublicNavbar />

      <main>
        <section className="relative overflow-hidden border-b border-[#e8e7ef] bg-white pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <PublicBreadcrumb currentLabel="Challenges" />

            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full bg-[#f3f3fa] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                  The Challenge
                </span>
                <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#1a1c21] sm:text-5xl">
                  Why getting and delivering care feels harder than it should
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#434655] sm:text-lg">
                  Seeking or delivering medical care should not be slowed down by missing
                  records, surprise bills, or disconnected referrals. See every gap we
                  bridge across the visit journey.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/how-it-works"
                    className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#0030a0] py-2 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0]"
                  >
                    <span>See How VitaSave Works</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0030a0]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#e2e4f0] bg-white px-6 py-2.5 text-sm font-semibold text-[#1a1c21] transition-colors hover:border-[#0030a0] hover:text-[#0030a0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0]"
                  >
                    Apply to Join Network
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  aria-label="Connected healthcare flow visualization"
                  className="relative overflow-hidden rounded-3xl border border-[#e2e4f0] bg-gradient-to-b from-[#f4f7ff] via-[#f9f9ff] to-white p-6 shadow-[0_18px_48px_-20px_rgba(0,48,160,0.16)] sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                      Closing the four broken handoffs
                    </p>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#434655] shadow-xs">
                      Connected Visit Loop
                    </span>
                  </div>

                  <div className="relative mt-6 pt-2 pb-4">
                    <svg
                      viewBox="0 0 560 210"
                      className="h-auto w-full"
                      aria-hidden="true"
                    >
                      <defs>
                        <pattern
                          id="challenge-dots"
                          width="14"
                          height="14"
                          patternUnits="userSpaceOnUse"
                        >
                          <circle cx="2" cy="2" r="1.3" fill="#c4cde8" />
                        </pattern>
                      </defs>
                      <ellipse
                        cx="280"
                        cy="155"
                        rx="240"
                        ry="110"
                        fill="url(#challenge-dots)"
                        opacity="0.7"
                      />
                      <path
                        d="M 85 130 C 130 35, 220 35, 265 90"
                        fill="none"
                        stroke="#0f45cf"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                        opacity="0.75"
                      />
                      <path
                        d="M 275 88 C 325 25, 425 40, 470 132"
                        fill="none"
                        stroke="#0030a0"
                        strokeWidth="2"
                        opacity="0.8"
                      />
                      <path
                        d="M 110 148 C 210 190, 355 190, 450 148"
                        fill="none"
                        stroke="#516600"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        opacity="0.65"
                      />
                      <circle cx="85" cy="130" r="6" fill="#0f45cf" />
                      <circle cx="270" cy="88" r="6" fill="#0030a0" />
                      <circle cx="470" cy="132" r="6" fill="#0f45cf" />
                    </svg>

                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href="#challenge-01"
                        className="group flex items-center gap-3 rounded-full border border-[#e2e4f0] bg-white px-4 py-2.5 shadow-sm transition-colors hover:border-[#0030a0]"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0030a0] text-white">
                          <Wallet className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-[#1a1c21] group-hover:text-[#0030a0]">
                          01. Dedicated Health Wallet
                        </span>
                      </a>

                      <a
                        href="#challenge-02"
                        className="group flex items-center gap-3 rounded-full border border-[#e2e4f0] bg-white px-4 py-2.5 shadow-sm transition-colors hover:border-[#0030a0]"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f45cf] text-white">
                          <Stethoscope className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-[#1a1c21] group-hover:text-[#0030a0]">
                          02. Approved History at Desk
                        </span>
                      </a>

                      <a
                        href="#challenge-03"
                        className="group flex items-center gap-3 rounded-full border border-[#e2e4f0] bg-white px-4 py-2.5 shadow-sm transition-colors hover:border-[#0030a0]"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#516600] text-white">
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-[#1a1c21] group-hover:text-[#0030a0]">
                          03. Upfront Visit Budget Cap
                        </span>
                      </a>

                      <a
                        href="#challenge-04"
                        className="group flex items-center gap-3 rounded-full border border-[#e2e4f0] bg-white px-4 py-2.5 shadow-sm transition-colors hover:border-[#0030a0]"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#002275] text-white">
                          <FlaskConical className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-[#1a1c21] group-hover:text-[#0030a0]">
                          04. Connected Lab & Pharmacy
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0] shadow-xs">
                Four Friction Points
              </span>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                Where everyday care breaks down, and how each barrier resolves
              </h2>
            </div>

            <div className="grid overflow-hidden rounded-3xl border border-[#e2e4f0] shadow-[0_18px_48px_-20px_rgba(0,48,160,0.16)] md:grid-cols-2 lg:grid-cols-4">
              {CHALLENGES.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className={`flex flex-col justify-between p-7 sm:p-8 ${item.panelClass}`}
                >
                  <div>
                    <p
                      className={`font-sans text-5xl font-bold tracking-tight ${item.numeralClass}`}
                    >
                      {item.number}
                    </p>
                    <h3 className="mt-4 text-lg font-bold leading-snug">{item.title}</h3>
                    <div className={`my-4 border-t ${item.dividerClass}`} />
                    <p className={`text-sm leading-6 ${item.mutedClass}`}>
                      {item.detail}
                    </p>
                    <p className="mt-4 text-xs font-semibold leading-5 opacity-95">
                      Fix: {item.resolution}
                    </p>
                  </div>

                  <div className="mt-8">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.badgeClass}`}
                    >
                      <ChallengeIcon name={item.iconName} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#e8e7ef] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                Visit Comparison
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1a1c21] sm:text-4xl">
                What changes across a complete medical visit
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#434655]">
                Compare an uncoordinated clinic visit with a connected VitaSave visit
                from preparation through settlement.
              </p>
            </div>

            <div className="hidden overflow-hidden rounded-3xl border border-[#e2e4f0] bg-white shadow-sm md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e2e4f0] bg-[#f3f3fa] text-xs font-semibold uppercase tracking-[0.12em] text-[#1a1c21]">
                    <th scope="col" className="w-1/4 px-6 py-4">
                      Visit Stage
                    </th>
                    <th
                      scope="col"
                      className="w-[37.5%] border-l border-[#e2e4f0] px-6 py-4 text-[#434655]"
                    >
                      Without VitaSave
                    </th>
                    <th
                      scope="col"
                      className="w-[37.5%] border-l border-[#e2e4f0] bg-[#0030a0] px-6 py-4 text-white"
                    >
                      With VitaSave
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e4f0]">
                  {VISIT_COMPARISON.map((row) => (
                    <tr key={row.stage} className="align-top">
                      <th scope="row" className="px-6 py-5 font-semibold text-[#1a1c21]">
                        {row.stage}
                      </th>
                      <td className="border-l border-[#e2e4f0] px-6 py-5 text-[#434655]">
                        <span className="flex items-start gap-2.5 leading-6">
                          <Minus
                            className="mt-1 h-4 w-4 shrink-0 text-[#434655]/70"
                            aria-hidden="true"
                          />
                          <span>{row.before}</span>
                        </span>
                      </td>
                      <td className="border-l border-[#e2e4f0] bg-[#f9f9ff] px-6 py-5 text-[#1a1c21]">
                        <span className="flex items-start gap-2.5 font-medium leading-6">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#0030a0]"
                            aria-hidden="true"
                          />
                          <span>{row.withVitaSave}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4 md:hidden">
              {VISIT_COMPARISON.map((row) => (
                <div
                  key={row.stage}
                  className="rounded-2xl border border-[#e2e4f0] bg-[#f9f9ff] p-5"
                >
                  <h3 className="font-serif text-xl font-medium text-[#1a1c21]">
                    {row.stage}
                  </h3>
                  <dl className="mt-4 space-y-3 border-t border-[#e2e4f0] pt-3 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#434655]">
                        Without VitaSave
                      </dt>
                      <dd className="mt-1 leading-6 text-[#434655]">{row.before}</dd>
                    </div>
                    <div className="rounded-xl bg-white p-3">
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0030a0]">
                        With VitaSave
                      </dt>
                      <dd className="mt-1 font-medium leading-6 text-[#1a1c21]">
                        {row.withVitaSave}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f3f3fa] py-16">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#e2e4f0] bg-white p-8 shadow-sm sm:p-10 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-medium text-[#1a1c21] sm:text-3xl">
                  Ready to see the solution step by step?
                </h2>
                <p className="mt-2 text-base text-[#434655]">
                  Walk through the four-stage journey for patients and healthcare teams, or
                  jump directly to the guide built for your role.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/how-it-works"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0030a0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf]"
                >
                  Explore How It Works
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/for-patients"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#e2e4f0] bg-white px-6 py-3 text-sm font-semibold text-[#1a1c21] transition-colors hover:border-[#0030a0] hover:text-[#0030a0]"
                >
                  For Patients & Families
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
