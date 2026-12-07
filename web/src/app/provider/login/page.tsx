"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, LockKeyhole } from "lucide-react";

import { VitaSaveMark, VitaSaveWordmark } from "@/components/brand/VitaSaveLogo";

import { InlineAlert } from "@/components/ui/Primitives";
import { isDevPreviewAvailable } from "@/lib/config";

export default function ProviderLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <div className="flex min-h-screen flex-col justify-center bg-[#f3f3fa] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0030a0] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to VitaSave Home
        </Link>

        <div className="rounded-2xl border border-[#c4c5d7] bg-white p-8">
          <div className="flex items-center gap-3.5">
            <VitaSaveMark className="h-11 w-11 shrink-0" />
            <div>
              <h1 className="flex flex-wrap items-baseline gap-x-1.5">
                <VitaSaveWordmark className="text-2xl" />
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
              <input
                id="provider-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="clinician@facility.org"
                className="mt-1.5 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3.5 py-2.5 text-sm text-[#1a1c21]"
              />
            </div>

            <div>
              <label
                htmlFor="provider-password"
                className="block text-xs font-semibold text-[#1a1c21]"
              >
                Password
              </label>
              <input
                id="provider-password"
                type="password"
                required
                minLength={8}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3.5 py-2.5 text-sm text-[#1a1c21]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0030a0] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] disabled:opacity-60"
            >
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              {loading ? "Authenticating..." : "Sign In to HMS & EHR"}
            </button>
          </form>

          {previewAllowed && (
            <div className="mt-6 rounded-xl border border-[#f57f17]/40 bg-[#fff8e1] p-4">
              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#92400e]">
                    Development Preview Access
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#434655]">
                    FastAPI currently scopes `users.role` to patient and admin roles. Use a non-production preview session to test the multi-provider HMS and EHR workflows.
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={previewLoading}
                  onClick={() => handlePreviewLogin("facility_admin", "prov-gh-lagos")}
                  className="rounded-md border border-[#b45309]/40 bg-white px-2.5 py-2 text-xs font-semibold text-[#92400e] hover:bg-[#fffdf6]"
                >
                  Hospital Preview
                </button>
                <button
                  type="button"
                  disabled={previewLoading}
                  onClick={() => handlePreviewLogin("clinician", "prov-city-clinic")}
                  className="rounded-md border border-[#b45309]/40 bg-white px-2.5 py-2 text-xs font-semibold text-[#92400e] hover:bg-[#fffdf6]"
                >
                  Clinic Preview
                </button>
                <button
                  type="button"
                  disabled={previewLoading}
                  onClick={() => handlePreviewLogin("lab_technician", "prov-synlab")}
                  className="rounded-md border border-[#b45309]/40 bg-white px-2.5 py-2 text-xs font-semibold text-[#92400e] hover:bg-[#fffdf6]"
                >
                  Lab Preview
                </button>
                <button
                  type="button"
                  disabled={previewLoading}
                  onClick={() => handlePreviewLogin("pharmacist", "prov-healthplus")}
                  className="rounded-md border border-[#b45309]/40 bg-white px-2.5 py-2 text-xs font-semibold text-[#92400e] hover:bg-[#fffdf6]"
                >
                  Pharmacy Preview
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
