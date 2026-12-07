"use client";

import React, { useId, useRef, useState } from "react";
import {
  Activity,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  FlaskConical,
  HeartHandshake,
  LockKeyhole,
  Pill,
  Send,
  ShieldCheck,
  Wallet,
} from "lucide-react";

type ShowcaseTab = "patient" | "provider";

const PATIENT_WORKFLOW_ROWS = [
  {
    icon: Wallet,
    title: "Pre-Planned Visit Budgets",
    description:
      "Set aside a clear budget for your hospital, lab, or pharmacy visit before you walk through the door.",
    tag: "Protected",
  },
  {
    icon: FileCheck2,
    title: "Portable Health History",
    description:
      "Carry your allergies, prescriptions, and past test results across clinics, and share them only when you say so.",
    tag: "Your Choice",
  },
  {
    icon: HeartHandshake,
    title: "Trusted Caregiver Access",
    description:
      "Give a spouse, parent, or trusted family member permission to help manage appointments and visit approvals.",
    tag: "Family Ready",
  },
  {
    icon: CalendarCheck,
    title: "Connected Referrals",
    description:
      "Move smoothly from doctor to lab to pharmacy without repeating your story or losing paper forms.",
    tag: "Connected",
  },
];

const PROVIDER_WORKSPACE_ROWS = [
  {
    icon: Activity,
    area: "Front Desk & Care",
    title: "Smooth Check-Ins & Shared Summaries",
    detail:
      "Welcome patients faster, review approved allergies and past notes at the point of care, and keep visit records organized.",
    status: "Patient Approved",
  },
  {
    icon: FlaskConical,
    area: "Diagnostics",
    title: "Clear Lab Orders & Result Delivery",
    detail:
      "Receive test requests directly from doctors, track every sample to sign-off, and return verified results automatically.",
    status: "Tracked",
  },
  {
    icon: Pill,
    area: "Pharmacy",
    title: "Safe Prescriptions & Flexible Refills",
    detail:
      "Spot patient allergies before dispensing, handle full or partial refills accurately, and watch stock expiry dates.",
    status: "Allergy Checked",
  },
  {
    icon: ShieldCheck,
    area: "Billing",
    title: "Upfront Visit Budgets & Fast Settlement",
    detail:
      "Confirm the patient's planned visit budget at check-in and submit clear itemized bills for prompt approval.",
    status: "Transparent",
  },
];

export function LandingShowcase() {
  const [perspective, setPerspective] = useState<ShowcaseTab>("patient");
  const patientTabRef = useRef<HTMLButtonElement | null>(null);
  const providerTabRef = useRef<HTMLButtonElement | null>(null);
  const baseId = useId();

  const patientTabId = `${baseId}-tab-patient`;
  const providerTabId = `${baseId}-tab-provider`;
  const panelId = `${baseId}-tabpanel`;

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, current: ShowcaseTab) {
    let nextTab: ShowcaseTab | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextTab = current === "patient" ? "provider" : "patient";
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextTab = current === "patient" ? "provider" : "patient";
    } else if (event.key === "Home") {
      nextTab = "patient";
    } else if (event.key === "End") {
      nextTab = "provider";
    }

    if (!nextTab) return;
    event.preventDefault();
    setPerspective(nextTab);
    if (nextTab === "patient") {
      patientTabRef.current?.focus();
    } else {
      providerTabRef.current?.focus();
    }
  }

  return (
    <div className="mx-auto mt-12 max-w-5xl">
      <div className="mb-6 flex justify-center">
        <div
          role="tablist"
          aria-label="Preview VitaSave perspective"
          className="inline-flex w-full max-w-md flex-wrap justify-center gap-1 rounded-3xl border border-[#e2e4f0] bg-white p-1.5 shadow-sm sm:w-auto sm:max-w-none sm:flex-nowrap sm:rounded-full"
        >
          <button
            ref={patientTabRef}
            id={patientTabId}
            type="button"
            role="tab"
            aria-selected={perspective === "patient"}
            aria-controls={panelId}
            tabIndex={perspective === "patient" ? 0 : -1}
            onClick={() => setPerspective("patient")}
            onKeyDown={(e) => handleTabKeyDown(e, "patient")}
            className={`min-h-[44px] flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:flex-initial sm:px-6 sm:text-sm ${
              perspective === "patient"
                ? "bg-[#0030a0] text-white shadow-xs"
                : "text-[#434655] hover:bg-[#f3f3fa] hover:text-[#1a1c21]"
            }`}
          >
            Patient Experience
          </button>
          <button
            ref={providerTabRef}
            id={providerTabId}
            type="button"
            role="tab"
            aria-selected={perspective === "provider"}
            aria-controls={panelId}
            tabIndex={perspective === "provider" ? 0 : -1}
            onClick={() => setPerspective("provider")}
            onKeyDown={(e) => handleTabKeyDown(e, "provider")}
            className={`min-h-[44px] flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:flex-initial sm:px-6 sm:text-sm ${
              perspective === "provider"
                ? "bg-[#0030a0] text-white shadow-xs"
                : "text-[#434655] hover:bg-[#f3f3fa] hover:text-[#1a1c21]"
            }`}
          >
            Provider Workspace
          </button>
        </div>
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={perspective === "patient" ? patientTabId : providerTabId}
        className="overflow-hidden rounded-3xl border border-[#e2e4f0] bg-white shadow-[0_22px_54px_-22px_rgba(0,48,160,0.16)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e8e7ef] bg-[#f3f3fa] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0030a0]">
            <LockKeyhole className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {perspective === "patient"
                ? "Planned Care Savings & Visit Control"
                : "Connected Care Desk for Clinics, Labs & Pharmacies"}
            </span>
          </div>
          <span className="rounded-full bg-[#c7f32c]/30 px-3 py-0.5 text-[11px] font-semibold text-[#3e4e00]">
            {perspective === "patient" ? "You Approve Every Visit" : "Built for Every Facility"}
          </span>
        </div>

        {perspective === "patient" ? (
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#0030a0] to-[#0f45cf] p-6 text-white sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                  Dedicated Health Wallet
                </p>
                <p className="mt-2 font-serif text-2xl font-semibold tracking-tight">
                  Savings set aside only for care
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Keep medical savings separate from everyday spending so you are never caught off guard when care is needed.
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/20 pt-5 text-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c7f32c]" aria-hidden="true" />
                  <span>Quick check-in code at reception</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c7f32c]" aria-hidden="true" />
                  <span>Approve every bill within your budget</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c7f32c]" aria-hidden="true" />
                  <span>Leftover visit funds stay in your wallet</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 p-4 sm:p-6 lg:col-span-7">
              {PATIENT_WORKFLOW_ROWS.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.title}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#e8e7ef]/80 bg-[#f9f9ff]/60 p-4 transition-colors hover:bg-[#f9f9ff]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] text-[#0030a0]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#1a1c21]">{row.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#434655]">
                          {row.description}
                        </p>
                      </div>
                    </div>
                    <span className="hidden shrink-0 rounded-full border border-[#e2e4f0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#434655] sm:inline-flex">
                      {row.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12">
            <div className="border-b border-[#e8e7ef] bg-[#f9f9ff] p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
              <div className="flex items-center gap-2.5 text-[#0030a0]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wider">
                  Fit to Your Facility
                </p>
              </div>
              <p className="mt-3 font-serif text-xl font-semibold text-[#1a1c21]">
                Zero clutter for any practice size
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#434655]">
                Hospitals connect clinics, labs, pharmacies, and wards under one roof, while standalone practices keep only what they use.
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-[#e8e7ef] pt-4 text-xs">
                <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2">
                  <dt className="font-medium text-[#434655]">Check-In &amp; Queues</dt>
                  <dd className="font-semibold text-[#0030a0]">Organized</dd>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2">
                  <dt className="font-medium text-[#434655]">Lab &amp; Pharmacy Orders</dt>
                  <dd className="font-semibold text-[#0030a0]">In-House or Partner</dd>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2">
                  <dt className="font-medium text-[#434655]">Visit Claims</dt>
                  <dd className="font-semibold text-[#0030a0]">Cleared Faster</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3 p-4 sm:p-6 lg:col-span-8">
              {PROVIDER_WORKSPACE_ROWS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#e8e7ef]/80 bg-[#f9f9ff]/60 p-4 transition-colors hover:bg-[#f9f9ff]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] text-[#0030a0]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0030a0]">
                          {item.area}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#1a1c21]">{item.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#434655]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <span className="hidden shrink-0 rounded-full border border-[#dbe1ff] bg-[#eef2ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#0030a0] sm:inline-flex">
                      {item.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-[#e8e7ef] overflow-hidden rounded-3xl border border-[#e2e4f0] bg-white shadow-[0_8px_28px_-14px_rgba(0,48,160,0.06)]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-faq-trigger-${idx}`;
        const panelId = `${baseId}-faq-panel-${idx}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#1a1c21] transition-colors hover:bg-[#f3f3fa]/70 sm:px-6"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#434655] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#0030a0]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="px-5 pb-5 text-[15px] leading-relaxed text-[#434655] sm:px-6"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ContactInquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [roleType, setRoleType] = useState<"patient" | "provider">("provider");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage("Please complete your name, email address, and message so we can help.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address so our team can reply.");
      return;
    }

    setErrorMessage(null);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#2e7d32]/30 bg-[#e8f5e9] p-6 text-sm text-[#1b5e20] sm:p-7"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-base font-semibold">Message Received</p>
            <p className="mt-1.5 leading-relaxed">
              Thank you, {name.trim()}. Your{" "}
              {roleType === "provider" ? "healthcare facility" : "patient"} inquiry is ready for our onboarding team.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setMessage("");
                requestAnimationFrame(() => nameInputRef.current?.focus());
              }}
              className="mt-4 inline-flex min-h-[44px] items-center rounded-md border border-[#2e7d32]/40 bg-white px-4 py-2 text-xs font-semibold text-[#1b5e20] transition-colors hover:bg-[#f6fbf6]"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-[#e2e4f0] bg-[#f9f9ff] p-6 shadow-sm sm:p-8"
    >
      <div
        role="radiogroup"
        aria-label="Inquiry category"
        className="grid grid-cols-2 gap-1.5 rounded-full border border-[#e2e4f0] bg-white p-1.5"
      >
        <button
          type="button"
          role="radio"
          aria-checked={roleType === "provider"}
          onClick={() => setRoleType("provider")}
          className={`min-h-[44px] rounded-full px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
            roleType === "provider"
              ? "bg-[#0030a0] text-white shadow-xs"
              : "text-[#434655] hover:text-[#1a1c21]"
          }`}
        >
          Healthcare Provider
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={roleType === "patient"}
          onClick={() => setRoleType("patient")}
          className={`min-h-[44px] rounded-full px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
            roleType === "patient"
              ? "bg-[#0030a0] text-white shadow-xs"
              : "text-[#434655] hover:text-[#1a1c21]"
          }`}
        >
          Patient or Caregiver
        </button>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-2xl border border-[#ba1a1a]/30 bg-[#fdecea] px-4 py-3 text-sm font-medium text-[#8c1d18]"
        >
          {errorMessage}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1a1c21]">
            Full Name
          </label>
          <input
            ref={nameInputRef}
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dr. Folake Adeyemi"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#e2e4f0] bg-white px-3.5 py-2.5 text-sm text-[#1a1c21] placeholder:text-[#6b7085]"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1a1c21]">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contact@facility.org"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#e2e4f0] bg-white px-3.5 py-2.5 text-sm text-[#1a1c21] placeholder:text-[#6b7085]"
          />
        </div>
      </div>

      {roleType === "provider" && (
        <div>
          <label htmlFor="contact-org" className="block text-xs font-semibold text-[#1a1c21]">
            Facility Name and Type
          </label>
          <input
            id="contact-org"
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Hospital, clinic, lab, or pharmacy name"
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#e2e4f0] bg-white px-3.5 py-2.5 text-sm text-[#1a1c21] placeholder:text-[#6b7085]"
          />
        </div>
      )}

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1a1c21]">
          How can we help?
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your clinic, lab, or pharmacy, or ask a question about patient care."
          className="mt-1.5 w-full rounded-xl border border-[#e2e4f0] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#1a1c21] placeholder:text-[#6b7085]"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0030a0] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send Message
      </button>
    </form>
  );
}
