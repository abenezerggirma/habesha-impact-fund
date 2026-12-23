import { z } from "zod";

export const PhotoAssetSchema = z.object({
  src: z.string().startsWith("/"),
  alt: z.string().min(8),
  caption: z.string().optional(),
  aspect: z.enum(["landscape", "portrait", "wide"]).default("landscape"),
});

export const VideoAssetSchema = z.object({
  fullSrc: z.string().startsWith("/"),
  loopSrc: z.string().startsWith("/").optional(),
  poster: z.string().startsWith("/"),
  duration: z.string().min(3),
  title: z.string().min(5),
  description: z.string().min(10),
  privacyNote: z.string().optional(),
});

export const ImpactTierSchema = z.object({
  amount: z.number().positive(),
  frequency: z.enum(["one-time", "monthly", "either"]).default("either"),
  title: z.string().min(3),
  detail: z.string().min(10),
});

export const DeliveryStepSchema = z.object({
  title: z.string().min(3),
  detail: z.string().min(10),
});

export const BeforeAfterSchema = z.object({
  heading: z.string().min(5),
  summary: z.string().min(15),
  before: PhotoAssetSchema.extend({
    label: z.string().min(3),
  }),
  afterExterior: PhotoAssetSchema.extend({
    label: z.string().min(3),
  }),
  afterInterior: PhotoAssetSchema.extend({
    label: z.string().min(3),
  }),
});

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens"),
  number: z.enum(["01", "02", "03"]),
  pillar: z.string().min(3),
  title: z.string().min(5),
  shortTitle: z.string().min(3),
  tagline: z.string().min(10),
  summary: z.string().min(20),
  beneficiaries: z.array(z.string().min(2)).min(2),
  heroPhoto: PhotoAssetSchema,
  gallery: z.array(PhotoAssetSchema).min(2),
  video: VideoAssetSchema,
  beforeAfter: BeforeAfterSchema.optional(),
  needHeading: z.string().min(5),
  needParagraphs: z.array(z.string().min(20)).min(2),
  whatWeProvide: z.array(z.string().min(6)).min(3),
  deliverySteps: z.array(DeliveryStepSchema).min(3),
  impactTiers: z.array(ImpactTierSchema).min(3),
  recommendedFrequency: z.enum(["one-time", "monthly"]),
  suggestedAmounts: z.array(z.number().positive()).min(4),
  donateUrl: z.string().url().startsWith("https://").optional(),
});

export const ContactInquiryTypeSchema = z.enum([
  "Donation & Credit Card Inquiry",
  "Corporate Giving & Bank Details",
  "Ethiopian Nonprofit Partnership",
  "General Inquiry",
]);

export const ContactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  inquiryType: ContactInquiryTypeSchema.default("General Inquiry"),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Please provide a message of at least 15 characters.")
    .max(3000, "Message must be 3,000 characters or fewer."),
  honeypot: z.string().max(0, "Spam detected").optional(),
});

export type ContactFormInput = z.infer<typeof ContactFormSchema>;
