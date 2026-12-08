"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  FlaskConical,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { VitaSaveLogo, VitaSaveMark, VitaSaveWordmark } from "@/components/brand/VitaSaveLogo";
import { InlineAlert } from "@/components/ui/Primitives";
import { isDevPreviewAvailable } from "@/lib/config";

export default function ProviderLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);

  const previewAllowed = isDevPreviewAvailable();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/session/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, portalScope: "provider" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Unable to sign in to the Provider Portal.");
        return;
      }
      router.push("/provider");
      router.refresh();
    } catch {
      setError("Network error communicating with authentication gateway.");
    } finally {
      setLoading(false);
    }
  }

  async function handlePreviewLogin(role: string, providerId: string) {
    setError(null);
    setPreviewLoading(true);
    try {
      const res = await fetch("/api/session/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portal: "provider", role, providerId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Preview mode unavailable.");
        return;
      }
      router.push("/provider");
      router.refresh();
    } catch {
      setError("Unable to start development preview session.");
    } finally {
      setPreviewLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-gradient-to-br from-[#eef2ff] via-[#f6f7fe] to-[#eef2ff] px-3 py-6 sm:px-6 sm:py-12">
      <div className="my-auto mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#e2e4f0] bg-white shadow-[0_28px_80px_-24px_rgba(0,48,160,0.2)] lg:grid-cols-12">
        {/* Left Clinical Product Showcase (Desktop Left, Mobile Second so Login sits above the fold) */}
        <aside
          aria-label="Provider Portal highlights"
          className="relative order-2 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0030a0] via-[#093bbb] to-[#0f45cf] p-5 text-white sm:p-10 lg:order-1 lg:col-span-6 lg:p-12"
        >
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute top-4 right-4 h-24 w-24 opacity-20"
            aria-hidden="true"
          >
            <defs>
              <pattern id="provider-dots-tr" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.5" fill="#ffffff" />
              </pattern>
            </defs>
            <rect width="120" height="120" fill="url(#provider-dots-tr)" />
          </svg>

          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute bottom-4 left-4 h-24 w-24 opacity-15"
            aria-hidden="true"
          >
            <defs>
              <pattern id="provider-dots-bl" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.5" fill="#ffffff" />
              </pattern>
            </defs>
            <rect width="120" height="120" fill="url(#provider-dots-bl)" />
          </svg>

          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <VitaSaveLogo size="md" tone="inverse" />
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#c7f32c]">
              Provider Network
            </span>
          </div>

          <div className="relative my-8 sm:my-10">
            <div className="relative mx-auto max-w-md pt-2 pb-4 sm:px-3 sm:pt-4 sm:pb-6">
              {/* Top-Right Overlapping Routing Tag */}
              <div className="mb-3 ml-auto flex w-fit items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-xs font-semibold text-[#1a1c21] shadow-lg sm:relative sm:z-10 sm:-mb-4 sm:mr-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#eef2ff] text-[#0030a0]">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>Direct Lab &amp; Pharmacy Orders</span>
              </div>

              {/* Main Elevated Clinical Card */}
              <div className="rounded-3xl border border-white/20 bg-white p-5 text-[#1a1c21] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.3)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e8e7ef] pb-3.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0030a0]">
                      Point-of-Care Desk
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1a1c21]">
                      Hospital, Clinic, Lab &amp; Pharmacy
                    </p>
                  </div>
                  <span className="rounded-full bg-[#eef2ff] px-2.5 py-1 text-[11px] font-semibold text-[#0030a0]">
                    Ready
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl bg-[#f9f9ff] px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-[#434655]">Visit Budget Check</span>
                    <span className="font-semibold text-[#0030a0]">Confirmed Upfront</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-2xl bg-[#f9f9ff] px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-[#434655]">Patient Allergies &amp; Meds</span>
                    <span className="font-semibold text-[#2e7d32]">Patient Approved</span>
                  </div>
                </div>
              </div>

              {/* Bottom-Left Overlapping Settlement Badge */}
              <div className="mt-3 flex w-fit items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[#1a1c21] shadow-xl sm:relative sm:z-10 sm:-mt-5 sm:ml-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e8f5e9] text-[#2e7d32]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#1a1c21]">Transparent Claims</p>
                  <p className="text-[11px] text-[#434655]">Settled inside approved limit</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <h2 className="font-serif text-3xl font-medium leading-tight text-white">
              Smoother visits from check-in to claim settlement.
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#dbe1ff]">
              Connect front desk intake, approved health summaries, internal or partner
              referrals, and predictable visit billing in one place.
            </p>
          </div>
        </aside>

        {/* Right Sign-In Panel (Mobile First, Desktop Right) */}
        <main className="order-1 flex flex-col justify-between bg-white p-5 sm:p-10 lg:order-2 lg:col-span-6 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#0030a0] transition-colors hover:bg-[#eef2ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to VitaSave Home
            </Link>
            <Link
              href="/for-providers"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#e2e4f0] px-4 py-2 text-xs font-semibold text-[#434655] transition-colors hover:border-[#0030a0] hover:text-[#0030a0]"
            >
              Facility Guide
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <div className="mx-auto my-6 w-full max-w-md sm:my-8">
            <div className="flex items-center gap-3.5">
              <VitaSaveMark className="h-11 w-11 shrink-0" />
              <div>
                <h1 className="flex flex-wrap items-baseline gap-x-1.5">
                  <VitaSaveWordmark className="text-2xl sm:text-[1.75rem]" />
                  <span className="font-sans text-lg font-bold tracking-tight text-[#1a1c21]">
                    Provider Portal
                  </span>
                </h1>
                <p className="text-xs font-medium text-[#434655]">
                  Hospitals, Clinics, Laboratories &amp; Pharmacies
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#434655]">
              Sign in with your facility staff credentials issued through the VitaSave backend.
            </p>

            {error && (
              <div className="mt-4">
                <InlineAlert tone="error" message={error} />
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="provider-email" className="block text-xs font-semibold text-[#1a1c21]">
                  Staff Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#434655]"
                    aria-hidden="true"
                  />
                  <input
                    id="provider-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="clinician@facility.org"
                    className="min-h-[48px] w-full rounded-xl border border-[#e2e4f0] bg-[#f9f9ff] py-2.5 pr-4 pl-10 text-base text-[#1a1c21] placeholder:text-[#6b7085] focus:border-[#0030a0] focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="provider-password"
                    className="block text-xs font-semibold text-[#1a1c21]"
                  >
                    Password
                  </label>
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-[44px] items-center rounded-lg px-1 text-xs font-medium text-[#0030a0] hover:underline"
                  >
                    Need account help?
                  </Link>
                </div>
                <div className="relative">
                  <LockKeyhole
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#434655]"
                    aria-hidden="true"
                  />
                  <input
                    id="provider-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="min-h-[48px] w-full rounded-xl border border-[#e2e4f0] bg-[#f9f9ff] py-2.5 pr-12 pl-10 text-base text-[#1a1c21] placeholder:text-[#6b7085] focus:border-[#0030a0] focus:bg-white focus:outline-none sm:text-sm"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-[#434655] transition-colors hover:bg-[#eef2ff] hover:text-[#0030a0]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0030a0] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {loading ? "Authenticating..." : "Sign In to HMS & EHR"}
              </button>
            </form>

            {previewAllowed && (
              <div className="mt-6 rounded-2xl border border-[#f57f17]/35 bg-[#fffbeb] p-4">
                <div className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#92400e]">
                      Development Preview Access
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#434655]">
                      FastAPI currently scopes user roles to patient and admin roles. Use a non-production preview session to test the multi-provider HMS and EHR workflows.
                    </p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={previewLoading}
                    onClick={() => handlePreviewLogin("facility_admin", "prov-gh-lagos")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Hospital Preview
                  </button>
                  <button
                    type="button"
                    disabled={previewLoading}
                    onClick={() => handlePreviewLogin("clinician", "prov-city-clinic")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Clinic Preview
                  </button>
                  <button
                    type="button"
                    disabled={previewLoading}
                    onClick={() => handlePreviewLogin("lab_technician", "prov-synlab")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Lab Preview
                  </button>
                  <button
                    type="button"
                    disabled={previewLoading}
                    onClick={() => handlePreviewLogin("pharmacist", "prov-healthplus")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Pharmacy Preview
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e8e7ef] pt-2 text-xs text-[#434655]">
            <span>New facility?</span>
            <Link
              href="/#contact"
              className="inline-flex min-h-[44px] items-center rounded-lg px-1 font-semibold text-[#0030a0] hover:underline"
            >
              Apply to Join Network
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
