import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getFastApiBaseUrl } from "@/lib/config";
import { isHttpsRequest, setAuthCookies } from "@/lib/auth/cookies";
import { hasAdminPortalAccess, hasProviderPortalAccess } from "@/lib/rbac";
import type { TokenPair } from "@/types/api";

const LoginBodySchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  portalScope: z.enum(["provider", "admin"]).optional(),
});

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = LoginBodySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { detail: parsed.error.issues[0]?.message || "Invalid login request" },
      { status: 422 },
    );
  }

  const { email, password, portalScope } = parsed.data;
  const userAgent = req.headers.get("user-agent") || "VitaSave Web";

  let backendRes: Response;
  try {
    backendRes = await fetch(`${getFastApiBaseUrl()}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        device_name: portalScope === "admin" ? "VitaSave Admin Web" : "VitaSave Provider Web",
        user_agent: userAgent,
      }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { detail: "FastAPI authentication service is unreachable. Verify VITASAVE_API_BASE_URL." },
      { status: 503 },
    );
  }

  const data = await backendRes.json().catch(() => ({}));
  if (!backendRes.ok) {
    return NextResponse.json(
      { detail: (data as { detail?: string }).detail || "Invalid credentials" },
      { status: backendRes.status },
    );
  }

  const tokenPair = data as TokenPair;

  // Enforce strict portal role boundary before issuing session cookies
  if (portalScope === "admin" && !hasAdminPortalAccess(tokenPair.user)) {
    await fetch(`${getFastApiBaseUrl()}/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: tokenPair.refresh_token }),
    }).catch(() => undefined);
    return NextResponse.json(
      { detail: "Internal VitaSave administrator privileges are required for this workspace." },
      { status: 403 },
    );
  }

  if (portalScope === "provider" && !hasProviderPortalAccess(tokenPair.user, false)) {
    await fetch(`${getFastApiBaseUrl()}/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: tokenPair.refresh_token }),
    }).catch(() => undefined);
    return NextResponse.json(
      {
        detail:
          "This account does not have an assigned provider staff role in FastAPI yet. See Gap Report Section 3.1 (provider_staff role assignment).",
      },
      { status: 403 },
    );
  }

  const response = NextResponse.json({ user: tokenPair.user }, { status: 200 });
  setAuthCookies(response, tokenPair, isHttpsRequest(req));
  return response;
}
