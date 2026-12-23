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
  const supportsRecurringEnv = process.env.NEXT_PUBLIC_DONATION_SUPPORTS_RECURRING === "true";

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
    contactEmail: process.env.CONTACT_RECIPIENT_EMAIL || "donation@habeshaimpact.org",
    contactDeliveryConfigured,
    organizationEin: (process.env.NEXT_PUBLIC_ORGANIZATION_EIN || "").trim(),
    featureFlags: {
      enableOnlineDonations,
    },
  };
}

export const siteConfig = {
  name: "Habesha Impact Fund",
  tagline: "100% of every gift reaches people in need in Ethiopia",
  description:
    "Habesha Impact Fund is a U.S. 501(c)(3) tax-exempt nonprofit dedicated to feeding the homeless and poor, restoring safe shelter for vulnerable elders, and sponsoring children, elders, and widowed mothers in Ethiopia so families never fall into homelessness.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://habeshaimpact.org",
  navigation: [
    { name: "Programs", href: "/projects" },
    { name: "100% Model", href: "/transparency" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
};
