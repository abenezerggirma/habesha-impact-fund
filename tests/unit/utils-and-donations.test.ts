import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  formatCurrency,
  calculateFundraisingProgress,
  filterProjects,
} from "@/lib/utils";
import {
  resolveDonationCheckout,
  validateDonationAmount,
} from "@/lib/donations";
import { validateAllContent, getAllProjects } from "@/lib/projects";
import { projectsContent } from "@/content/projects";

describe("Unit Tests: Currency Formatting & Fundraising Progress", () => {
  it("formats donation amounts accurately in USD", () => {
    expect(formatCurrency(25)).toBe("$25");
    expect(formatCurrency(1000)).toBe("$1,000");
    expect(formatCurrency(25000)).toBe("$25,000");
    expect(formatCurrency(0)).toBe("$0");
    expect(formatCurrency(-50)).toBe("$0");
    expect(formatCurrency(Number.NaN)).toBe("$0");
  });

  it("calculates fundraising progress accurately for verified and unverified amounts", () => {
    const unverified = calculateFundraisingProgress(25000, null);
    expect(unverified.hasVerifiedAmount).toBe(false);
    expect(unverified.verifiedRaised).toBe(0);
    expect(unverified.percentage).toBe(0);
    expect(unverified.displayPercentage).toBe(0);
    expect(unverified.remainingAmount).toBe(25000);

    const partial = calculateFundraisingProgress(20000, 5000);
    expect(partial.hasVerifiedAmount).toBe(true);
    expect(partial.verifiedRaised).toBe(5000);
    expect(partial.percentage).toBe(25);
    expect(partial.displayPercentage).toBe(25);
    expect(partial.remainingAmount).toBe(15000);

    const exceeded = calculateFundraisingProgress(10000, 12500);
    expect(exceeded.percentage).toBe(125);
    expect(exceeded.displayPercentage).toBe(100);
    expect(exceeded.remainingAmount).toBe(0);
  });
});

describe("Unit Tests: Project Filtering & Content Validation", () => {
  it("validates all structured project and impact content against Zod schemas", () => {
    const result = validateAllContent();
    expect(result.valid).toBe(true);
    expect(result.projectErrors).toEqual([]);
    expect(result.metricErrors).toEqual([]);
  });

  it("includes all three core project configurations with accurate targets", () => {
    const all = getAllProjects();
    expect(all.length).toBe(3);

    const sponsorChild = all.find((p) => p.slug === "sponsor-a-child");
    expect(sponsorChild).toBeDefined();
    expect(sponsorChild?.category).toBe("Children and Youth");
    expect(sponsorChild?.goal).toBe(25000);
    expect(sponsorChild?.publicationStatus).toBe("published");
    expect(sponsorChild?.status).toBe("Fundraising");

    const streetOutreach = all.find(
      (p) => p.slug === "homeless-street-outreach"
    );
    expect(streetOutreach).toBeDefined();
    expect(streetOutreach?.category).toBe("Humanitarian Assistance");
    expect(streetOutreach?.goal).toBe(20000);

    const mothersBusiness = all.find(
      (p) => p.slug === "empowering-vulnerable-mothers"
    );
    expect(mothersBusiness).toBeDefined();
    expect(mothersBusiness?.category).toBe("Community Development");
    expect(mothersBusiness?.goal).toBe(25000);
  });

  it("filters projects by category, status, and search query", () => {
    const youthOnly = filterProjects(projectsContent, {
      category: "Children and Youth",
    });
    expect(youthOnly.length).toBe(1);
    expect(youthOnly[0].slug).toBe("sponsor-a-child");

    const humanitarianOnly = filterProjects(projectsContent, {
      category: "Humanitarian Assistance",
    });
    expect(humanitarianOnly.length).toBe(1);
    expect(humanitarianOnly[0].slug).toBe("homeless-street-outreach");

    const completedOnly = filterProjects(projectsContent, {
      status: "Completed",
    });
    expect(completedOnly.length).toBe(0);

    const searchMatch = filterProjects(projectsContent, {
      searchQuery: "mothers",
    });
    expect(searchMatch.length).toBe(1);
    expect(searchMatch[0].slug).toBe("empowering-vulnerable-mothers");
  });
});

describe("Unit Tests: Donation Link Configuration & Validation", () => {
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

  it("returns unconfigured status safely when no payment provider is configured", () => {
    process.env.NEXT_PUBLIC_DONATION_PROVIDER = "none";
    process.env.NEXT_PUBLIC_DONATION_GENERAL_URL = "";

    const resolution = resolveDonationCheckout({
      amount: 100,
      frequency: "one-time",
      designation: "general",
    });

    expect(resolution.isConfigured).toBe(false);
    expect(resolution.checkoutUrl).toBeNull();
    expect(resolution.supportsRecurring).toBe(false);
    expect(resolution.statusMessage).toContain("donor stewardship team");
  });

  it("builds a secure hosted checkout URL when provider and HTTPS link are configured for general fund", () => {
    process.env.NEXT_PUBLIC_DONATION_PROVIDER = "stripe_payment_link";
    process.env.NEXT_PUBLIC_DONATION_GENERAL_URL =
      "https://donate.stripe.com/test_habesha_general";
    process.env.NEXT_PUBLIC_DONATION_SUPPORTS_RECURRING = "false";

    const resolution = resolveDonationCheckout({
      amount: 250,
      frequency: "one-time",
      designation: "general",
    });

    expect(resolution.isConfigured).toBe(true);
    expect(resolution.checkoutUrl).toBe(
      "https://donate.stripe.com/test_habesha_general?amount=250"
    );
    expect(resolution.supportsRecurring).toBe(false);
  });

  it("routes project-specific donations through the general checkout URL with campaign parameter when active", () => {
    process.env.NEXT_PUBLIC_DONATION_PROVIDER = "stripe_payment_link";
    process.env.NEXT_PUBLIC_DONATION_GENERAL_URL =
      "https://donate.stripe.com/test_habesha_general";

    const projResolution = resolveDonationCheckout({
      amount: 100,
      frequency: "one-time",
      designation: "sponsor-a-child",
    });

    expect(projResolution.isConfigured).toBe(true);
    expect(projResolution.checkoutUrl).toBe(
      "https://donate.stripe.com/test_habesha_general?amount=100&campaign=sponsor-a-child"
    );
  });
});
