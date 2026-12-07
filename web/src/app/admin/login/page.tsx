"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LockKeyhole, ShieldAlert } from "lucide-react";

import { VitaSaveMark, VitaSaveWordmark } from "@/components/brand/VitaSaveLogo";

import { InlineAlert } from "@/components/ui/Primitives";
import { isDevPreviewAvailable } from "@/lib/config";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <div className="flex min-h-screen flex-col justify-center bg-[#1a1c21] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#c4c5d7] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Return to Public Site
        </Link>

        <div className="rounded-2xl border border-[#434655] bg-white p-8">
          <div className="flex items-center gap-3.5">
            <VitaSaveMark className="h-11 w-11 shrink-0" />
            <div>
              <h1 className="flex flex-wrap items-baseline gap-x-1.5">
                <VitaSaveWordmark className="text-2xl" />
                <span className="font-sans text-lg font-bold tracking-tight text-[#1a1c21]">
                  Internal Operations
                </span>
              </h1>
              <p className="text-xs font-medium text-[#434655]">
                Restricted Staff Administration &amp; Compliance
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#c4c5d7] bg-[#f3f3fa] p-3 text-xs text-[#434655]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0030a0]" aria-hidden="true" />
            <p>
              Access is restricted to authorized VitaSave staff (`admin`, `super_admin`, and compliance/finance roles). All sessions and investigations are audited.
            </p>
          </div>

          {error && (
            <div className="mt-4">
              <InlineAlert tone="error" message={error} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-[#1a1c21]">
                Internal Staff Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@vitasave.ng"
                className="mt-1.5 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3.5 py-2.5 text-sm text-[#1a1c21]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-[#1a1c21]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={8}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter staff password"
                className="mt-1.5 w-full rounded-lg border border-[#c4c5d7] bg-[#f9f9ff] px-3.5 py-2.5 text-sm text-[#1a1c21]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0030a0] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f45cf] disabled:opacity-60"
            >
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              {loading ? "Verifying Credentials..." : "Sign In to Admin Portal"}
            </button>
          </form>

          {previewAllowed && (
            <div className="mt-6 rounded-xl border border-[#f57f17]/40 bg-[#fff8e1] p-4">
              <p className="text-xs font-semibold text-[#92400e]">
                Development Preview Sessions (Non-Production)
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handlePreviewAdmin("super_admin")}
                  className="rounded border border-[#b45309]/40 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#92400e]"
                >
                  Super Admin Preview
                </button>
                <button
                  type="button"
                  onClick={() => handlePreviewAdmin("compliance_officer")}
                  className="rounded border border-[#b45309]/40 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#92400e]"
                >
                  Compliance Officer
                </button>
                <button
                  type="button"
                  onClick={() => handlePreviewAdmin("finance_approver")}
                  className="rounded border border-[#b45309]/40 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#92400e]"
                >
                  Finance Approver
                </button>
                <button
                  type="button"
                  onClick={() => handlePreviewAdmin("operations_admin")}
                  className="rounded border border-[#b45309]/40 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#92400e]"
                >
                  Operations Admin
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
