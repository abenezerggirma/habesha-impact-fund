export interface ShowcaseArea {
  id: string;
  slug: string;
  title: string;
  tag: string;
  blurb: string;
  summary: string;
  cover: string;
  alt: string;
}

export interface AccountabilityStep {
  number: string;
  title: string;
  body: string;
  aside: string;
}

export interface OrganizationProfile {
  name: string;
  legalName: string;
  origin: string;
  legalStatus: string;
  taxId?: string;
  tagline: string;
  mission: string;
  boardGovernance: string;
  hundredPercentPromise: string;
  taxDeductibilityNotice: string;
  ethiopiaPartnershipModel: string;
  annualReportingCommitment: string;
  accountabilitySteps: AccountabilityStep[];
  contact: {
    donationEmail: string;
    generalEmail: string;
    location: string;
  };
}

export type DonationProviderType =
  | "none"
  | "stripe_payment_link"
  | "paypal_hosted"
  | "external_hosted";

export type DonationFrequency = "one-time" | "monthly";

export interface SiteSettings {
  siteUrl: string;
  donationProvider: DonationProviderType;
  generalDonationUrl: string;
  monthlyDonationUrl: string;
  supportsRecurringDonations: boolean;
  donationEmail: string;
  contactEmail: string;
  contactDeliveryConfigured: boolean;
  organizationEin: string;
  featureFlags: {
    enableOnlineDonations: boolean;
  };
}
