import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE, USER_META_COOKIE } from "@/lib/config";
import type { TokenPair, UserRead } from "@/types/api";

export function isHttpsRequest(req: NextRequest): boolean {
  return req.nextUrl.protocol === "https:" || req.headers.get("x-forwarded-proto") === "https";
}

export function setAuthCookies(response: NextResponse, tokenPair: TokenPair, secure: boolean): void {
  response.cookies.set(ACCESS_TOKEN_COOKIE, tokenPair.access_token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60, // 1 hour matching FastAPI default
  });
  response.cookies.set(REFRESH_TOKEN_COOKIE, tokenPair.refresh_token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days matching FastAPI default
  });
  response.cookies.set(USER_META_COOKIE, encodeUserMetaCookie(tokenPair.user), {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export function clearAuthCookies(response: NextResponse): void {
  response.cookies.delete(ACCESS_TOKEN_COOKIE);
  response.cookies.delete(REFRESH_TOKEN_COOKIE);
  response.cookies.delete(USER_META_COOKIE);
}

export function encodeUserMetaCookie(user: UserRead): string {
  const minimal = {
    id: user.id,
    email: user.email,
    full_name: user.full_name,
    role: user.role,
    is_active: user.is_active,
    is_verified: user.is_verified,
    provider_id: user.provider_id ?? null,
    branch_id: user.branch_id ?? null,
  };
  return Buffer.from(JSON.stringify(minimal), "utf8").toString("base64url");
}

export function decodeUserMetaCookie(raw?: string | null): Partial<UserRead> | null {
  if (!raw) return null;
  try {
    const json = Buffer.from(raw, "base64url").toString("utf8");
    return JSON.parse(json) as Partial<UserRead>;
  } catch {
    return null;
  }
}
