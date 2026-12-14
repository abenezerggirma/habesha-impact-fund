import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { formatCurrency } from "@/lib/utils";
import {
  resolveDonationCheckout,
  validateDonationAmount,
} from "@/lib/donations";
import { getAllShowcases, validateShowcases } from "@/content/showcases";
import { organizationContent } from "@/content/organization";

describe("Unit Tests: Currency Formatting & Organization Content", () => {
  it("formats donation amounts accurately in USD", () => {
    expect(formatCurrency(25)).toBe("$25");
    expect(formatCurrency(1000)).toBe("$1,000");
    expect(formatCurrency(25000)).toBe("$25,000");
    expect(formatCurrency(0)).toBe("$0");
    expect(formatCurrency(-50)).toBe("$0");
    expect(formatCurrency(Number.NaN)).toBe("$0");
  });

  it("validates all initial focus showcases against Zod schemas", () => {
    const validation = validateShowcases();
    expect(validation.valid).toBe(true);
    expect(validation.errors).toEqual([]);

    const showcases = getAllShowcases();
    expect(showcases.length).toBe(4);
  });

  it("reflects U.S. 501(c)(3) status, 100% direct impact, and donation@habeshaimpact.org", () => {
    expect(organizationContent.origin).toBe("Founded in the USA");
    expect(organizationContent.legalStatus).toContain("501(c)(3)");
    expect(organizationContent.hundredPercentPromise).toContain("100%");
    expect(organizationContent.contact.donationEmail).toBe(
      "donation@habeshaimpact.org"
    );
  });
});

describe("Unit Tests: Donation Checkout & Validation", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("validates donation amounts within acceptable boundaries", () => {
    expect(validateDonationAmount(0).valid).toBe(false);
    expect(validateDonationAmount(3).valid).toBe(false);
    expect(validateDonationAmount(50).valid).toBe(true);
    expect(validateDonationAmount(250000).valid).toBe(false);
  });

  it("provides donation@habeshaimpact.org coordination when credit card link is not yet set", () => {
    process.env.NEXT_PUBLIC_DONATION_PROVIDER = "none";
    process.env.NEXT_PUBLIC_DONATION_GENERAL_URL = "";

    const resolution = resolveDonationCheckout({
      amount: 100,
      frequency: "one-time",
      designation: "general",
    });

    expect(resolution.isConfigured).toBe(false);
    expect(resolution.checkoutUrl).toBeNull();
    expect(resolution.donationEmail).toBe("donation@habeshaimpact.org");
    expect(resolution.taxDisclaimer).toContain("501(c)(3)");
  });

  it("builds a secure credit card checkout URL when Stripe Payment Link is configured", () => {
    process.env.NEXT_PUBLIC_DONATION_PROVIDER = "stripe_payment_link";
    process.env.NEXT_PUBLIC_DONATION_GENERAL_URL =
      "https://donate.stripe.com/test_habesha_card";

    const resolution = resolveDonationCheckout({
      amount: 250,
      frequency: "one-time",
      designation: "child-and-orphan-care",
    });

    expect(resolution.isConfigured).toBe(true);
    expect(resolution.checkoutUrl).toBe(
      "https://donate.stripe.com/test_habesha_card?amount=250&focus=child-and-orphan-care"
    );
  });
});
