import type { Metadata } from "next";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import {
  PublicBreadcrumb,
  PublicFooter,
} from "@/components/landing/PublicPageChrome";
import {
  SearchableFaqDirectory,
  type FaqCategoryGroup,
} from "@/components/landing/SubpageInteractiveWidgets";

export const metadata: Metadata = {
  title: "FAQ | VitaSave",
  description:
    "Clear answers about VitaSave health wallets, visit budgets, medical record sharing, caregiver permissions, and participating facilities.",
};

const FAQ_GROUPS: FaqCategoryGroup[] = [
  {
    id: "general",
    category: "General & Getting Started",
    items: [
      {
        question: "Who is VitaSave built for?",
        answer:
          "VitaSave serves two groups together: patients and family caregivers who want dedicated medical savings and portable health summaries, alongside hospitals, clinics, diagnostic labs, and pharmacies that want smoother check-ins, connected referrals, and faster billing.",
      },
      {
        question: "What makes a VitaSave wallet different from an everyday bank account?",
        answer:
          "Money in a regular bank account mixes rent, groceries, and daily errands together. Your VitaSave wallet sets aside money strictly for medical care, making routine checkups and unexpected hospital visits easier to afford without touching household bills.",
      },
      {
        question: "How do patients get started?",
        answer:
          "Families manage their health wallet, set visit budgets, carry their portable health summary, and add trusted caregivers inside the VitaSave mobile app for Android and iOS.",
      },
    ],
  },
  {
    id: "budgets",
    category: "Visit Budgets & Transparent Billing",
    items: [
      {
        question: "Can a provider ever charge more than the visit budget I approved?",
        answer:
          "No. Every charge must stay within the visit budget you allocated upfront. Any final settlement requires your explicit approval of the itemized summary, and any leftover funds stay right in your VitaSave wallet.",
      },
      {
        question: "What happens if my treatment costs less than the budget I set?",
        answer:
          "Only the approved itemized bill is deducted. Any unused portion stays safely inside your health wallet ready for future visits, lab tests, or prescriptions.",
      },
      {
        question: "How does front-desk check-in work at a clinic or hospital?",
        answer:
          "Before or when you arrive, you choose how much budget to allocate for the visit and share your quick check-in code at reception. The front desk sees confirmed coverage right away instead of asking you to sort out surprise fees mid-visit.",
      },
    ],
  },
  {
    id: "privacy",
    category: "Medical Records, Privacy & Caregivers",
    items: [
      {
        question: "Who controls access to my medical records?",
        answer:
          "You do. Originating clinics keep their clinical notes intact, while you decide which participating doctors or facilities can view your allergies, current prescriptions, and recent test summaries during a visit.",
      },
      {
        question: "Can a trusted family member help manage care for a relative?",
        answer:
          "Yes. You can grant a spouse, parent, or trusted adult child caregiver permission to help coordinate appointments, review check-in budgets, and assist during visits.",
      },
      {
        question: "Do I have to repeat my allergies and prescriptions at every clinic?",
        answer:
          "No. Your organized health summary travels with you in your VitaSave account, so whenever you approve access at check-in, your care team has accurate allergy and medication context from the start.",
      },
    ],
  },
  {
    id: "providers",
    category: "Hospitals, Clinics, Labs & Pharmacies",
    items: [
      {
        question: "How does a clinic use VitaSave if it does not have its own lab or pharmacy?",
        answer:
          "Standalone clinics and specialists run cleanly without unused hospital modules. Doctors can send electronic test orders and prescriptions directly to partner labs and pharmacies across the network, or generate clean printable referrals for outside facilities.",
      },
      {
        question: "What if a patient needs care at a facility outside the VitaSave network?",
        answer:
          "Doctors and patients are never locked in. Any referral, lab order, or prescription can be generated as a clean printable document to carry to any outside provider.",
      },
      {
        question: "How do hospitals, labs, and pharmacies join the network?",
        answer:
          "Healthcare organizations can apply from our website contact form or sign into the Provider Portal if already onboarded to configure branches, manage visits, and receive predictable billing.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f9f9ff] text-[#1a1c21]">
      <PublicNavbar />

      <main>
        <section className="relative overflow-hidden border-b border-[#e8e7ef] bg-white pt-10 pb-12 sm:pt-12 sm:pb-14">
          <svg
            viewBox="0 0 400 220"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-80 opacity-60 md:block"
            aria-hidden="true"
          >
            <circle cx="320" cy="40" r="140" fill="none" stroke="#eef2ff" strokeWidth="2" />
            <circle cx="320" cy="40" r="210" fill="none" stroke="#f3f3fa" strokeWidth="2" />
          </svg>

          <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
            <PublicBreadcrumb currentLabel="FAQ" />

            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-[#f3f3fa] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0030a0]">
                Help Center
              </span>
              <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#1a1c21] sm:text-5xl">
                Frequently asked questions
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#434655]">
                Search by keyword or filter by topic to find straightforward answers
                for patients, families, and healthcare organizations.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <SearchableFaqDirectory groups={FAQ_GROUPS} />
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
