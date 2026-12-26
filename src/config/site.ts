import type { SiteSettings } from "@/types";

export function getSiteSettings(): SiteSettings {
  const contactDeliveryProvider = process.env.CONTACT_DELIVERY_PROVIDER || "none";
  const contactDeliveryConfigured =
    (contactDeliveryProvider === "resend" && Boolean(process.env.RESEND_API_KEY)) ||
    (contactDeliveryProvider === "webhook" &&
      Boolean(process.env.CONTACT_WEBHOOK_URL?.startsWith("https://")));

  return {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://habeshaimpact.org",
    donationEmail: "donation@habeshaimpact.org",
    contactEmail: process.env.CONTACT_RECIPIENT_EMAIL || "donation@habeshaimpact.org",
    contactDeliveryConfigured,
    organizationEin: (process.env.NEXT_PUBLIC_ORGANIZATION_EIN || "").trim(),
  };
}

export const siteConfig = {
  name: "Habesha Impact",
  tagline: "Touch a life. Make an impact.",
  description:
    "$10 a month helps a child, an elder or someone in need in Ethiopia. $25 feeds 20 people. Habesha Impact is a U.S. 501(c)(3) nonprofit, and every dollar you give goes to food, shelter and care.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://habeshaimpact.org",
  navigation: [
    { name: "Programs", href: "/projects" },
    { name: "Where money goes", href: "/transparency" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
};
