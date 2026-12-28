import { z } from "zod";
import { validateDonationAmount } from "@/lib/donations";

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
  aspect: z.enum(["landscape", "portrait"]).default("landscape"),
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

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens"),
  number: z.enum(["01", "02", "03", "04"]),
  pillar: z.string().min(3),
  title: z.string().min(5),
  shortTitle: z.string().min(3),
  tagline: z.string().min(10),
  summary: z.string().min(20),
  heroPhoto: PhotoAssetSchema,
  gallery: z.array(PhotoAssetSchema),
  video: VideoAssetSchema.optional(),
  needHeading: z.string().min(5),
  needParagraphs: z.array(z.string().min(20)).min(2),
  deliverySteps: z.array(DeliveryStepSchema).min(3),
  impactTiers: z.array(ImpactTierSchema).min(2),
  recommendedFrequency: z.enum(["one-time", "monthly"]),
});

/** A gift as the donate form sends it. An empty program means the General Fund. */
export const GiftRequestSchema = z.object({
  program: z.string(),
  amount: z.number().refine((amount) => validateDonationAmount(amount).valid),
  frequency: z.enum(["one-time", "monthly"]),
  helping: z.enum(["", "a child", "an elder", "a mother"]),
  name: z.string().trim().max(80),
  dedication: z.string().trim().max(80).default(""),
  email: z.boolean(),
  phone: z.boolean(),
});

export const ContactInquiryTypeSchema = z.enum([
  "General question",
  "My gift or tax receipt",
  "Employer matching or bank transfer",
  "A nonprofit in Ethiopia",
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
  inquiryType: ContactInquiryTypeSchema.default("General question"),
  message: z
    .string()
    .trim()
    .min(15, "Please provide a message of at least 15 characters.")
    .max(3000, "Message must be 3,000 characters or fewer."),
  honeypot: z.string().max(0, "Spam detected").optional(),
});

export type ContactFormInput = z.infer<typeof ContactFormSchema>;
