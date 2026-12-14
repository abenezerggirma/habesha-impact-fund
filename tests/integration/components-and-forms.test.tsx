import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ContactForm } from "@/components/shared/contact-form";
import { DonationWidget } from "@/components/donations/donation-widget";
import { getAllShowcases } from "@/content/showcases";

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
      await screen.findByText(
        /please provide a message of at least 15 characters/i
      )
    ).toBeInTheDocument();
  });
});

describe("Integration Tests: Donation Widget Behavior", () => {
  it("renders credit card giving amounts, focus options, and donation@habeshaimpact.org action", () => {
    const showcases = getAllShowcases();
    render(
      <DonationWidget
        showcases={showcases}
        initialFocusSlug="child-and-orphan-care"
      />
    );

    expect(screen.getByRole("button", { name: "$25" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "$100" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "$500" })).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: /Complete \$100 Gift via donation@habeshaimpact\.org/i,
      })
    ).toBeInTheDocument();
  });
});
