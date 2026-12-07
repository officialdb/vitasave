import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import ChallengesPage from "@/app/challenges/page";
import FaqPage from "@/app/faq/page";
import ForPatientsPage from "@/app/for-patients/page";
import ForProvidersPage from "@/app/for-providers/page";
import HowItWorksPage from "@/app/how-it-works/page";
import PublicLandingPage from "@/app/page";

const mockUsePathname = vi.fn(() => "/");

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

const JARGON_PATTERN =
  /FastAPI|Next\.js|Flutter|PostgreSQL|Redis|short-lived visit token|longitudinal|immutable|configurable facilities|electronic health records workspace|API|MRN|provenance|break-glass|tenant/i;

describe("Public VitaSave Landing Page (/) & Navigation", () => {
  it("renders warm Problem-Solution-Value hero without pill badge, jargon, em dashes, or admin links", () => {
    mockUsePathname.mockReturnValue("/");
    const { container } = render(<PublicLandingPage />);
    const fullText = container.textContent || "";

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Healthcare shouldn't feel like a financial emergency\./i,
    );

    const eyebrow = screen.getByText(
      /Organized healthcare for patients and providers/i,
    );
    expect(eyebrow).not.toHaveClass("rounded-full");

    expect(fullText).not.toMatch(JARGON_PATTERN);
    expect(fullText).not.toContain("—");

    const links = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(links.some((href) => href?.startsWith("/admin"))).toBe(false);
    expect(links).toContain("/provider/login");
    expect(links).toContain("/challenges");
    expect(links).toContain("/how-it-works");
    expect(links).toContain("/for-patients");
    expect(links).toContain("/for-providers");
    expect(links).toContain("/faq");

    const brandLinks = screen.getAllByRole("link", { name: /^VitaSave$/i });
    expect(brandLinks).toHaveLength(2);
    for (const brandLink of brandLinks) {
      expect(brandLink).toHaveAttribute("href", "/");
      expect(brandLink.querySelector("svg")).toBeInTheDocument();
    }

    const svgGradientIds = Array.from(container.querySelectorAll("linearGradient")).map(
      (el) => el.getAttribute("id"),
    );
    expect(svgGradientIds.length).toBeGreaterThanOrEqual(4);
    expect(new Set(svgGradientIds).size).toBe(svgGradientIds.length);
  });

  it("supports accessible mobile navigation, active route indication, Escape dismissal, and scroll lock cleanup", () => {
    mockUsePathname.mockReturnValue("/for-patients");
    render(<PublicLandingPage />);

    const primaryNav = screen.getByRole("navigation", { name: /Primary navigation/i });
    const desktopActiveLink = within(primaryNav).getByRole("link", { name: "For Patients" });
    expect(desktopActiveLink).toHaveAttribute("href", "/for-patients");
    expect(desktopActiveLink).toHaveAttribute("aria-current", "page");

    const menuButton = screen.getByRole("button", { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveAttribute("aria-controls", "mobile-navigation-menu");

    fireEvent.click(menuButton);

    const closeButton = screen.getByRole("button", { name: /Close navigation menu/i });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");
    expect(document.body.style.overflow).toBe("hidden");

    const dialog = screen.getByRole("dialog", { name: /Mobile navigation/i });
    const mobileLink = within(dialog).getByRole("link", { name: "How It Works" });
    expect(mobileLink).toHaveAttribute("href", "/how-it-works");
    fireEvent.click(mobileLink);

    expect(screen.queryByRole("dialog", { name: /Mobile navigation/i })).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");

    // Re-open and dismiss with Escape key
    fireEvent.click(screen.getByRole("button", { name: /Open navigation menu/i }));
    expect(screen.getByRole("dialog", { name: /Mobile navigation/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });

    expect(screen.queryByRole("dialog", { name: /Mobile navigation/i })).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });

  it("supports WAI-ARIA tabs in LandingShowcase and FAQ accordion toggle", () => {
    mockUsePathname.mockReturnValue("/");
    render(<PublicLandingPage />);

    const patientTab = screen.getByRole("tab", { name: /Patient Experience/i });
    const providerTab = screen.getByRole("tab", { name: /Provider Workspace/i });
    expect(patientTab).toHaveAttribute("aria-selected", "true");
    expect(providerTab).toHaveAttribute("aria-selected", "false");

    fireEvent.keyDown(patientTab, { key: "ArrowRight" });
    expect(providerTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Smooth Check-Ins & Shared Summaries/i)).toBeInTheDocument();

    fireEvent.keyDown(providerTab, { key: "ArrowLeft" });
    expect(patientTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Pre-Planned Visit Budgets/i)).toBeInTheDocument();

    const faqBtn = screen.getByRole("button", {
      name: /Who controls access to my medical records\?/i,
    });
    expect(faqBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(faqBtn);
    expect(faqBtn).toHaveAttribute("aria-expanded", "true");
  });

  it("validates and submits the contact inquiry form accessibly", () => {
    mockUsePathname.mockReturnValue("/");
    render(<PublicLandingPage />);

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /Please complete your name, email address, and message/i,
    );

    const patientRadio = screen.getByRole("radio", { name: /Patient or Caregiver/i });
    fireEvent.click(patientRadio);
    expect(patientRadio).toHaveAttribute("aria-checked", "true");
    expect(screen.queryByLabelText(/Facility Name and Type/i)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Amina Ibrahim" },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "amina@example.org" },
    });
    fireEvent.change(screen.getByLabelText(/How can we help\?/i), {
      target: { value: "How do I invite a caregiver?" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/Message Received/i);
  });

  it("renders all five dedicated public pages cleanly without em dashes or technical jargon", () => {
    const pages: Array<{ path: string; component: React.ReactElement; heading: RegExp }> = [
      {
        path: "/challenges",
        component: <ChallengesPage />,
        heading: /Why getting and delivering care feels harder than it should/i,
      },
      {
        path: "/how-it-works",
        component: <HowItWorksPage />,
        heading: /Four simple steps from planning to settled care/i,
      },
      {
        path: "/for-patients",
        component: <ForPatientsPage />,
        heading: /Better access, clearer costs, and calmer care visits/i,
      },
      {
        path: "/for-providers",
        component: <ForProvidersPage />,
        heading: /Smoother check-ins, connected referrals, and faster billing/i,
      },
      {
        path: "/faq",
        component: <FaqPage />,
        heading: /Frequently asked questions/i,
      },
    ];

    for (const entry of pages) {
      mockUsePathname.mockReturnValue(entry.path);
      const { container, unmount } = render(entry.component);
      const text = container.textContent || "";

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(entry.heading);
      expect(text).not.toMatch(JARGON_PATTERN);
      expect(text).not.toContain("—");

      const hrefs = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href"));
      expect(hrefs.some((href) => href?.startsWith("/admin"))).toBe(false);

      unmount();
    }
  });
});
