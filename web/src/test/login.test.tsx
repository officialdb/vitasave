import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

const pushMock = vi.fn();
const refreshMock = vi.fn();

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: pushMock,
    refresh: refreshMock,
  }),
}));

import ProviderLoginPage from "@/app/provider/login/page";
import AdminLoginPage from "@/app/admin/login/page";

describe("Redesigned Provider and Admin Login Pages", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    pushMock.mockReset();
    refreshMock.mockReset();
  });

  it("toggles password visibility and submits Provider Login cleanly", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: "ok" }),
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<ProviderLoginPage />);

    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;
    expect(passwordInput.type).toBe("password");

    const toggleButton = screen.getByRole("button", { name: /Show password/i });
    fireEvent.click(toggleButton);
    expect(passwordInput.type).toBe("text");
    expect(screen.getByRole("button", { name: /Hide password/i })).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    fireEvent.change(screen.getByLabelText(/Staff Email Address/i), {
      target: { value: "doctor@clinic.org" },
    });
    fireEvent.change(passwordInput, { target: { value: "supersecret123" } });
    fireEvent.click(screen.getByRole("button", { name: /Sign In to HMS & EHR/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/session/login",
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({
            email: "doctor@clinic.org",
            password: "supersecret123",
            portalScope: "provider",
          }),
        })
      );
      expect(pushMock).toHaveBeenCalledWith("/provider");
      expect(refreshMock).toHaveBeenCalled();
    });

    expect(screen.getByRole("link", { name: /Facility Guide/i })).toHaveAttribute(
      "href",
      "/for-providers"
    );
  });

  it("toggles password visibility and displays error alert on failed Admin Login", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ detail: "Invalid staff credentials" }),
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<AdminLoginPage />);

    const passwordInput = screen.getByLabelText("Password") as HTMLInputElement;
    expect(passwordInput.type).toBe("password");
    fireEvent.click(screen.getByRole("button", { name: /Show password/i }));
    expect(passwordInput.type).toBe("text");

    fireEvent.change(screen.getByLabelText(/Internal Staff Email/i), {
      target: { value: "ops@vitasave.ng" },
    });
    fireEvent.change(passwordInput, { target: { value: "wrongpass99" } });
    fireEvent.click(screen.getByRole("button", { name: /Sign In to Admin Portal/i }));

    await waitFor(() => {
      expect(screen.getByText(/Invalid staff credentials/i)).toBeInTheDocument();
    });
    expect(pushMock).not.toHaveBeenCalled();
    expect(screen.getAllByRole("link", { name: /Switch to Provider Login|Provider Login/i })[0]).toHaveAttribute(
      "href",
      "/provider/login"
    );
  });
});
