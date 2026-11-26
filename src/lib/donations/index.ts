import { getSiteSettings } from "@/config/site";
import { projectsContent } from "@/content/projects";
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
  isDraftCampaign: boolean;
  statusMessage: string;
  taxDisclaimer: string;
}

export function validateDonationAmount(amount: number): {
  valid: boolean;
  error?: string;
} {
  if (!Number.isFinite(amount) || amount <= 0) {
    return { valid: false, error: "Please enter a valid donation amount greater than $0." };
  }
  if (amount < 5) {
    return { valid: false, error: "Minimum suggested online contribution is $5." };
  }
  if (amount > 100000) {
    return {
      valid: false,
      error:
        "For leadership gifts above $100,000, please contact our team directly for wire or check instructions.",
    };
  }
  return { valid: true };
}

export function resolveDonationCheckout(
  options: DonationRequestOptions
): DonationResolution {
  const settings = getSiteSettings();
  const project =
    options.designation !== "general"
      ? projectsContent.find(
          (p) => p.slug === options.designation || p.id === options.designation
        )
      : undefined;

  const designationLabel = project
    ? project.title
    : "General Fund — Where Most Needed";

  const isDraftCampaign = Boolean(
    project && (project.publicationStatus === "draft" || project.status === "Planned")
  );

  const taxDisclaimer = settings.irs501c3Verified
    ? `Habesha Impact Fund is a California nonprofit public benefit corporation with verified IRS 501(c)(3) status${
        settings.organizationEin ? ` (EIN: ${settings.organizationEin})` : ""
      }. Contributions are tax-deductible to the extent permitted by law.`
    : "Habesha Impact Fund is a California nonprofit public benefit corporation dedicated to educational infrastructure, youth support, and community development initiatives.";

  if (!settings.featureFlags.enableOnlineDonations) {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: false,
      designationLabel,
      isDraftCampaign,
      statusMessage:
        "Direct contributions, institutional grants, and workplace giving disbursements are coordinated directly through our donor stewardship team.",
      taxDisclaimer,
    };
  }

  if (isDraftCampaign && !project?.donationLink?.startsWith("https://")) {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: settings.supportsRecurringDonations,
      designationLabel,
      isDraftCampaign: true,
      statusMessage: `"${designationLabel}" is currently in the planning phase. You may contribute to the General Fund or contact our team to coordinate support for this initiative.`,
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
      isDraftCampaign,
      statusMessage:
        "Please select a one-time contribution or contact our donor relations team to arrange a recurring pledge.",
      taxDisclaimer,
    };
  }

  const baseUrl =
    options.frequency === "monthly"
      ? settings.monthlyDonationUrl
      : project?.donationLink?.startsWith("https://")
        ? project.donationLink
        : settings.generalDonationUrl;

  if (!baseUrl || !baseUrl.startsWith("https://")) {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: settings.supportsRecurringDonations,
      designationLabel,
      isDraftCampaign,
      statusMessage:
        "Direct contributions and grant disbursements are coordinated through our donor stewardship team.",
      taxDisclaimer,
    };
  }

  try {
    const url = new URL(baseUrl);
    if (options.amount && options.amount > 0) {
      url.searchParams.set("amount", String(Math.round(options.amount)));
    }
    if (options.designation && options.designation !== "general") {
      url.searchParams.set("campaign", options.designation);
    }
    return {
      isConfigured: true,
      provider: settings.donationProvider,
      checkoutUrl: url.toString(),
      supportsRecurring: settings.supportsRecurringDonations,
      designationLabel,
      isDraftCampaign,
      statusMessage:
        "You will be securely redirected to our payment processor to complete your contribution.",
      taxDisclaimer,
    };
  } catch {
    return {
      isConfigured: false,
      provider: settings.donationProvider,
      checkoutUrl: null,
      supportsRecurring: false,
      designationLabel,
      isDraftCampaign,
      statusMessage: "Please contact our donor stewardship team to coordinate your gift.",
      taxDisclaimer,
    };
  }
}
