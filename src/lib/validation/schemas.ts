import { z } from "zod";

export const ShowcaseAreaSchema = z.object({
  id: z.string().min(1),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  title: z.string().min(3),
  tag: z.string().min(3),
  blurb: z.string().min(10),
  summary: z.string().min(15),
  cover: z.string().min(1),
  alt: z.string().min(5),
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

export const NewsletterFormSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email is too long."),
  honeypot: z.string().max(0, "Spam detected").optional(),
});

export type NewsletterFormInput = z.infer<typeof NewsletterFormSchema>;
