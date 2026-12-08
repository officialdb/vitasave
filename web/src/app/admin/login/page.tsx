"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { VitaSaveLogo, VitaSaveMark, VitaSaveWordmark } from "@/components/brand/VitaSaveLogo";
import { InlineAlert } from "@/components/ui/Primitives";
import { isDevPreviewAvailable } from "@/lib/config";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const previewAllowed = isDevPreviewAvailable();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/session/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, portalScope: "admin" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || "Administrator authentication failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error communicating with authentication gateway.");
    } finally {
      setLoading(false);
    }
  }

  async function handlePreviewAdmin(role: string) {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/session/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portal: "admin", role }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.detail || "Preview mode unavailable.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to start admin preview session.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#0c1324] px-3 py-6 sm:px-6 sm:py-10">
      {/* Subtle architectural corner glows inspired by layered reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[#0f45cf]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-28 h-80 w-80 rounded-full bg-[#0030a0]/35 blur-3xl"
      />

      <div className="relative my-auto mx-auto grid w-full max-w-5xl items-stretch lg:grid-cols-12">
        {/* Left Overlapping Elevated Login Card */}
        <main className="relative z-10 flex flex-col justify-between rounded-3xl border border-[#e2e4f0] bg-white p-5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.45)] sm:p-10 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#0030a0] transition-colors hover:bg-[#eef2ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Return to Public Site
            </Link>
            <span className="rounded-full bg-[#f3f3fa] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#434655]">
              Staff Restricted
            </span>
          </div>

          <div className="my-6 sm:my-7">
            <div className="flex items-center gap-3.5">
              <VitaSaveMark className="h-11 w-11 shrink-0" />
              <div>
                <h1 className="flex flex-wrap items-baseline gap-x-1.5">
                  <VitaSaveWordmark className="text-2xl sm:text-[1.75rem]" />
                  <span className="font-sans text-lg font-bold tracking-tight text-[#1a1c21]">
                    Internal Operations
                  </span>
                </h1>
                <p className="text-xs font-medium text-[#434655]">
                  Restricted Staff Administration &amp; Compliance
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#e2e4f0] bg-[#f9f9ff] p-3.5 text-xs leading-5 text-[#434655]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0030a0]" aria-hidden="true" />
              <p>
                Access is restricted to authorized VitaSave staff (admin, super_admin, and compliance/finance roles). All sessions and investigations are audited.
              </p>
            </div>

            {error && (
              <div className="mt-4">
                <InlineAlert tone="error" message={error} />
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-email" className="block text-xs font-semibold text-[#1a1c21]">
                  Internal Staff Email
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#434655]"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="staff@vitasave.ng"
                    className="min-h-[48px] w-full rounded-xl border border-[#e2e4f0] bg-[#f9f9ff] py-2.5 pr-4 pl-10 text-base text-[#1a1c21] placeholder:text-[#6b7085] focus:border-[#0030a0] focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-[#1a1c21]"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <KeyRound
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#434655]"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter staff password"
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
                <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                {loading ? "Verifying Credentials..." : "Sign In to Admin Portal"}
              </button>
            </form>

            {previewAllowed && (
              <div className="mt-6 rounded-2xl border border-[#f57f17]/35 bg-[#fffbeb] p-4">
                <p className="text-xs font-semibold text-[#92400e]">
                  Development Preview Sessions (Non-Production)
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handlePreviewAdmin("super_admin")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Super Admin Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreviewAdmin("compliance_officer")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Compliance Officer
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreviewAdmin("finance_approver")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Finance Approver
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreviewAdmin("operations_admin")}
                    className="min-h-[44px] rounded-xl border border-[#b45309]/35 bg-white px-3 py-2 text-xs font-semibold text-[#92400e] transition-colors hover:bg-[#fffdf6]"
                  >
                    Operations Admin
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e8e7ef] pt-2 text-xs text-[#434655]">
            <span>Healthcare facility staff?</span>
            <Link
              href="/provider/login"
              className="inline-flex min-h-[44px] items-center rounded-lg px-1 font-semibold text-[#0030a0] hover:underline"
            >
              Switch to Provider Login
            </Link>
          </div>
        </main>

        {/* Right Sculpted Royal-Blue Organic Curve Backdrop (Nested overlapping depth on Desktop) */}
        <aside
          aria-label="Admin security standards"
          className="relative mt-6 flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0030a0] via-[#093bbb] to-[#082266] p-6 text-white shadow-[0_24px_60px_-20px_rgba(0,48,160,0.45)] sm:p-10 lg:col-span-5 lg:my-6 lg:-ml-6 lg:pl-12"
        >
          <svg
            viewBox="0 0 400 500"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 400 0 C 260 65, 310 190, 175 240 C 65 280, 130 430, 0 500 L 400 500 Z"
              fill="#144ce0"
            />
            <path
              d="M 0 110 C 140 140, 190 40, 320 0 L 0 0 Z"
              fill="#002175"
              opacity="0.65"
            />
          </svg>

          <div className="relative">
            <VitaSaveLogo size="md" tone="inverse" />
            <h2 className="mt-8 font-serif text-3xl font-medium leading-tight text-white">
              Govern with clear audit trails.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#dbe1ff]">
              Dedicated console for compliance verification, partner facility onboarding,
              and platform financial oversight.
            </p>
          </div>

          <div className="relative my-8 space-y-5">
            <div className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#c7f32c]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white">Audited Every Session</h3>
                <p className="mt-1 text-xs leading-5 text-[#dbe1ff]">
                  Every review, escalation, and adjustment records operator identity and
                  timestamp cleanly.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#c7f32c]">
                <Activity className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white">Scoped Staff Permissions</h3>
                <p className="mt-1 text-xs leading-5 text-[#dbe1ff]">
                  Role gates separate compliance reviews from finance approvals and
                  platform support.
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between border-t border-white/20 pt-3 text-xs">
            <span className="text-[#dbe1ff]">Provider staff member?</span>
            <Link
              href="/provider/login"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 font-semibold text-[#c7f32c] hover:underline"
            >
              Provider Login
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
