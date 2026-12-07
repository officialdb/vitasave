import { NextRequest, NextResponse } from "next/server";

import { ACCESS_TOKEN_COOKIE, getFastApiBaseUrl, REFRESH_TOKEN_COOKIE } from "@/lib/config";
import { clearAuthCookies, isHttpsRequest, setAuthCookies } from "@/lib/auth/cookies";
import type { TokenPair, UserRead } from "@/types/api";

export async function GET(req: NextRequest) {
  const accessToken = req.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = req.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

  if (!accessToken && !refreshToken) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  const baseUrl = getFastApiBaseUrl();

  if (accessToken) {
    try {
      const meRes = await fetch(`${baseUrl}/users/me`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      });
      if (meRes.ok) {
        const user = (await meRes.json()) as UserRead;
        return NextResponse.json({ user }, { status: 200 });
      }
    } catch {
      return NextResponse.json({ user: null, backendOffline: true }, { status: 503 });
    }
  }

  if (refreshToken) {
    try {
      const refreshRes = await fetch(`${baseUrl}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refreshToken }),
        cache: "no-store",
      });
      if (refreshRes.ok) {
        const tokenPair = (await refreshRes.json()) as TokenPair;
        const response = NextResponse.json({ user: tokenPair.user }, { status: 200 });
        setAuthCookies(response, tokenPair, isHttpsRequest(req));
        return response;
      }
    } catch {
      return NextResponse.json({ user: null, backendOffline: true }, { status: 503 });
    }
  }

  const response = NextResponse.json({ user: null }, { status: 200 });
  clearAuthCookies(response);
  return response;
}
