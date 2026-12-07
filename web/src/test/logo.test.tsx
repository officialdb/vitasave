import React from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { VitaSaveLogo } from "@/components/brand/VitaSaveLogo";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import { PublicFooter } from "@/components/landing/PublicPageChrome";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
import AdminLoginPage from "@/app/admin/login/page";
import ProviderLoginPage from "@/app/provider/login/page";
import type { UserRead } from "@/types/api";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/provider",
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
}));

const mockUser: UserRead = {
  id: "u-1",
  email: "admin@facility.org",
  full_name: "Dr. Folake Adeyemi",
  phone_number: null,
  role: "facility_admin",
  is_active: true,
  is_verified: true,
  created_at: "2026-12-01T00:00:00Z",
  updated_at: "2026-12-01T00:00:00Z",
  provider_id: "prov-1",
};

describe("VitaSave Brand Logo across Web Surfaces", () => {
  it("renders unique SVG gradient IDs and unified accessible wordmark across variants", () => {
    const { container } = render(
      <div>
        <VitaSaveLogo size="md" />
        <VitaSaveLogo size="sm" suffix="HMS" subtitle="Hospital" />
        <VitaSaveLogo size="lg" tone="inverse" />
      </div>,
    );

    expect(screen.getAllByText("VitaSave")).toHaveLength(3);
    expect(screen.getByText("HMS")).toBeInTheDocument();
    expect(screen.getByText("Hospital")).toBeInTheDocument();

    const gradIds = Array.from(container.querySelectorAll("linearGradient")).map((el) =>
      el.getAttribute("id"),
    );
    expect(gradIds).toHaveLength(6);
    expect(new Set(gradIds).size).toBe(6);
  });

  it("renders the bespoke VitaSave HMS brand lockup in WorkspaceShell", () => {
    const { container } = render(
      <WorkspaceShell
        portalTitle="VitaSave HMS"
        portalSubtitle="Hospital"
        homeHref="/provider"
        loginHref="/provider/login"
        user={mockUser}
        navItems={[]}
      >
        <div>Workspace Content</div>
      </WorkspaceShell>,
    );

    const homeLink = screen.getByRole("link", { name: /VitaSave HMS: Hospital/i });
    expect(homeLink).toHaveAttribute("href", "/provider");
    expect(homeLink.querySelector("svg")).toBeInTheDocument();
    expect(screen.getByText("HMS")).toBeInTheDocument();
    expect(container.querySelectorAll("svg").length).toBeGreaterThanOrEqual(1);
  });

  it("renders the bespoke brand mark on Provider and Admin login pages", () => {
    const providerRender = render(<ProviderLoginPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/VitaSave\s*Provider Portal/i);
    expect(providerRender.container.querySelector("svg[viewBox='0 0 40 40']")).toBeInTheDocument();
    providerRender.unmount();

    const adminRender = render(<AdminLoginPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /VitaSave\s*Internal Operations/i,
    );
    expect(adminRender.container.querySelector("svg[viewBox='0 0 40 40']")).toBeInTheDocument();
  });

  it("hydrates PublicNavbar and PublicFooter cleanly without SSR/client mismatches", () => {
    const html = renderToString(
      <div>
        <PublicNavbar />
        <PublicFooter />
      </div>,
    );

    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.appendChild(container);

    const recoverableErrors: unknown[] = [];
    let root: ReturnType<typeof hydrateRoot> | null = null;

    try {
      act(() => {
        root = hydrateRoot(
          container,
          <div>
            <PublicNavbar />
            <PublicFooter />
          </div>,
          {
            onRecoverableError: (error) => {
              recoverableErrors.push(error);
            },
          },
        );
      });

      expect(recoverableErrors).toHaveLength(0);
    } finally {
      act(() => {
        root?.unmount();
      });
      container.remove();
    }
  });
});
