import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { isDevPreviewAvailable, PREVIEW_COOKIE, USER_META_COOKIE } from "@/lib/config";
import { clearAuthCookies, encodeUserMetaCookie, isHttpsRequest } from "@/lib/auth/cookies";
import type { UserRead } from "@/types/api";

const PreviewSchema = z.object({
  portal: z.enum(["provider", "admin"]),
  role: z.string().min(2).max(40).optional(),
  providerId: z.string().optional(),
});

export async function POST(req: NextRequest) {
  if (!isDevPreviewAvailable()) {
    return NextResponse.json(
      { detail: "Development preview sessions are disabled in production." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON" }, { status: 400 });
  }

  const parsed = PreviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ detail: "Invalid preview session request" }, { status: 422 });
  }

  const { portal, role, providerId } = parsed.data;
  const now = new Date().toISOString();
  const previewUser: UserRead =
    portal === "admin"
      ? {
          id: "preview-admin-01",
          email: "compliance.preview@vitasave.ng",
          full_name: "Adaobi Nwosu (Dev Preview)",
          phone_number: "+234-800-000-0100",
          role: role || "super_admin",
          is_active: true,
          is_verified: true,
          created_at: now,
          updated_at: now,
        }
      : {
          id: "preview-prov-01",
          email: "dr.adeyemi@ghlagos.example",
          full_name: "Dr. Folake Adeyemi (Dev Preview)",
          phone_number: "+234-800-000-0200",
          role: role || "facility_admin",
          is_active: true,
          is_verified: true,
          created_at: now,
          updated_at: now,
          provider_id: providerId || "prov-gh-lagos",
          branch_id: "br-gh-vi",
        };

  const response = NextResponse.json({ user: previewUser, preview: true }, { status: 200 });
  clearAuthCookies(response);

  const secure = isHttpsRequest(req);
  response.cookies.set(USER_META_COOKIE, encodeUserMetaCookie(previewUser), {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  response.cookies.set(PREVIEW_COOKIE, portal, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}
