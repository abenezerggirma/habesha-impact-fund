import { getSiteSettings } from "@/config/site";
import { initialShowcases } from "@/content/showcases";
import { DonationFrequency, DonationProviderType } from "@/types";

export const SUGGESTED_DONATION_AMOUNTS = [25, 50, 100, 250, 500] as const;

export interface DonationRequestOptions {
  amount?: number;
  frequency: DonationFrequency;
  designation: "general" | string;
}

export interface DonationResolution {
  isConfigured: boolean;
  provider: DonationProviderType;
  checkoutUrl: string | null;
  supportsRecurring: boolean;
  designationLabel: string;
  donationEmail: string;
  statusMessage: string;
  taxDisclaimer: string;
}

export function validateDonationAmount(amount: number): {
  valid: boolean;
  error?: string;
} {
  if (!Number.isFinite(amount) || amount <= 0) {
    return {
      valid: false,
      error: "Please enter a valid donation amount greater than $0.",
    };
  }
  if (amount < 5) {
    return {
      valid: false,
      error: "Minimum online contribution is $5.",
    };
  }
  if (amount > 100000) {
    return {
      valid: false,
      error:
        "For gifts above $100,000, please email donation@habeshaimpact.org for direct bank wire instructions.",
    };
  }
  return { valid: true };
}

export function resolveDonationCheckout(
  options: DonationRequestOptions
): DonationResolution {
  const settings = getSiteSettings();
  const showcase =
    options.designation !== "general"
      ? initialShowcases.find(
          (s) => s.slug === options.designation || s.id === options.designation
        )
      : undefined;

  const designationLabel = showcase
    ? showcase.title
    : "Where Most Needed (100% Direct Impact)";

  const taxDisclaimer = `Habesha Impact Fund is an approved U.S. 501(c)(3) tax-exempt nonprofit organization${
    settings.organizationEin ? ` (EIN: ${settings.organizationEin})` : ""
  }. 100% of every donation goes directly to people in need with 0% fees deducted, and official tax-deductible receipts are issued for all contributions.`;

  if (!settings.featureFlags.enableOnlineDonations) {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: false,
      designationLabel,
      donationEmail: settings.donationEmail,
      statusMessage:
        "Credit card checkout is being connected. To complete a tax-deductible gift today or request corporate bank details, contact donation@habeshaimpact.org.",
      taxDisclaimer,
    };
  }

  if (options.frequency === "monthly" && !settings.supportsRecurringDonations) {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: false,
      designationLabel,
      donationEmail: settings.donationEmail,
      statusMessage:
        "Please select a one-time credit card gift or contact donation@habeshaimpact.org to arrange recurring sponsorship.",
      taxDisclaimer,
    };
  }

  const baseUrl =
    options.frequency === "monthly"
      ? settings.monthlyDonationUrl
      : settings.generalDonationUrl;

  if (!baseUrl || !baseUrl.startsWith("https://")) {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: settings.supportsRecurringDonations,
      designationLabel,
      donationEmail: settings.donationEmail,
      statusMessage:
        "Contact donation@habeshaimpact.org to complete your contribution or request official bank transfer details.",
      taxDisclaimer,
    };
  }

  try {
    const url = new URL(baseUrl);
    if (options.amount && options.amount > 0) {
      url.searchParams.set("amount", String(Math.round(options.amount)));
    }
    if (options.designation && options.designation !== "general") {
      url.searchParams.set("focus", options.designation);
    }
    return {
      isConfigured: true,
      provider: settings.donationProvider,
      checkoutUrl: url.toString(),
      supportsRecurring: settings.supportsRecurringDonations,
      designationLabel,
      donationEmail: settings.donationEmail,
      statusMessage:
        "Secure credit card checkout — 100% of your gift goes to people in need, and an official 501(c)(3) tax receipt will be emailed to you.",
      taxDisclaimer,
    };
  } catch {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: false,
      designationLabel,
      donationEmail: settings.donationEmail,
      statusMessage:
        "Contact donation@habeshaimpact.org to coordinate your contribution.",
      taxDisclaimer,
    };
  }
}
