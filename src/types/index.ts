import type { z } from "zod";
import type {
  ContactInquiryTypeSchema,
  DeliveryStepSchema,
  GiftRequestSchema,
  ImpactTierSchema,
  PhotoAssetSchema,
  ProjectSchema,
  VideoAssetSchema,
} from "@/lib/validation/schemas";

export type PhotoAsset = z.infer<typeof PhotoAssetSchema>;
export type VideoAsset = z.infer<typeof VideoAssetSchema>;
export type ImpactTier = z.infer<typeof ImpactTierSchema>;
export type DeliveryStep = z.infer<typeof DeliveryStepSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type ContactInquiryType = z.infer<typeof ContactInquiryTypeSchema>;
export type GiftRequest = z.infer<typeof GiftRequestSchema>;

export type DonationFrequency = "one-time" | "monthly";

export interface SiteSettings {
  siteUrl: string;
  donationEmail: string;
  contactEmail: string;
  contactDeliveryConfigured: boolean;
  organizationEin: string;
}
