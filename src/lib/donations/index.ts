import { getSiteSettings } from "@/config/site";
import { formatCurrency } from "@/lib/utils";
import type { DonationFrequency, Project } from "@/types";

export const SUGGESTED_AMOUNTS = [25, 50, 100, 250, 500] as const;

export function validateDonationAmount(amount: number): {
  valid: boolean;
  error?: string;
} {
  if (!Number.isFinite(amount) || amount < 5) {
    return { valid: false, error: "Enter an amount of $5 or more." };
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
  /** Omit for Where Most Needed (General Fund). */
  project?: Pick<Project, "slug" | "title" | "donateUrl">;
}

export interface GiftRoute {
  method: "checkout" | "email";
  href: string;
  email: { to: string; subject: string; body: string };
}

/**
 * Resolves where the primary Donate CTA routes:
 * - Uses a dedicated hosted HTTPS checkout URL when configured (project-specific for one-time project gifts,
 *   or general/monthly hosted checkout for Where Most Needed).
 * - Falls back cleanly to a pre-addressed donor pledge email to donation@habeshaimpact.org so no donor designation is ever lost.
 */
export function routeGift({ amount, frequency, project }: Gift): GiftRoute {
  const settings = getSiteSettings();
  const monthly = frequency === "monthly";
  const giftLabel = `${formatCurrency(amount)}${monthly ? " per month" : ""}`;
  const designation = project ? project.title : "Where Most Needed (All Programs)";

  const email = {
    to: settings.donationEmail,
    subject: `${monthly ? "Monthly donation" : "Donation"} of ${formatCurrency(amount)} — ${designation}`,
    body: `Hello Habesha Impact Fund team,\n\nI would like to make a ${monthly ? "monthly" : "one-time"} tax-deductible gift of ${giftLabel} designated to: ${designation}.\n\nPlease share payment instructions and my 501(c)(3) receipt details.\n\nThank you,\n`,
  };

  const generalCheckout = monthly
    ? settings.supportsRecurringDonations && settings.monthlyDonationUrl
    : settings.featureFlags.enableOnlineDonations && settings.generalDonationUrl;

  const projectCheckout = monthly ? undefined : project?.donateUrl;
  const checkoutUrl = project
    ? projectCheckout || (!monthly && generalCheckout ? generalCheckout : undefined)
    : generalCheckout;

  if (checkoutUrl) {
    const url = new URL(checkoutUrl);
    url.searchParams.set("amount", String(amount));
    if (project) {
      url.searchParams.set("program", project.slug);
    }
    return { method: "checkout", href: url.toString(), email };
  }

  return {
    method: "email",
    href: `mailto:${email.to}?subject=${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.body)}`,
    email,
  };
}
