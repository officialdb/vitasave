import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ProviderWorkspaceProvider } from "@/components/provider/ProviderWorkspaceContext";
import ProviderPatientsPage from "@/app/provider/(workspace)/patients/page";
import type { UserRead } from "@/types/api";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("@/lib/api/endpoints", () => ({
  publicApi: {
    listProviders: vi.fn().mockResolvedValue({ items: [] }),
  },
}));

const mockFacilityUser: UserRead = {
  id: "u-prov-1",
  email: "admin@ghlagos.example",
  full_name: "Tunde Bakare",
  phone_number: null,
  role: "facility_admin",
  is_active: true,
  is_verified: true,
  created_at: "2026-12-01T00:00:00Z",
  updated_at: "2026-12-01T00:00:00Z",
  provider_id: "prov-gh-lagos",
};

describe("Provider Patient Registry & Identity Safeguards", () => {
  it("blocks unrestricted 11-digit national identity lookups and supports controlled duplicate merges", () => {
    render(
      <ProviderWorkspaceProvider user={mockFacilityUser} isPreviewMode={true}>
        <ProviderPatientsPage />
      </ProviderWorkspaceProvider>,
    );

    expect(screen.getByText("Amina Ibrahim")).toBeInTheDocument();
    expect(screen.getByText(/Potential Match:/i)).toBeInTheDocument();

    const searchInput = screen.getByRole("searchbox", {
      name: /Search patients by MRN, name, or phone/i,
    });
    fireEvent.change(searchInput, { target: { value: "12345678901" } });

    expect(
      screen.getByText(/Unrestricted Sensitive Identity Lookup Blocked/i),
    ).toBeInTheDocument();
    expect(screen.queryByText("Amina Ibrahim")).not.toBeInTheDocument();

    // Clearing sensitive query restores normal search and controlled merge action
    fireEvent.change(searchInput, { target: { value: "" } });
    const mergeButton = screen.getByRole("button", { name: /Merge into/i });
    fireEvent.click(mergeButton);

    expect(screen.getByText(/Controlled merge completed:/i)).toBeInTheDocument();
  });
});
