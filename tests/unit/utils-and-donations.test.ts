import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProject, projects } from "@/content/projects";
import { routeGift, validateDonationAmount } from "@/lib/donations";
import { formatCurrency } from "@/lib/utils";
import { ProjectSchema } from "@/lib/validation/schemas";

describe("formatCurrency", () => {
  it("formats whole and fractional USD values cleanly", () => {
    expect(formatCurrency(1000)).toBe("$1,000");
    expect(formatCurrency(75)).toBe("$75");
  });

  it("handles negative or invalid numbers safely", () => {
    expect(formatCurrency(-50)).toBe("$0");
    expect(formatCurrency(Number.NaN)).toBe("$0");
  });
});

describe("three humanitarian programs", () => {
  it("defines all three core programs in order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "feed-the-homeless",
      "shelter-elders-and-poor",
      "sponsor-vulnerable-families",
    ]);
    expect(projects).toHaveLength(3);
  });

  it("validates every program against ProjectSchema and ensures unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(3);
    for (const project of projects) {
      expect(ProjectSchema.safeParse(project).success).toBe(true);
    }
  });

  it("points every photo and video asset to a real file in public/", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    for (const project of projects) {
      expect(fs.existsSync(path.join(publicDir, project.heroPhoto.src))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, project.video.fullSrc))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, project.video.poster))).toBe(true);
      if (project.video.loopSrc) {
        expect(fs.existsSync(path.join(publicDir, project.video.loopSrc))).toBe(true);
      }
      for (const photo of project.gallery) {
        expect(fs.existsSync(path.join(publicDir, photo.src))).toBe(true);
      }
    }
  });

  it("includes documented before-and-after transformation on the elder shelter program", () => {
    const shelter = getProject("shelter-elders-and-poor");
    expect(shelter?.beforeAfter).toBeDefined();
    expect(shelter?.beforeAfter?.before.src).toContain("shelter-before-repair.jpg");
    expect(shelter?.beforeAfter?.afterExterior.src).toContain("shelter-renovated-doorway.jpg");
  });
});

describe("validateDonationAmount", () => {
  it.each([
    [0, false],
    [4.99, false],
    [5, true],
    [100, true],
    [100000, true],
    [100001, false],
    [Number.NaN, false],
  ])("%d USD valid -> %s", (amount, valid) => {
    expect(validateDonationAmount(amount).valid).toBe(valid);
  });
});

describe("routeGift", () => {
  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_DONATION_PROVIDER", "none");
    vi.stubEnv("NEXT_PUBLIC_DONATION_GENERAL_URL", "");
    vi.stubEnv("NEXT_PUBLIC_DONATION_MONTHLY_URL", "");
    vi.stubEnv("NEXT_PUBLIC_DONATION_SUPPORTS_RECURRING", "false");
  });

  afterEach(() => vi.unstubAllEnvs());

  it("coordinates via pre-addressed donor email when no hosted checkout is configured", () => {
    const sponsorship = getProject("sponsor-vulnerable-families")!;
    const route = routeGift({ amount: 75, frequency: "monthly", project: sponsorship });
    expect(route.method).toBe("email");
    expect(route.href).toMatch(/^mailto:donation@habeshaimpact\.org\?/);
    expect(route.email.subject).toContain("Monthly donation of $75");
    expect(route.email.subject).toContain(sponsorship.title);
  });

  it("routes one-time gifts to general checkout URL with amount and program slug when configured", () => {
    vi.stubEnv("NEXT_PUBLIC_DONATION_PROVIDER", "stripe_payment_link");
    vi.stubEnv("NEXT_PUBLIC_DONATION_GENERAL_URL", "https://pay.example.org/give");

    const shelter = getProject("shelter-elders-and-poor")!;
    const route = routeGift({ amount: 250, frequency: "one-time", project: shelter });
    expect(route.method).toBe("checkout");
    expect(route.href).toBe("https://pay.example.org/give?amount=250&program=shelter-elders-and-poor");
  });

  it("prefers a program's dedicated checkout URL when provided", () => {
    const feeding = getProject("feed-the-homeless")!;
    const route = routeGift({
      amount: 50,
      frequency: "one-time",
      project: { ...feeding, donateUrl: "https://pay.example.org/meals" },
    });
    expect(route.method).toBe("checkout");
    expect(route.href).toBe("https://pay.example.org/meals?amount=50&program=feed-the-homeless");
  });

  it("routes monthly Where Most Needed gifts to recurring checkout only when recurring is enabled", () => {
    vi.stubEnv("NEXT_PUBLIC_DONATION_PROVIDER", "external_hosted");
    vi.stubEnv("NEXT_PUBLIC_DONATION_GENERAL_URL", "https://pay.example.org/once");
    expect(routeGift({ amount: 100, frequency: "monthly" }).method).toBe("email");

    vi.stubEnv("NEXT_PUBLIC_DONATION_SUPPORTS_RECURRING", "true");
    vi.stubEnv("NEXT_PUBLIC_DONATION_MONTHLY_URL", "https://pay.example.org/monthly");
    expect(routeGift({ amount: 100, frequency: "monthly" })).toMatchObject({
      method: "checkout",
      href: "https://pay.example.org/monthly?amount=100",
    });
  });
});
