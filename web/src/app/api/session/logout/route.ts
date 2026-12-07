import { NextRequest, NextResponse } from "next/server";

import { getFastApiBaseUrl, REFRESH_TOKEN_COOKIE } from "@/lib/config";
import { clearAuthCookies } from "@/lib/auth/cookies";

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  if (refreshToken) {
    await fetch(`${getFastApiBaseUrl()}/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
      cache: "no-store",
    }).catch(() => undefined);
  }

  const response = NextResponse.json({ message: "Signed out" }, { status: 200 });
  clearAuthCookies(response);
  return response;
}
