import { organization } from "@/content/organization";
import { formatCurrency } from "@/lib/utils";
import type { DonationFrequency, GiftRequest, Project } from "@/types";

/** For the General Fund. Each project has its own amounts. */
export const SUGGESTED_AMOUNTS = [25, 100, 500, 1000] as const;

export function validateDonationAmount(amount: number): {
  valid: boolean;
  error?: string;
} {
  if (!Number.isFinite(amount) || amount < 10) {
    return { valid: false, error: "Enter an amount of $10 or more." };
  }
  if (amount > 100000) {
    return {
      valid: false,
      error:
        "For gifts over $100,000, email donation@habeshaimpact.org and we’ll arrange a direct wire transfer.",
    };
  }
  return { valid: true };
}

export interface Gift {
  amount: number;
  frequency: DonationFrequency;
  /** Omit for the General Fund. */
  project?: Pick<Project, "title">;
  /** The donor, their family, or "Anonymous". */
  name?: string;
  /** Who a Sponsor donor would like to help, such as "an elder". Omit for whoever needs it most. */
  helping?: string;
  /** Whom the donor gives in honor or in memory of. */
  dedication?: string;
}

/** The online form with this gift filled in. Names stay out of the address. */
export function giftPath(gift: GiftRequest, problem = false): string {
  const params = new URLSearchParams({
    project: gift.program,
    amount: String(gift.amount),
    frequency: gift.frequency,
    ...(problem && { problem: "1" }),
  });
  return `/donate/give?${params}#give`;
}

/** The email a donor sends us when the site can't take payments itself. */
export function giftEmail({ amount, frequency, project, name, helping, dedication }: Gift) {
  const monthly = frequency === "monthly";
  const giftLabel = `${formatCurrency(amount)}${monthly ? " per month" : ""}`;
  const designation = project ? project.title : "General Fund";

  const to = organization.donationEmail;
  const subject = `${monthly ? "Monthly donation" : "Donation"} of ${formatCurrency(amount)} — ${designation}`;
  const body = `Hello Habesha Impact team,\n\nI would like to make a ${monthly ? "monthly" : "one-time"} tax-deductible gift of ${giftLabel} for: ${designation}.${helping ? `\n\nI would like to help ${helping}.` : ""}${name?.trim() ? `\n\nName on this gift: ${name.trim()}.` : ""}${dedication?.trim() ? `\n\nIn honor or in memory of: ${dedication.trim()}.` : ""}\n\nPlease tell me how to pay and how I will get my tax receipt.\n\nThank you,\n`;

  return {
    to,
    subject,
    body,
    href: `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
