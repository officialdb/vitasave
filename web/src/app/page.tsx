import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ClipboardCheck,
  FileText,
  FlaskConical,
  Headphones,
  Hospital,
  Mail,
  MapPin,
  Pill,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Users,
  Wallet,
} from "lucide-react";

import {
  ContactInquiryForm,
  FaqAccordion,
  LandingShowcase,
  type FaqEntry,
} from "@/components/landing/LandingInteractiveSections";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import { PublicFooter } from "@/components/landing/PublicPageChrome";
import { ScrollReveal } from "@/components/landing/ScrollReveal";

const HEALTHCARE_PROBLEMS = [
  {
    number: "01",
    icon: Wallet,
    title: "The shock at the front desk",
    body: "When medical money sits in the same account as rent, groceries, and daily bills, an unexpected hospital visit becomes a financial scramble. Families delay checkups simply because they aren't sure what they can afford.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Repeating your story from scratch",
    body: "Paper folders and disconnected clinic systems force patients to remember old medications, explain the same allergies repeatedly, and pay for duplicate lab tests.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Bill anxiety and payment delays",
    body: "Patients worry about surprise charges after a visit, while clinics and hospitals lose valuable hours chasing payment approvals and sorting out messy bills.",
  },
  {
    number: "04",
    icon: Stethoscope,
    title: "Dead-end referrals",
    body: "When a doctor sends a patient to a lab or pharmacy across town, test orders and results rarely make it back smoothly, leaving patients to play messenger between facilities.",
  },
];

const APPROACH_PILLARS = [
  {
    icon: ShieldCheck,
    tone: "success" as const,
    title: "You control your medical records",
    body: "Originating clinics keep their clinical notes intact while you decide which doctors or facilities can view your health summary.",
  },
  {
    icon: Wallet,
    tone: "primary" as const,
    title: "No surprise charges, ever",
    body: "Every provider charge stays within the visit budget you approved upfront. If your visit costs less than planned, the leftover money stays safely in your wallet.",
  },
  {
    icon: Building2,
    tone: "primary" as const,
    title: "Built to fit every facility",
    body: "Large hospitals can connect internal labs, pharmacies, and wards under one roof, while standalone clinics, labs, and pharmacies run independently with zero clutter.",
  },
  {
    icon: Stethoscope,
    tone: "primary" as const,
    title: "Referrals that close the loop",
    body: "Send electronic referrals, lab orders, and prescriptions directly to partner facilities, or generate clean printable referrals for outside providers.",
  },
];

const FACILITY_AUDIENCES = [
  {
    icon: Hospital,
    title: "Hospitals",
    description:
      "Connect outpatient clinics, inpatient wards, internal labs, and pharmacies so patients move faster and billing stays transparent.",
  },
  {
    icon: Stethoscope,
    title: "Clinics and Specialists",
    description:
      "Spend less time on intake paperwork and more time treating patients with complete, patient-approved medical histories.",
  },
  {
    icon: FlaskConical,
    title: "Diagnostic Laboratories",
    description:
      "Receive clear test requests directly from doctors, track samples smoothly, and send verified results back without delays.",
  },
  {
    icon: Pill,
    title: "Pharmacies",
    description:
      "Validate prescriptions instantly, check patient allergies before dispensing, manage partial refills, and stay ahead of stock expiry.",
  },
];

const PATIENT_BENEFITS = [
  "Build dedicated medical savings separate from your daily spending money.",
  "Set a clear visit budget before arriving at a clinic, hospital, lab, or pharmacy.",
  "Approve every charge explicitly, with no hidden fees or unexpected deductions.",
  "Keep your allergies, prescriptions, and lab summaries organized in one place.",
  "Give trusted family members permission to help manage appointments and visit approvals.",
  "Visit participating hospitals, clinics, labs, and pharmacies in one connected network.",
];

const PROVIDER_BENEFITS = [
  {
    title: "Hospitals and Clinics",
    icon: Building2,
    points: [
      "Manage patient check-ins, queues, and ward admissions smoothly.",
      "View patient-approved medical history at the point of care.",
      "Send direct referrals to labs, pharmacies, or specialists.",
    ],
  },
  {
    title: "Diagnostic Laboratories",
    icon: FlaskConical,
    points: [
      "Receive structured test requests directly from referring doctors.",
      "Track every sample cleanly from collection through supervisor sign-off.",
      "Return approved results automatically to the care team.",
    ],
  },
  {
    title: "Pharmacies",
    icon: Pill,
    points: [
      "View clear prescriptions alongside patient allergy alerts before dispensing.",
      "Support full or partial refills accurately with clear history.",
      "Track batch expiry and stock levels across branches.",
    ],
  },
];

const NETWORK_STEPS = [
  {
    num: "1",
    step: "01",
    title: "Plan ahead",
    body: "Set aside health funds in your VitaSave wallet and browse trusted hospitals, clinics, labs, and pharmacies whenever you need care.",
    offsetClass: "lg:mt-10",
  },
  {
    num: "2",
    step: "02",
    title: "Set your visit budget",
    body: "Before or at check-in, choose how much to allocate for your visit and share your quick check-in code with the front desk.",
    offsetClass: "lg:mt-0",
  },
  {
    num: "3",
    step: "03",
    title: "Receive coordinated care",
    body: "Your care team views the medical history you approved, treats you, and sends any lab tests or prescriptions directly where they need to go.",
    offsetClass: "lg:mt-10",
  },
  {
    num: "4",
    step: "04",
    title: "Approve and close",
    body: "Review an itemized summary of your visit and approve payment within your budget. Any unused funds stay right in your wallet.",
    offsetClass: "lg:mt-0",
  },
];

const LANDING_FAQS: FaqEntry[] = [
  {
    question: "Who is VitaSave built for?",
    answer:
      "VitaSave is built for individuals and families planning for everyday and unexpected medical costs, alongside hospitals, clinics, diagnostic labs, and pharmacies that want smoother visits and clearer billing.",
  },
  {
    question: "Who controls access to my medical records?",
    answer:
      "You do. Originating clinics keep their clinical notes intact, and you decide which doctors, labs, or facilities can view your health summary and for how long.",
  },
  {
    question: "How does a clinic use VitaSave if it doesn't have its own lab or pharmacy?",
    answer:
      "Every clinic runs with only the tools it uses. If a clinic doesn't have an in-house lab or pharmacy, doctors can send referrals straight to partner VitaSave labs and pharmacies or print clean referral slips for outside providers.",
  },
  {
    question: "Can a provider ever charge more than I approved for a visit?",
    answer:
      "No. Every provider bill must stay inside the visit budget you approved upfront. If follow-up care is needed later, you or your trusted caregiver must approve any extra amount first.",
  },
  {
    question: "How do hospitals, clinics, labs, and pharmacies join the VitaSave network?",
    answer:
      "Facility managers can sign in through the Provider Portal or reach out to our onboarding team below. Once your facility details are verified, your staff can start welcoming patients right away.",
  },
];

export default function PublicLandingPage() {
  return (
    <div className="min-h-screen bg-[#f9f9ff] text-[#1a1c21]">
      <PublicNavbar />

      <main id="main-content">
        {/* 1. Hero Section */}
        <section className="relative overflow-x-clip bg-white px-4 pt-12 pb-16 sm:px-6 md:pt-20 md:pb-24">
          <svg
            viewBox="0 0 1200 540"
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-full w-full max-w-6xl opacity-75"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="homeArchGlow" cx="50%" cy="32%" r="54%">
                <stop offset="0%" stopColor="#dbe4ff" stopOpacity="0.65" />
                <stop offset="65%" stopColor="#eef2ff" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="600" cy="240" r="340" fill="url(#homeArchGlow)" />
            <circle cx="600" cy="240" r="220" fill="none" stroke="#dbe4ff" strokeWidth="1.5" />
            <circle cx="600" cy="240" r="320" fill="none" stroke="#e8ecf9" strokeWidth="1.5" />
          </svg>

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
              Organized healthcare for patients and the providers who care for them
            </p>

            <h1 className="mx-auto mt-4 max-w-4xl font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-5xl md:text-[3.5rem]">
              Healthcare shouldn&apos;t feel like a financial emergency or a game of telephone.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#434655] sm:text-lg">
              VitaSave helps families set aside dedicated money for medical care and carry their health history with them, while giving hospitals, clinics, labs, and pharmacies one connected place to care for patients and get paid smoothly.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="#get-started"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[#0030a0] py-2 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] sm:w-auto"
              >
                <span>Get Started with VitaSave</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0030a0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/provider/login"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#e2e4f0] bg-white px-6 py-3 text-sm font-semibold text-[#0030a0] transition-colors hover:border-[#0030a0] hover:bg-[#f3f3fa] sm:w-auto"
              >
                Healthcare Provider Portal
              </Link>
            </div>
          </div>

          <div className="relative">
            <LandingShowcase />
          </div>
        </section>

        {/* 2. The Challenge */}
        <section
          id="problems"
          className="scroll-mt-20 border-t border-[#e8e7ef] bg-[#f9f9ff] px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                  The Challenge
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                  Why getting and delivering care feels harder than it should
                </h2>
                <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-[#434655] sm:text-base">
                  Seeking or delivering medical care shouldn&apos;t be slowed down by missing records, surprise bills, or disconnected referrals.
                </p>
                <Link
                  href="/challenges"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2e4f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:border-[#0030a0] hover:bg-[#eef2ff]"
                >
                  Explore healthcare challenges
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {HEALTHCARE_PROBLEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} delayMs={idx * 70} className="h-full">
                    <div className="flex h-full flex-col justify-between rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_8px_28px_-16px_rgba(0,48,160,0.08)] transition-transform duration-300 hover:-translate-y-0.5">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#0030a0]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-semibold text-[#434655]/65">
                            {item.number}
                          </span>
                        </div>
                        <h3 className="mt-4 text-base font-semibold text-[#1a1c21]">{item.title}</h3>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[#434655]">{item.body}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. The VitaSave Approach */}
        <section className="border-t border-[#e8e7ef] bg-white px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                  The VitaSave Approach
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                  Care that is planned, connected, and clear
                </h2>
                <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-[#434655] sm:text-base">
                  VitaSave removes the friction between paying for healthcare and receiving it. Patients save ahead for care, approve exact visit budgets upfront, and carry their health history across referrals, while hospitals, clinics, labs, and pharmacies get one connected workspace to deliver care without administrative headaches.
                </p>
              </div>
            </ScrollReveal>

            <div className="space-y-4 lg:col-span-7">
              {APPROACH_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <ScrollReveal key={pillar.title} delayMs={idx * 65}>
                    <div className="flex items-start gap-4 rounded-2xl border border-[#e2e4f0] bg-[#f9f9ff]/65 p-5 transition-colors hover:bg-[#f9f9ff] sm:p-6">
                      <span
                        className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                          pillar.tone === "success"
                            ? "bg-[#e8f5e9] text-[#2e7d32]"
                            : "bg-[#eef2ff] text-[#0030a0]"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[#1a1c21]">{pillar.title}</h3>
                        <p className="mt-1.5 max-w-prose text-[15px] leading-relaxed text-[#434655]">
                          {pillar.body}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Who We Serve */}
        <section className="border-t border-[#e8e7ef] bg-[#f9f9ff] px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                  Who We Serve
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                  Built for every person on both sides of the care desk
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
              <ScrollReveal className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0030a0] to-[#0f45cf] p-7 text-white shadow-[0_20px_50px_-20px_rgba(0,48,160,0.4)] sm:p-8">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-[#c7f32c]">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#c7f32c]">
                      Individual &amp; Family Care
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                      Patients &amp; Caregivers
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#dbe1ff]">
                      Plan ahead for routine checkups, maternity care, specialist visits, lab tests, or unexpected emergencies, for yourself or the family members who depend on you.
                    </p>
                  </div>
                  <div className="mt-7">
                    <Link
                      href="/for-patients"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:bg-[#f3f3fa]"
                    >
                      See patient benefits
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {FACILITY_AUDIENCES.map((group, idx) => {
                  const Icon = group.icon;
                  return (
                    <ScrollReveal key={group.title} delayMs={idx * 65} className="h-full">
                      <div className="h-full rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#0030a0]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <h3 className="text-base font-semibold text-[#1a1c21]">{group.title}</h3>
                        </div>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#434655]">
                          {group.description}
                        </p>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. For Patients and Families */}
        <section
          id="patients"
          className="scroll-mt-20 border-t border-[#e8e7ef] bg-white px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                For Patients and Families
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                Better access, clearer costs, and calmer care visits
              </h2>
              <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-[#434655] sm:text-base">
                Whether you are visiting a family doctor, picking up medication, or caring for an aging parent, VitaSave keeps healthcare understandable and predictable.
              </p>
              <div className="mt-7">
                <Link
                  href="/for-patients"
                  className="group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-[#0030a0] py-2 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf]"
                >
                  <span>Explore Patient Guide</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0030a0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#e2e4f0] bg-[#f9f9ff] p-5 shadow-sm sm:p-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0030a0] px-4 py-3 text-white">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                    <Smartphone className="h-4 w-4 text-[#c7f32c]" aria-hidden="true" />
                    VitaSave Patient Promise
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-medium text-[#dbe1ff]">
                    Android &amp; iOS
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {PATIENT_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#e8e7ef] bg-white px-4 py-3.5"
                    >
                      <ShieldCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#2e7d32]"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] leading-relaxed text-[#1a1c21]">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 6. For Healthcare Organizations */}
        <section
          id="providers"
          className="scroll-mt-20 border-t border-[#e8e7ef] bg-[#f9f9ff] px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                    For Healthcare Organizations
                  </p>
                  <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                    Smoother check-ins, connected referrals, and faster billing
                  </h2>
                  <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-[#434655] sm:text-base">
                    One simple portal built for hospitals, clinics, labs, and pharmacies without forcing your staff to juggle disconnected tools.
                  </p>
                </div>
                <Link
                  href="/for-providers"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2e4f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:border-[#0030a0] hover:bg-[#eef2ff]"
                >
                  Explore provider capabilities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PROVIDER_BENEFITS.map((block, idx) => {
                const Icon = block.icon;
                return (
                  <ScrollReveal key={block.title} delayMs={idx * 75} className="h-full">
                    <div className="flex h-full flex-col rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-xs transition-transform duration-300 hover:-translate-y-0.5 sm:p-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0030a0] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-[#1a1c21]">{block.title}</h3>
                      <ul className="mt-4 space-y-3.5">
                        {block.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#434655]"
                          >
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[#0030a0]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. How the Network Works */}
        <section
          id="how-it-works"
          className="scroll-mt-20 border-t border-[#e8e7ef] bg-white px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                    How the Network Works
                  </p>
                  <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                    Four simple steps from planning to settled care
                  </h2>
                </div>
                <Link
                  href="/how-it-works"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2e4f0] bg-[#f9f9ff] px-5 py-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:border-[#0030a0] hover:bg-[#eef2ff]"
                >
                  See full step-by-step guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="relative mt-12">
              <svg
                viewBox="0 0 1200 180"
                className="pointer-events-none absolute top-4 left-0 hidden h-40 w-full lg:block"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="homeWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0f45cf" stopOpacity="0.25" />
                    <stop offset="50%" stopColor="#0030a0" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#0f45cf" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <path
                  d="M 60 125 C 210 125, 290 42, 430 42 C 580 42, 650 125, 790 125 C 930 125, 1000 42, 1140 42"
                  fill="none"
                  stroke="url(#homeWaveGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {NETWORK_STEPS.map((item, idx) => (
                  <li key={item.step} className={item.offsetClass}>
                    <ScrollReveal delayMs={idx * 75} className="h-full">
                      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_12px_34px_-16px_rgba(0,48,160,0.12)]">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2 right-4 font-sans text-7xl font-bold leading-none text-[#f3f3fa] select-none"
                        >
                          {item.num}
                        </span>
                        <span className="relative inline-flex w-fit items-center rounded-full bg-[#eef2ff] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#0030a0]">
                          STEP {item.step}
                        </span>
                        <h3 className="relative mt-4 text-base font-semibold text-[#1a1c21]">
                          {item.title}
                        </h3>
                        <p className="relative mt-2 text-[15px] leading-relaxed text-[#434655]">
                          {item.body}
                        </p>
                      </div>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 8. Getting Started */}
        <section
          id="get-started"
          className="scroll-mt-20 border-t border-[#e8e7ef] bg-[#f9f9ff] px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                  Getting Started
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                  Choose how you connect to VitaSave
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <ScrollReveal className="h-full">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-[#e2e4f0] bg-white p-7 shadow-sm sm:p-9">
                  <div>
                    <span className="inline-flex rounded-full bg-[#eef2ff] px-3.5 py-1 text-xs font-semibold text-[#0030a0]">
                      For Patients &amp; Families
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1a1c21]">
                      Plan and pay for care on your phone
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#434655]">
                      Manage your health wallet, approve visit budgets, view your health summaries, and add caregivers on the VitaSave mobile app (Android &amp; iOS).
                    </p>
                  </div>
                  <div className="mt-7">
                    <a
                      href="#contact"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#e2e4f0] bg-[#f9f9ff] px-6 py-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:border-[#0030a0] hover:bg-[#eef2ff]"
                    >
                      Get the Patient App
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={90} className="h-full">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0030a0] to-[#0a277a] p-7 text-white shadow-[0_20px_50px_-20px_rgba(0,48,160,0.45)] sm:p-9">
                  <svg
                    viewBox="0 0 600 120"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-15"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0 75 L 220 75 L 245 45 L 265 100 L 290 25 L 315 88 L 335 75 L 600 75"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="relative">
                    <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#c7f32c]">
                      For Healthcare Providers
                    </span>
                    <h3 className="mt-4 font-serif text-2xl font-semibold">
                      Open the Hospital, Lab, and Pharmacy Portal
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/90">
                      Set up your facility branches, manage patient visits, coordinate referrals, and submit transparent claims from one portal.
                    </p>
                  </div>
                  <div className="relative mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/provider/login"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0030a0] transition-colors hover:bg-[#f3f3fa]"
                    >
                      Sign In to Provider Portal
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href="#contact"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/45 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      Apply to Join Network
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section
          id="faq"
          className="scroll-mt-20 border-t border-[#e8e7ef] bg-white px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <ScrollReveal>
              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                  Questions and Answers
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl">
                  Frequently asked questions
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={80}>
              <div className="mt-10">
                <FaqAccordion items={LANDING_FAQS} />
              </div>
              <div className="mt-6 text-center">
                <Link
                  href="/faq"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-[#0030a0] transition-colors hover:bg-[#eef2ff]"
                >
                  View all frequently asked questions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 10. Contact */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-[#e8e7ef] bg-[#f9f9ff] px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0030a0]">
                Contact VitaSave
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-[#1a1c21]">
                Speak with our healthcare onboarding team
              </h2>
              <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-[#434655]">
                Reach out to register your hospital, clinic, laboratory, or pharmacy, or ask how VitaSave protects patient privacy and simplifies care.
              </p>
              <div className="mt-6 space-y-2 text-sm text-[#434655]">
                <a
                  href="mailto:support@vitasave.health"
                  className="inline-flex min-h-[44px] items-center gap-3 rounded-full pr-3 text-[#1a1c21] transition-colors hover:text-[#0030a0]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0030a0]" aria-hidden="true" />
                  <span>support@vitasave.health</span>
                </a>
                <div className="flex min-h-[36px] items-center gap-3">
                  <Headphones className="h-4 w-4 shrink-0 text-[#0030a0]" aria-hidden="true" />
                  <span>Provider Onboarding &amp; Support Desk</span>
                </div>
                <div className="flex min-h-[36px] items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0030a0]" aria-hidden="true" />
                  <span>Lagos, Nigeria</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={90} className="lg:col-span-7">
              <ContactInquiryForm />
            </ScrollReveal>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
