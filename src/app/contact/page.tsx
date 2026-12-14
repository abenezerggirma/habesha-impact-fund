import type { Metadata } from "next";
import { ContactForm } from "@/components/shared/contact-form";
import { organizationContent } from "@/content/organization";
import { Building2, Mail, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Habesha Impact Fund for donor inquiries, corporate banking details, or nonprofit partnership inquiries.",
  alternates: {
    canonical: "/contact",
  },
};

const validTypes = [
  "Donation & Credit Card Inquiry",
  "Corporate Giving & Bank Details",
  "Ethiopian Nonprofit Partnership",
  "General Inquiry",
] as const;

type InquiryCategory = (typeof validTypes)[number];

interface ContactPageProps {
  searchParams: Promise<{ type?: string; subject?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type, subject } = await searchParams;
  const initialInquiryType: InquiryCategory = validTypes.includes(
    type as InquiryCategory
  )
    ? (type as InquiryCategory)
    : "General Inquiry";

  return (
    <div className="bg-[#f6f4ee]/60">
      <div className="v2-shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="grid gap-6 lg:col-span-5">
            <div className="grid gap-3">
              <span className="hv-eyebrow">Get in Touch</span>
              <h1 className="hv-display text-[clamp(34px,4.2vw,52px)]">
                We&rsquo;re here to <em>answer directly.</em>
              </h1>
              <p className="text-[15.5px] leading-relaxed text-[#2d3531]">
                Reach out for individual donation questions, corporate bank
                transfer details, or vetted Ethiopian nonprofit partnerships.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-2xl border border-[#e6e2d6] bg-white p-6">
                <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#1f4d36]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Donations &amp; Corporate Bank Details</span>
                </div>
                <p className="mt-2 text-[13.5px] text-[#6b736e]">
                  For credit card gifts, company donations, employer matching,
                  and official banking details upon request:
                </p>
                <a
                  href={`mailto:${organizationContent.contact.donationEmail}`}
                  className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-[#0d1410] underline decoration-[#1f4d36]/50 underline-offset-4 hover:text-[#1f4d36]"
                >
                  <Mail className="h-4 w-4 text-[#1f4d36]" aria-hidden="true" />
                  <span>{organizationContent.contact.donationEmail}</span>
                </a>
              </div>

              <div className="rounded-2xl border border-[#e6e2d6] bg-white p-6">
                <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#1f4d36]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>General &amp; Nonprofit Partnerships</span>
                </div>
                <p className="mt-2 text-[13.5px] text-[#6b736e]">
                  For general questions or registered nonprofit organizations in
                  Ethiopia exploring structured partnerships:
                </p>
                <a
                  href={`mailto:${organizationContent.contact.generalEmail}`}
                  className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-[#0d1410] underline decoration-[#1f4d36]/50 underline-offset-4 hover:text-[#1f4d36]"
                >
                  <Mail className="h-4 w-4 text-[#1f4d36]" aria-hidden="true" />
                  <span>{organizationContent.contact.generalEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <ContactForm
              initialInquiryType={initialInquiryType}
              initialSubject={subject || ""}
              contactEmail={organizationContent.contact.donationEmail}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
