import { NextRequest, NextResponse } from "next/server";

import { ACCESS_TOKEN_COOKIE, getFastApiBaseUrl, REFRESH_TOKEN_COOKIE } from "@/lib/config";
import { clearAuthCookies, isHttpsRequest, setAuthCookies } from "@/lib/auth/cookies";
import type { TokenPair } from "@/types/api";

const ALLOWED_METHODS = new Set(["GET", "POST", "PATCH", "PUT", "DELETE"]);

async function proxyRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  if (!ALLOWED_METHODS.has(req.method)) {
    return NextResponse.json({ detail: "Method not allowed" }, { status: 405 });
  }

  const { path } = await context.params;
  if (!path || path.length === 0 || path.some((segment) => segment === ".." || segment.includes("\\"))) {
    return NextResponse.json({ detail: "Invalid API path" }, { status: 400 });
  }

  const targetPath = path.map(encodeURIComponent).join("/");
  const search = req.nextUrl.search;
  const targetUrl = `${getFastApiBaseUrl()}/${targetPath}${search}`;

  const accessToken = req.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = req.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  const bodyBuffer = req.method === "GET" || req.method === "DELETE" ? undefined : await req.text();

  const forward = async (bearer?: string): Promise<Response> => {
    const headers: Record<string, string> = {
      Accept: "application/json",
    };
    if (bodyBuffer) {
      headers["Content-Type"] = req.headers.get("content-type") || "application/json";
    }
    if (bearer) {
      headers["Authorization"] = `Bearer ${bearer}`;
    }
    return fetch(targetUrl, {
      method: req.method,
      headers,
      body: bodyBuffer || undefined,
      cache: "no-store",
    });
  };

  let backendRes: Response;
  try {
    backendRes = await forward(accessToken);
  } catch {
    return NextResponse.json(
      { detail: "FastAPI backend is unreachable" },
      { status: 503 },
    );
  }

  let rotatedTokens: TokenPair | null = null;
  if (backendRes.status === 401 && refreshToken) {
    try {
      const refreshRes = await fetch(`${getFastApiBaseUrl()}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refreshToken }),
        cache: "no-store",
      });
      if (refreshRes.ok) {
        rotatedTokens = (await refreshRes.json()) as TokenPair;
        backendRes = await forward(rotatedTokens.access_token);
      } else {
        const unauthorized = NextResponse.json({ detail: "Session expired" }, { status: 401 });
        clearAuthCookies(unauthorized);
        return unauthorized;
      }
    } catch {
      return NextResponse.json({ detail: "FastAPI backend is unreachable" }, { status: 503 });
    }
  }

  const responseText = await backendRes.text();
  const nextRes = new NextResponse(responseText, {
    status: backendRes.status,
    headers: {
      "Content-Type": backendRes.headers.get("content-type") || "application/json",
    },
  });

  if (rotatedTokens) {
    setAuthCookies(nextRes, rotatedTokens, isHttpsRequest(req));
  }

  return nextRes;
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PATCH = proxyRequest;
export const PUT = proxyRequest;
export const DELETE = proxyRequest;
