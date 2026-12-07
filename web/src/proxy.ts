import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  ACCESS_TOKEN_COOKIE,
  isDevPreviewAvailable,
  PREVIEW_COOKIE,
  REFRESH_TOKEN_COOKIE,
} from "@/lib/config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken =
    Boolean(request.cookies.get(ACCESS_TOKEN_COOKIE)?.value) ||
    Boolean(request.cookies.get(REFRESH_TOKEN_COOKIE)?.value);
  const previewCookie = request.cookies.get(PREVIEW_COOKIE)?.value;
  const previewAllowed = isDevPreviewAvailable();

  if (
    (pathname === "/provider" || pathname.startsWith("/provider/")) &&
    pathname !== "/provider/login"
  ) {
    const hasProviderPreview = previewAllowed && previewCookie === "provider";
    if (!hasToken && !hasProviderPreview) {
      return NextResponse.redirect(new URL("/provider/login", request.url));
    }
  }

  if (
    (pathname === "/admin" || pathname.startsWith("/admin/")) &&
    pathname !== "/admin/login"
  ) {
    const hasAdminPreview = previewAllowed && previewCookie === "admin";
    if (!hasToken && !hasAdminPreview) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/provider/:path*", "/admin/:path*"],
};
