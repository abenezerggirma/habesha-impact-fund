import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ContactForm } from "@/components/shared/contact-form";
import { DonationWidget } from "@/components/donations/donation-widget";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

describe("Integration Tests: Contact Form Validation", () => {
  it("displays client-side validation errors when submitting empty required fields", async () => {
    render(<ContactForm />);

    const submitButton = screen.getByRole("button", { name: /send message/i });
    fireEvent.click(submitButton);

    expect(
      await screen.findByText(/please enter your name/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/please enter a subject/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/please provide a message of at least 15 characters/i)
    ).toBeInTheDocument();
  });
});

describe("Integration Tests: Project Detail Routing & Lookup", () => {
  it("resolves valid project slugs and returns undefined for unknown slugs", () => {
    const sponsorChild = getProjectBySlug("sponsor-a-child");
    expect(sponsorChild).toBeDefined();
    expect(sponsorChild?.title).toBe("Sponsor a Child");

    const streetOutreach = getProjectBySlug("homeless-street-outreach");
    expect(streetOutreach).toBeDefined();
    expect(streetOutreach?.title).toBe(
      "Homeless Street Outreach & Dignity Program"
    );

    const mothers = getProjectBySlug("empowering-vulnerable-mothers");
    expect(mothers).toBeDefined();
    expect(mothers?.title).toBe(
      "Empowering Vulnerable Mothers Through Small Business"
    );

    const unknown = getProjectBySlug("non-existent-project");
    expect(unknown).toBeUndefined();
  });
});

describe("Integration Tests: Donation Widget Behavior", () => {
  it("renders suggested amounts, disables monthly giving when unsupported, and provides contribution coordination action", () => {
    const projects = getAllProjects();
    render(
      <DonationWidget
        projects={projects}
        initialProjectSlug="sponsor-a-child"
      />
    );

    expect(screen.getByRole("button", { name: "$25" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "$100" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "$500" })).toBeInTheDocument();

    const monthlyButton = screen.getByRole("button", {
      name: /monthly giving/i,
    });
    expect(monthlyButton).toBeDisabled();

    expect(
      screen.getByRole("link", { name: /Coordinate \$100 Contribution/i })
    ).toBeInTheDocument();
  });
});
