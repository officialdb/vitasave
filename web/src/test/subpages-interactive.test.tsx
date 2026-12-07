import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  usePathname: () => "/challenges",
}));

import ChallengesPage from "@/app/challenges/page";
import HowItWorksPage from "@/app/how-it-works/page";
import ForPatientsPage from "@/app/for-patients/page";
import ForProvidersPage from "@/app/for-providers/page";
import FaqPage from "@/app/faq/page";
import { ScrollReveal } from "@/components/landing/ScrollReveal";

const JARGON_PATTERN =
  /FastAPI|Next\.js|Flutter|PostgreSQL|Redis|short-lived visit token|longitudinal|immutable|configurable facilities|electronic health records workspace|API|MRN|provenance|break-glass|tenant/i;

function assertCleanPublicCopy(container: HTMLElement) {
  const text = container.textContent ?? "";
  expect(text).not.toContain("—");
  expect(text).not.toMatch(JARGON_PATTERN);
  const adminLinks = Array.from(container.querySelectorAll("a")).filter((a) =>
    a.getAttribute("href")?.includes("/admin")
  );
  expect(adminLinks).toHaveLength(0);
}

describe("Subpage differentiated layouts and interactive widgets", () => {
  it("renders Challenges with problem index, 2x2 quadrants, and visit comparison table", () => {
    const { container } = render(<ChallengesPage />);
    expect(
      screen.getByRole("heading", {
        name: /Why getting and delivering care feels harder than it should/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText(/What changes across a complete medical visit/i)).toBeInTheDocument();
    assertCleanPublicCopy(container);
  });

  it("navigates the How It Works interactive dual-view stepper by click and keyboard", () => {
    const { container } = render(<HowItWorksPage />);
    expect(screen.getByText(/Dedicated Health Wallet/i)).toBeInTheDocument();
    expect(screen.getByText(/Connected Facility Directory/i)).toBeInTheDocument();

    const step2Tab = screen.getByRole("tab", { name: /Set visit budget/i });
    fireEvent.click(step2Tab);
    expect(step2Tab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Visit Budget Authorization/i)).toBeInTheDocument();
    expect(screen.getByText(/Front Desk Check-In/i)).toBeInTheDocument();

    fireEvent.keyDown(step2Tab, { key: "ArrowRight" });
    const step3Tab = screen.getByRole("tab", { name: /Coordinated care/i });
    expect(step3Tab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/Portable Summary & Referrals/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Next step/i }));
    expect(screen.getByRole("tab", { name: /Approve & close/i })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.getByText(/Itemized Visit Approval/i)).toBeInTheDocument();
    assertCleanPublicCopy(container);
  });

  it("renders For Patients split phone preview and switches care journey scenarios", () => {
    const { container } = render(<ForPatientsPage />);
    expect(screen.getByLabelText(/Patient App overview preview/i)).toBeInTheDocument();
    expect(screen.getByText(/Walk in prepared without touching rent or grocery money/i)).toBeInTheDocument();

    const caregiverTab = screen.getByRole("tab", { name: /Caring for Family/i });
    fireEvent.click(caregiverTab);
    expect(caregiverTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Support a spouse, child, or aging parent from wherever you are/i)
    ).toBeInTheDocument();
    assertCleanPublicCopy(container);
  });

  it("renders For Providers facility explorer tabs and cross-facility comparison matrix", () => {
    const { container } = render(<ForProvidersPage />);
    expect(screen.getByRole("table")).toBeInTheDocument();

    const labsTab = screen.getByRole("tab", { name: /Diagnostic Labs/i });
    fireEvent.click(labsTab);
    expect(labsTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Receive structured test requests and return verified results automatically/i)
    ).toBeInTheDocument();

    const pharmaciesTab = screen.getByRole("tab", { name: /Pharmacies/i });
    fireEvent.click(pharmaciesTab);
    expect(pharmaciesTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Check allergies before dispensing and manage refills and expiry smoothly/i)
    ).toBeInTheDocument();
    assertCleanPublicCopy(container);
  });

  it("filters FAQ items live via search input, category filter, and reset recovery", () => {
    const { container } = render(<FaqPage />);
    expect(screen.getByText(/Showing 12 of 12 questions/i)).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/budget, caregivers, labs/i);
    fireEvent.change(searchInput, { target: { value: "allergy" } });
    expect(screen.getByText(/Showing 1 of 12 questions/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Do I have to repeat my allergies and prescriptions at every clinic/i)
    ).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "zzzznotfound" } });
    expect(screen.getByText(/No matching questions found/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Reset filters/i }));
    expect(screen.getByText(/Showing 12 of 12 questions/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Visit Budgets & Transparent Billing/i })
    );
    expect(screen.getByText(/Showing 3 of 12 questions/i)).toBeInTheDocument();
    assertCleanPublicCopy(container);
  });

  it("reveals ScrollReveal sections cleanly when entering view or under reduced motion", () => {
    const originalObserver = window.IntersectionObserver;
    const callbacks: IntersectionObserverCallback[] = [];
    const unobserveMock = vi.fn();

    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        callbacks.push(cb);
      }
      observe() {}
      unobserve = unobserveMock;
      disconnect() {}
    }

    try {
      window.IntersectionObserver =
        MockIntersectionObserver as unknown as typeof IntersectionObserver;

      const { container } = render(
        <ScrollReveal>
          <p>Scroll section content</p>
        </ScrollReveal>
      );

      const wrapper = container.firstElementChild as HTMLElement;
      expect(wrapper).toHaveAttribute("data-reveal", "visible");

      const originalRect = HTMLElement.prototype.getBoundingClientRect;
      HTMLElement.prototype.getBoundingClientRect = () =>
        ({ top: 1800, bottom: 2000, left: 0, right: 300, width: 300, height: 200 } as DOMRect);

      try {
        const belowFold = render(
          <ScrollReveal>
            <p>Below fold section</p>
          </ScrollReveal>
        );
        const belowWrapper = belowFold.container.firstElementChild as HTMLElement;
        expect(belowWrapper).toHaveAttribute("data-reveal", "pending");

        const latestCallback = callbacks[callbacks.length - 1];
        latestCallback?.(
          [{ isIntersecting: true, target: belowWrapper } as unknown as IntersectionObserverEntry],
          {} as IntersectionObserver
        );
        expect(belowWrapper).toHaveAttribute("data-reveal", "visible");
        expect(unobserveMock).toHaveBeenCalledWith(belowWrapper);
      } finally {
        HTMLElement.prototype.getBoundingClientRect = originalRect;
      }
    } finally {
      window.IntersectionObserver = originalObserver;
    }
  });
});
