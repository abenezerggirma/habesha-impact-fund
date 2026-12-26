import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getProject, MEAL_COST, projects } from "@/content/projects";
import { giftEmail, validateDonationAmount } from "@/lib/donations";
import { formatCurrency } from "@/lib/utils";
import { ProjectSchema } from "@/lib/validation/schemas";

describe("formatCurrency", () => {
  it("formats whole and fractional USD values cleanly", () => {
    expect(formatCurrency(1000)).toBe("$1,000");
    expect(formatCurrency(75)).toBe("$75");
    expect(formatCurrency(12.5)).toBe("$12.50");
  });

  it("handles negative or invalid numbers safely", () => {
    expect(formatCurrency(-50)).toBe("$0");
    expect(formatCurrency(Number.NaN)).toBe("$0");
  });
});

describe("four humanitarian programs", () => {
  it("defines all four core programs in order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "sponsor-vulnerable-families",
      "shelter-elders-and-poor",
      "feed-the-homeless",
      "help-mothers-start-a-business",
    ]);
  });

  it("validates every program against ProjectSchema and ensures unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(4);
    for (const project of projects) {
      expect(ProjectSchema.safeParse(project).success).toBe(true);
    }
  });

  it("offers the agreed amounts, and keeps meal counts true to the meal cost", () => {
    expect(projects.map((p) => p.impactTiers.map((tier) => tier.amount))).toEqual([
      [10, 120],
      [150, 250, 500],
      [25, 50, 100],
      [150, 200, 500],
    ]);
    for (const tier of getProject("feed-the-homeless")!.impactTiers) {
      expect(tier.title).toBe(`Feeds ${tier.amount / MEAL_COST} people`);
    }
  });

  it("points every photo and video asset to a real file in public/", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    for (const project of projects) {
      expect(fs.existsSync(path.join(publicDir, project.heroPhoto.src))).toBe(true);
      const { video } = project;
      for (const src of video ? [video.fullSrc, video.poster, video.loopSrc] : []) {
        if (src) expect(fs.existsSync(path.join(publicDir, src))).toBe(true);
      }
      for (const photo of project.gallery) {
        expect(fs.existsSync(path.join(publicDir, photo.src))).toBe(true);
      }
    }
  });
});

describe("validateDonationAmount", () => {
  it.each([
    [0, false],
    [9.99, false],
    [10, true],
    [100, true],
    [100000, true],
    [100001, false],
    [Number.NaN, false],
  ])("%d USD valid -> %s", (amount, valid) => {
    expect(validateDonationAmount(amount).valid).toBe(valid);
  });
});

describe("giftEmail", () => {
  it("writes the email for a gift we take by email", () => {
    const sponsorship = getProject("sponsor-vulnerable-families")!;
    const email = giftEmail({ amount: 75, frequency: "monthly", project: sponsorship });
    expect(email.href).toMatch(/^mailto:donation@habeshaimpact\.org\?/);
    expect(email.subject).toContain("Monthly donation of $75");
    expect(email.subject).toContain(sponsorship.title);
  });

  it("carries the name on the gift, and who the donor wants to help", () => {
    const meals = getProject("feed-the-homeless")!;
    const gift = { amount: 25, frequency: "one-time", project: meals } as const;
    const named = giftEmail({ ...gift, name: " Tesfaye & family " });
    expect(named.body).toContain("Name on this gift: Tesfaye & family.");
    expect(named.href).toContain(encodeURIComponent("Tesfaye & family."));
    expect(giftEmail({ ...gift, name: "  " }).body).not.toContain("Name on");
    expect(giftEmail({ ...gift, helping: "an elder" }).body).toContain(
      "I would like to help an elder."
    );
  });
});
