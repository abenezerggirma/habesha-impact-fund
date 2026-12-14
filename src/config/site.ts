import { DonationProviderType, SiteSettings } from "@/types";

function parseProvider(value: string | undefined): DonationProviderType {
  if (
    value === "stripe_payment_link" ||
    value === "paypal_hosted" ||
    value === "external_hosted"
  ) {
    return value;
  }
  return "none";
}

export function getSiteSettings(): SiteSettings {
  const provider = parseProvider(process.env.NEXT_PUBLIC_DONATION_PROVIDER);
  const generalUrl = (process.env.NEXT_PUBLIC_DONATION_GENERAL_URL || "").trim();
  const monthlyUrl = (process.env.NEXT_PUBLIC_DONATION_MONTHLY_URL || "").trim();
  const supportsRecurringEnv =
    process.env.NEXT_PUBLIC_DONATION_SUPPORTS_RECURRING === "true";

  const hasValidGeneralUrl = generalUrl.startsWith("https://");
  const hasValidMonthlyUrl = monthlyUrl.startsWith("https://");
  const enableOnlineDonations = provider !== "none" && hasValidGeneralUrl;
  const supportsRecurringDonations =
    enableOnlineDonations && supportsRecurringEnv && hasValidMonthlyUrl;

  const contactDeliveryProvider = process.env.CONTACT_DELIVERY_PROVIDER || "none";
  const contactDeliveryConfigured =
    (contactDeliveryProvider === "resend" && Boolean(process.env.RESEND_API_KEY)) ||
    (contactDeliveryProvider === "webhook" &&
      Boolean(process.env.CONTACT_WEBHOOK_URL?.startsWith("https://")));

  return {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://habeshaimpact.org",
    donationProvider: provider,
    generalDonationUrl: hasValidGeneralUrl ? generalUrl : "",
    monthlyDonationUrl: hasValidMonthlyUrl ? monthlyUrl : "",
    supportsRecurringDonations,
    donationEmail: "donation@habeshaimpact.org",
    contactEmail:
      process.env.CONTACT_RECIPIENT_EMAIL || "donation@habeshaimpact.org",
    contactDeliveryConfigured,
    organizationEin: (process.env.NEXT_PUBLIC_ORGANIZATION_EIN || "").trim(),
    featureFlags: {
      enableOnlineDonations,
    },
  };
}

export const siteConfig = {
  name: "Habesha Impact Fund",
  shortName: "HIF",
  tagline: "100% of every donation reaches people in need.",
  description:
    "Founded in the USA, Habesha Impact Fund is an approved 501(c)(3) tax-exempt nonprofit partnering with vetted nonprofits in Ethiopia so 100% of every tax-deductible donation reaches people in need with verified reporting.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://habeshaimpact.org",
  navigation: [
    { name: "Home", href: "/" },
    { name: "About & How It Works", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
};
