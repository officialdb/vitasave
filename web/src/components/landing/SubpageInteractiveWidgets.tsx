"use client";

import React, { useId, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  FlaskConical,
  HeartHandshake,
  Pill,
  Search,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  X,
} from "lucide-react";
import { FaqAccordion, type FaqEntry } from "@/components/landing/LandingInteractiveSections";

function handleTablistKeyDown(
  event: React.KeyboardEvent<HTMLButtonElement>,
  index: number,
  total: number,
  onSelectIndex: (nextIndex: number) => void,
  buttonRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>
) {
  let nextIndex = -1;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextIndex = (index + 1) % total;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    nextIndex = (index - 1 + total) % total;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = total - 1;
  }

  if (nextIndex >= 0) {
    event.preventDefault();
    onSelectIndex(nextIndex);
    buttonRefs.current[nextIndex]?.focus();
  }
}

interface WorkflowStepDetail {
  step: string;
  shortTitle: string;
  title: string;
  summary: string;
  patientView: {
    screenTitle: string;
    statusLabel: string;
    items: string[];
  };
  clinicView: {
    screenTitle: string;
    statusLabel: string;
    items: string[];
  };
}

const WORKFLOW_STEPS: WorkflowStepDetail[] = [
  {
    step: "01",
    shortTitle: "Plan ahead",
    title: "Plan ahead with dedicated health savings",
    summary:
      "Set aside health money in your VitaSave wallet and browse participating hospitals, clinics, labs, and pharmacies before you need care.",
    patientView: {
      screenTitle: "Dedicated Health Wallet",
      statusLabel: "Protected for medical care",
      items: [
        "Separate from rent, groceries, and daily household bills",
        "Browse trusted hospitals, clinics, labs, and pharmacies upfront",
        "Add a spouse, parent, or trusted caregiver when you want support",
      ],
    },
    clinicView: {
      screenTitle: "Connected Facility Directory",
      statusLabel: "Listed across the network",
      items: [
        "Families see your participating departments before walking in",
        "Hospitals, clinics, labs, and pharmacies appear clearly by care type",
        "Patients arrive prepared rather than guessing costs at reception",
      ],
    },
  },
  {
    step: "02",
    shortTitle: "Set visit budget",
    title: "Set your visit budget before care begins",
    summary:
      "Before or at check-in, choose how much to allocate for today's visit and share your quick check-in code with the front desk.",
    patientView: {
      screenTitle: "Visit Budget Authorization",
      statusLabel: "Spending limit set by you",
      items: [
        "Reserve a clear spending ceiling specifically for this visit",
        "Show or share your quick check-in code at reception",
        "Choose whether this care team can view your approved health summary",
      ],
    },
    clinicView: {
      screenTitle: "Front Desk Check-In",
      statusLabel: "Visit coverage confirmed",
      items: [
        "Verify the patient's quick check-in code in seconds",
        "Confirm planned coverage upfront without awkward payment guesswork",
        "Queue patients cleanly for consultation, tests, or dispensing",
      ],
    },
  },
  {
    step: "03",
    shortTitle: "Coordinated care",
    title: "Receive connected care without repeating your story",
    summary:
      "Your care team views the medical history you approved, treats you, and sends any lab tests or prescriptions directly where they need to go.",
    patientView: {
      screenTitle: "Portable Summary & Referrals",
      statusLabel: "No paper folders needed",
      items: [
        "Allergies, current prescriptions, and test summaries stay ready",
        "Doctor referrals route directly to partner labs and pharmacies",
        "Printable referrals remain available whenever you visit outside facilities",
      ],
    },
    clinicView: {
      screenTitle: "Point-of-Care Workspace",
      statusLabel: "Complete approved context",
      items: [
        "Clinicians check verified allergies and past summaries right away",
        "Internal wards, partner labs, and pharmacies receive structured orders",
        "Pharmacists confirm safety checks before preparing full or partial refills",
      ],
    },
  },
  {
    step: "04",
    shortTitle: "Approve & close",
    title: "Review an itemized summary and close cleanly",
    summary:
      "Check every listed item, approve payment inside your planned budget, and keep any leftover funds safely in your VitaSave wallet.",
    patientView: {
      screenTitle: "Itemized Visit Approval",
      statusLabel: "Unused funds stay yours",
      items: [
        "Review clear line items before releasing final payment",
        "No provider can exceed the visit limit you approved upfront",
        "Leftover balance returns straight to your health wallet",
      ],
    },
    clinicView: {
      screenTitle: "Transparent Visit Settlement",
      statusLabel: "Predictable payout",
      items: [
        "Submit clear itemized bills directly inside the provider portal",
        "Receive timely settlement without chasing delayed invoices",
        "Originating clinical notes stay intact inside your own records",
      ],
    },
  },
];

export function WorkflowInteractiveStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <div className="space-y-8">
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Four steps from planning to settled care"
          className="inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-3xl border border-[#e2e4f0] bg-[#f3f3fa] p-1.5 sm:rounded-full"
        >
          {WORKFLOW_STEPS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.step}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`${baseId}-tab-${item.step}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) =>
                  handleTablistKeyDown(
                    event,
                    idx,
                    WORKFLOW_STEPS.length,
                    setActiveIndex,
                    tabRefs
                  )
                }
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0] sm:px-5 ${
                  isSelected
                    ? "bg-white text-[#0030a0] shadow-sm"
                    : "text-[#434655] hover:bg-white/60 hover:text-[#1a1c21]"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                    isSelected
                      ? "bg-[#0030a0] text-white"
                      : "bg-[#e2e4f0] text-[#434655]"
                  }`}
                >
                  {item.step}
                </span>
                <span>{item.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeStep.step}`}
        className="rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_14px_40px_-16px_rgba(0,48,160,0.08)] sm:p-8 lg:p-10"
      >
        <div className="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#f3f3fa] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
              Step {activeStep.step} walkthrough
            </span>
            <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-[#1a1c21] sm:text-3xl">
              {activeStep.title}
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#434655]">
              {activeStep.summary}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#e2e4f0] bg-white px-4 py-2 text-xs font-semibold text-[#1a1c21] transition-colors hover:border-[#0030a0] hover:text-[#0030a0] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              disabled={activeIndex === WORKFLOW_STEPS.length - 1}
              onClick={() =>
                setActiveIndex((prev) => Math.min(WORKFLOW_STEPS.length - 1, prev + 1))
              }
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0030a0] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0f45cf] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0]"
            >
              Next step
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section
            aria-label="What the patient sees"
            className="rounded-2xl border border-[#dbe1ff] bg-gradient-to-b from-[#f4f7ff] to-white p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0030a0] px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-[#c7f32c]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                  Patient App View
                </span>
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-[#dbe1ff]">
                {activeStep.patientView.statusLabel}
              </span>
            </div>
            <div className="mt-5">
              <h3 className="text-lg font-semibold text-[#1a1c21]">
                {activeStep.patientView.screenTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {activeStep.patientView.items.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm leading-6 text-[#434655] shadow-[0_1px_4px_rgba(0,48,160,0.04)]"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#0030a0]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            aria-label="What the care team sees"
            className="rounded-2xl border border-[#e2e4f0] bg-[#f9f9ff] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#1a1c21] px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#c7f32c]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                  Provider Portal View
                </span>
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-[#e8e7ef]">
                {activeStep.clinicView.statusLabel}
              </span>
            </div>
            <div className="mt-5">
              <h3 className="text-lg font-semibold text-[#1a1c21]">
                {activeStep.clinicView.screenTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {activeStep.clinicView.items.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm leading-6 text-[#434655] shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-[#516600]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

interface JourneyScenario {
  id: string;
  label: string;
  headline: string;
  description: string;
  stops: Array<{
    step: string;
    place: string;
    title: string;
    detail: string;
  }>;
}

const PATIENT_SCENARIOS: JourneyScenario[] = [
  {
    id: "routine",
    label: "Routine Clinic Visit",
    headline: "Walk in prepared without touching rent or grocery money",
    description:
      "When an unexpected fever or scheduled checkup comes up, your dedicated health wallet and pre-planned visit budget remove guesswork at the front desk.",
    stops: [
      {
        step: "01",
        place: "Your Wallet",
        title: "Set the visit limit",
        detail: "Allocate funds for today's consultation from your protected medical wallet.",
      },
      {
        step: "02",
        place: "Front Desk",
        title: "Share quick check-in code",
        detail: "Reception confirms coverage and your permission to view past summaries.",
      },
      {
        step: "03",
        place: "Consultation",
        title: "Care with context",
        detail: "Your doctor checks known allergies and recent medications before prescribing.",
      },
      {
        step: "04",
        place: "Checkout",
        title: "Keep leftover funds",
        detail: "Approve the final itemized bill; unspent money returns to your wallet immediately.",
      },
    ],
  },
  {
    id: "referral",
    label: "Lab & Pharmacy Referral",
    headline: "Move across clinic, diagnostic lab, and pharmacy without carrying paper",
    description:
      "Your test orders and prescriptions stay linked to your visit, so partner facilities already know what you need and which allergies to watch for.",
    stops: [
      {
        step: "01",
        place: "Doctor's Desk",
        title: "Orders sent cleanly",
        detail: "Your doctor sends lab requests and prescriptions straight through VitaSave.",
      },
      {
        step: "02",
        place: "Diagnostic Lab",
        title: "No duplicate blood draws",
        detail: "Lab staff follow the exact test request and send verified results back automatically.",
      },
      {
        step: "03",
        place: "Pharmacy",
        title: "Safer dispensing checks",
        detail: "Pharmacists check active allergies and handle full or partial refills cleanly.",
      },
      {
        step: "04",
        place: "Outside Provider",
        title: "Printable backup anytime",
        detail: "Visiting a facility outside the network? Generate a clean printable referral in one tap.",
      },
    ],
  },
  {
    id: "caregiver",
    label: "Caring for Family",
    headline: "Support a spouse, child, or aging parent from wherever you are",
    description:
      "Trusted caregivers can step in to help manage appointments, check-in approvals, and follow-up summaries with permissions you control.",
    stops: [
      {
        step: "01",
        place: "Your App",
        title: "Grant caregiver access",
        detail: "Authorize a trusted spouse, parent, or adult child on the exact terms you set.",
      },
      {
        step: "02",
        place: "Before Arrival",
        title: "Approve visit budgets together",
        detail: "Help cover checkups or emergency admissions without sharing personal passwords.",
      },
      {
        step: "03",
        place: "During Care",
        title: "Protect critical allergy records",
        detail: "Clinicians get accurate allergy and medication notes even when family cannot attend.",
      },
      {
        step: "04",
        place: "After Visit",
        title: "Clear shared follow-up",
        detail: "Everyone authorized can review itemized costs and clear care instructions afterward.",
      },
    ],
  },
];

export function PatientJourneyTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const activeScenario = PATIENT_SCENARIOS[activeIndex];

  return (
    <div className="space-y-8">
      <div className="flex justify-start sm:justify-center">
        <div
          role="tablist"
          aria-label="Everyday patient care scenarios"
          className="inline-flex max-w-full flex-wrap gap-1.5 rounded-3xl border border-[#e2e4f0] bg-[#f3f3fa] p-1.5 sm:rounded-full"
        >
          {PATIENT_SCENARIOS.map((scenario, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={scenario.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`${baseId}-tab-${scenario.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) =>
                  handleTablistKeyDown(
                    event,
                    idx,
                    PATIENT_SCENARIOS.length,
                    setActiveIndex,
                    tabRefs
                  )
                }
                className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0] ${
                  isSelected
                    ? "bg-white text-[#0030a0] shadow-sm"
                    : "text-[#434655] hover:bg-white/60 hover:text-[#1a1c21]"
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeScenario.id}`}
        className="rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_14px_40px_-16px_rgba(0,48,160,0.08)] sm:p-8 lg:p-10"
      >
        <div className="max-w-2xl">
          <h3 className="font-serif text-2xl font-medium text-[#1a1c21] sm:text-3xl">
            {activeScenario.headline}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#434655]">
            {activeScenario.description}
          </p>
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeScenario.stops.map((stop) => (
            <li
              key={stop.step}
              className="flex flex-col rounded-2xl border border-[#e8e7ef] bg-[#f9f9ff] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0030a0] font-mono text-xs font-semibold text-white">
                  {stop.step}
                </span>
                <span className="rounded-full border border-[#e2e4f0] bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#434655]">
                  {stop.place}
                </span>
              </div>
              <h4 className="mt-4 text-base font-semibold text-[#1a1c21]">{stop.title}</h4>
              <p className="mt-1.5 text-sm leading-6 text-[#434655]">{stop.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

interface FacilityProfile {
  id: string;
  label: string;
  headline: string;
  summary: string;
  stages: string[];
  outcomes: Array<{
    title: string;
    detail: string;
  }>;
}

const FACILITY_PROFILES: FacilityProfile[] = [
  {
    id: "hospitals",
    label: "Hospitals",
    headline: "Connect outpatient clinics, inpatient wards, labs, and pharmacies under one roof",
    summary:
      "Large care centers coordinate multiple departments smoothly while keeping patient check-ins, queues, internal referrals, and billing in sync.",
    stages: [
      "Reception Check-In",
      "Clinic & Ward Care",
      "Internal Lab & Pharmacy",
      "Approved Visit Claim",
    ],
    outcomes: [
      {
        title: "Organized patient queues & ward admissions",
        detail:
          "Staff handle check-ins, department handoffs, and ward stays in one workspace without juggling spreadsheets.",
      },
      {
        title: "Connected internal lab and pharmacy routing",
        detail:
          "Orders placed by attending doctors reach your hospital's own diagnostic lab and pharmacy without lost paper slips.",
      },
      {
        title: "Transparent claims settled against pre-approved budgets",
        detail:
          "Billing teams submit clear itemized summaries against confirmed visit funds instead of chasing unpaid balances.",
      },
    ],
  },
  {
    id: "clinics",
    label: "Clinics & Specialists",
    headline: "Run independently with zero clutter while connecting to outside partners",
    summary:
      "Standalone family practices, dental studios, and specialist clinics get streamlined intake and referrals without unused hospital modules.",
    stages: [
      "Verified Arrival",
      "Shared Health Summary",
      "Partner Lab or Pharmacy",
      "Clean Settlement",
    ],
    outcomes: [
      {
        title: "Less intake paperwork, more patient time",
        detail:
          "View patient-approved allergies, medications, and past summaries right when the patient arrives.",
      },
      {
        title: "Direct referrals without running an internal lab",
        detail:
          "Send structured lab orders and prescriptions to partner facilities across town, or print clean referrals for outside providers.",
      },
      {
        title: "Your clinical records remain intact at your clinic",
        detail:
          "Detailed clinical notes belong to your practice while patients decide which doctors can view their summary.",
      },
    ],
  },
  {
    id: "labs",
    label: "Diagnostic Labs",
    headline: "Receive structured test requests and return verified results automatically",
    summary:
      "Diagnostic centers eliminate illegible handwritten forms, track every sample step by step, and route completed reports straight back to doctors and patients.",
    stages: [
      "Structured Test Request",
      "Sample Collection",
      "Technician Sign-Off",
      "Result Returned",
    ],
    outcomes: [
      {
        title: "Clear orders directly from referring doctors",
        detail:
          "No guessing handwritten abbreviations or calling clinics to confirm which panels were requested.",
      },
      {
        title: "Sample tracking from intake to verified sign-off",
        detail:
          "Keep technicians aligned on pending collections, in-progress panels, and reviewed reports.",
      },
      {
        title: "Closed-loop delivery with transparent payment",
        detail:
          "Verified results reach both the patient and referring physician cleanly, settled inside the pre-approved visit budget.",
      },
    ],
  },
  {
    id: "pharmacies",
    label: "Pharmacies",
    headline: "Check allergies before dispensing and manage refills and expiry smoothly",
    summary:
      "Retail and hospital pharmacies validate prescriptions quickly, protect patient safety at the counter, and monitor batch stock across branches.",
    stages: [
      "Prescription Validated",
      "Allergy Alert Check",
      "Full or Partial Refill",
      "Batch Expiry Sync",
    ],
    outcomes: [
      {
        title: "Allergy alerts visible right alongside prescriptions",
        detail:
          "Pharmacists verify active medication allergies before preparing or handing over dispensed medicine.",
      },
      {
        title: "Accurate handling for full or partial refills",
        detail:
          "Record partial quantities clearly when a patient picks up part of a course now and returns later.",
      },
      {
        title: "Batch expiry and stock oversight across branches",
        detail:
          "Keep multi-branch stock levels visible and catch upcoming batch expiry dates before medication goes to waste.",
      },
    ],
  },
];

function FacilityIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "hospitals":
      return <Building2 className={className} aria-hidden="true" />;
    case "clinics":
      return <Stethoscope className={className} aria-hidden="true" />;
    case "labs":
      return <FlaskConical className={className} aria-hidden="true" />;
    default:
      return <Pill className={className} aria-hidden="true" />;
  }
}

export function ProviderFacilityExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const activeProfile = FACILITY_PROFILES[activeIndex];

  return (
    <div className="space-y-8">
      <div className="flex justify-start md:justify-center">
        <div
          role="tablist"
          aria-label="Explore VitaSave by healthcare facility type"
          className="inline-flex max-w-full flex-wrap gap-1.5 rounded-3xl border border-[#e2e4f0] bg-white p-1.5 shadow-sm sm:rounded-full"
        >
          {FACILITY_PROFILES.map((profile, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={profile.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`${baseId}-tab-${profile.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) =>
                  handleTablistKeyDown(
                    event,
                    idx,
                    FACILITY_PROFILES.length,
                    setActiveIndex,
                    tabRefs
                  )
                }
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0] sm:px-5 ${
                  isSelected
                    ? "bg-[#0030a0] text-white shadow-sm"
                    : "text-[#434655] hover:bg-[#f3f3fa] hover:text-[#1a1c21]"
                }`}
              >
                <FacilityIcon id={profile.id} className="h-4 w-4 shrink-0" />
                <span>{profile.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeProfile.id}`}
        className="rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_14px_40px_-16px_rgba(0,48,160,0.08)] sm:p-8 lg:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3f3fa] text-[#0030a0]">
              <FacilityIcon id={activeProfile.id} className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-medium leading-tight text-[#1a1c21] sm:text-3xl">
              {activeProfile.headline}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#434655]">
              {activeProfile.summary}
            </p>

            <div className="mt-6 rounded-2xl border border-[#e8e7ef] bg-[#f9f9ff] p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                Typical facility workflow
              </p>
              <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {activeProfile.stages.map((stage, sIdx) => (
                  <li
                    key={stage}
                    className="flex items-center gap-2 rounded-xl border border-[#e8e7ef] bg-white px-3 py-2 text-xs font-semibold text-[#1a1c21]"
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f3f3fa] font-mono text-[10px] text-[#0030a0]">
                      {sIdx + 1}
                    </span>
                    <span>{stage}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {activeProfile.outcomes.map((outcome) => (
              <div
                key={outcome.title}
                className="rounded-2xl border border-[#e8e7ef] bg-[#f9f9ff]/70 p-5 transition-colors hover:bg-[#f9f9ff]"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0030a0]/10 text-[#0030a0]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#1a1c21]">
                      {outcome.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-6 text-[#434655]">
                      {outcome.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface FaqCategoryGroup {
  id: string;
  category: string;
  items: FaqEntry[];
}

function FaqGroupIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "budgets":
      return <CreditCard className={className} aria-hidden="true" />;
    case "privacy":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "providers":
      return <HeartHandshake className={className} aria-hidden="true" />;
    default:
      return <FileText className={className} aria-hidden="true" />;
  }
}

export function SearchableFaqDirectory({ groups }: { groups: FaqCategoryGroup[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const searchId = useId();

  const normalizedQuery = query.trim().toLowerCase();
  const totalCount = groups.reduce((sum, group) => sum + group.items.length, 0);

  const visibleGroups = groups
    .filter((group) => selectedCategory === "all" || group.id === selectedCategory)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        if (!normalizedQuery) return true;
        return (
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery) ||
          group.category.toLowerCase().includes(normalizedQuery)
        );
      }),
    }))
    .filter((group) => group.items.length > 0);

  const visibleCount = visibleGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <aside className="lg:sticky lg:top-24 lg:col-span-4">
        <div className="rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_12px_36px_-14px_rgba(0,48,160,0.06)]">
          <label
            htmlFor={searchId}
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]"
          >
            Search questions
          </label>
          <div className="relative mt-2.5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#434655]"
              aria-hidden="true"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. budget, caregivers, labs, records"
              className="min-h-[44px] w-full rounded-full border border-[#e2e4f0] bg-[#f9f9ff] py-2 pl-10 pr-10 text-sm text-[#1a1c21] placeholder:text-[#434655]/75 focus:border-[#0030a0] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#434655] hover:bg-[#e8e7ef] hover:text-[#1a1c21] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0030a0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p aria-live="polite" className="mt-2.5 text-xs font-medium text-[#434655]">
            Showing {visibleCount} of {totalCount} questions
          </p>

          <div className="mt-6 border-t border-[#e8e7ef] pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#434655]">
              Filter by topic
            </p>
            <div className="mt-3 flex flex-col gap-1.5" role="group" aria-label="Filter FAQ by topic">
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`flex min-h-[44px] items-center justify-between rounded-full px-4 py-2 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0030a0] ${
                  selectedCategory === "all"
                    ? "bg-[#0030a0] text-white"
                    : "bg-[#f3f3fa] text-[#1a1c21] hover:bg-[#e8e7ef]"
                }`}
              >
                <span>All topics</span>
                <span className="font-mono text-xs">{totalCount}</span>
              </button>

              {groups.map((group) => {
                const isSelected = selectedCategory === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(group.id)}
                    className={`flex min-h-[44px] items-center justify-between gap-2 rounded-full px-4 py-2 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0030a0] ${
                      isSelected
                        ? "bg-[#0030a0] text-white"
                        : "bg-[#f3f3fa] text-[#1a1c21] hover:bg-[#e8e7ef]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <FaqGroupIcon id={group.id} className="h-4 w-4 shrink-0" />
                      <span>{group.category}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs">{group.items.length}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-[#e8e7ef] pt-5">
            <h2 className="text-sm font-semibold text-[#1a1c21]">Still have a question?</h2>
            <p className="mt-1.5 text-sm leading-6 text-[#434655]">
              Reach our team directly at{" "}
              <a
                href="mailto:support@vitasave.health"
                className="font-semibold text-[#0030a0] underline-offset-4 hover:underline"
              >
                support@vitasave.health
              </a>{" "}
              or apply from our{" "}
              <Link
                href="/#contact"
                className="font-semibold text-[#0030a0] underline-offset-4 hover:underline"
              >
                contact section
              </Link>
              .
            </p>
          </div>
        </div>
      </aside>

      <div className="lg:col-span-8">
        {visibleGroups.length === 0 ? (
          <div className="rounded-3xl border border-[#e2e4f0] bg-white p-8 text-center shadow-sm">
            <h2 className="font-serif text-2xl font-medium text-[#1a1c21]">
              No matching questions found
            </h2>
            <p className="mt-2 text-sm text-[#434655]">
              Try a simpler keyword such as budget, referral, caregiver, or clinic.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#0030a0] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0030a0]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {visibleGroups.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`faq-heading-${group.id}`}
                className="rounded-3xl border border-[#e2e4f0] bg-white p-6 shadow-[0_8px_28px_-14px_rgba(0,48,160,0.06)] sm:p-8"
              >
                <div className="mb-3 flex items-baseline justify-between border-b border-[#e8e7ef] pb-3">
                  <h2
                    id={`faq-heading-${group.id}`}
                    className="font-serif text-2xl font-medium tracking-tight text-[#1a1c21]"
                  >
                    {group.category}
                  </h2>
                  <span className="rounded-full bg-[#f3f3fa] px-2.5 py-0.5 font-mono text-xs text-[#434655]">
                    {group.items.length} {group.items.length === 1 ? "answer" : "answers"}
                  </span>
                </div>
                <FaqAccordion items={group.items} />
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
