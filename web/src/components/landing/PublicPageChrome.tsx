import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { VitaSaveLogo } from "@/components/brand/VitaSaveLogo";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#e2e4f0] bg-[#f3f3fa] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <Link href="/" className="group inline-flex items-center rounded-lg py-0.5">
            <VitaSaveLogo size="sm" />
          </Link>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-[#434655]">
            Planned healthcare savings, connected care, and transparent billing.
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-[#434655]"
        >
          <Link href="/challenges" className="inline-flex min-h-[44px] items-center hover:text-[#0030a0]">
            Challenges
          </Link>
          <Link href="/how-it-works" className="inline-flex min-h-[44px] items-center hover:text-[#0030a0]">
            How It Works
          </Link>
          <Link href="/for-patients" className="inline-flex min-h-[44px] items-center hover:text-[#0030a0]">
            For Patients
          </Link>
          <Link href="/for-providers" className="inline-flex min-h-[44px] items-center hover:text-[#0030a0]">
            For Providers
          </Link>
          <Link href="/provider/login" className="inline-flex min-h-[44px] items-center hover:text-[#0030a0]">
            Provider Portal
          </Link>
          <Link href="/faq" className="inline-flex min-h-[44px] items-center hover:text-[#0030a0]">
            FAQ
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export function PublicSubpageHeader({
  sectionLabel,
  title,
  description,
  actions,
}: {
  sectionLabel: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="border-b border-[#c4c5d7]/70 bg-[#f9f9ff] px-4 pt-10 pb-14 sm:px-6 md:pt-14 md:pb-16">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#434655]">
          <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-[#0030a0]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#434655]" aria-hidden="true" />
          <span className="font-semibold text-[#0030a0]">{sectionLabel}</span>
        </nav>

        <h1 className="mt-2 max-w-4xl font-serif text-3xl leading-[1.15] font-semibold tracking-tight text-balance text-[#1a1c21] sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#434655] sm:text-lg">
          {description}
        </p>

        {actions && <div className="mt-7 flex flex-wrap items-center gap-3.5">{actions}</div>}
      </div>
    </section>
  );
}


export function PublicBreadcrumb({
  currentLabel,
  variant = "light",
}: {
  currentLabel: string;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs font-medium ${
          isDark ? "text-[#dbe1ff]" : "text-[#434655]"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`inline-flex min-h-[32px] items-center rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDark
                ? "hover:text-white focus-visible:outline-white"
                : "hover:text-[#0030a0] focus-visible:outline-[#0030a0]"
            }`}
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight
            className={`h-3.5 w-3.5 ${isDark ? "text-[#b4c5ff]" : "text-[#434655]/60"}`}
          />
        </li>
        <li
          aria-current="page"
          className={`font-semibold ${isDark ? "text-white" : "text-[#1a1c21]"}`}
        >
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
