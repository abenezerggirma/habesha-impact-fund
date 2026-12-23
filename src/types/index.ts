import type { z } from "zod";
import type {
  BeforeAfterSchema,
  ContactInquiryTypeSchema,
  DeliveryStepSchema,
  ImpactTierSchema,
  PhotoAssetSchema,
  ProjectSchema,
  VideoAssetSchema,
} from "@/lib/validation/schemas";

export type PhotoAsset = z.infer<typeof PhotoAssetSchema>;
export type VideoAsset = z.infer<typeof VideoAssetSchema>;
export type ImpactTier = z.infer<typeof ImpactTierSchema>;
export type DeliveryStep = z.infer<typeof DeliveryStepSchema>;
export type BeforeAfter = z.infer<typeof BeforeAfterSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type ContactInquiryType = z.infer<typeof ContactInquiryTypeSchema>;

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
