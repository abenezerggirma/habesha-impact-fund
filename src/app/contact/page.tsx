import type { Metadata } from "next";
import { Building2, Globe2, Mail } from "lucide-react";
import { TibebDivider } from "@/components/layout/brand-mark";
import { ContactForm } from "@/components/shared/contact-form";
import { organization } from "@/content/organization";
import { ContactInquiryTypeSchema } from "@/lib/validation/schemas";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Habesha Impact Fund regarding tax-deductible donations, corporate matching & Benevity verification, or Ethiopian nonprofit partnerships.",
  alternates: { canonical: "/contact" },
};

interface ContactPageProps {
  searchParams: Promise<{
    type?: string;
    subject?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type, subject } = await searchParams;
  const parsedType = ContactInquiryTypeSchema.safeParse(type);

  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="container-wide">
          <p className="eyebrow">Direct Correspondence</p>
          <h1 className="mt-3 max-w-2xl">We’re here to help.</h1>
          <p className="lead mt-4 max-w-2xl">
            Reach out for official U.S. 501(c)(3) tax receipts, corporate matching and wire
            documentation, or registered Ethiopian nonprofit partnership inquiries.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-12">
          <div className="min-w-0 grid gap-5 lg:col-span-5">
            <div className="surface-card p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-gold-deep uppercase">
                <Building2 className="h-4 w-4 text-gold" aria-hidden="true" />
                Donations & Corporate Matching
              </div>
              <p className="mt-2 text-sm text-muted">
                Individual gifts, 501(c)(3) receipts, Benevity workplace matching, and wire
                transfers:
              </p>
              <a
                href={`mailto:${organization.donationEmail}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                {organization.donationEmail}
              </a>
            </div>

            <div className="surface-card p-6">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-gold-deep uppercase">
                <Globe2 className="h-4 w-4 text-gold" aria-hidden="true" />
                General & NGO Partnerships
              </div>
              <p className="mt-2 text-sm text-muted">
                General questions, media inquiries, and registered Ethiopian humanitarian partners:
              </p>
              <a
                href={`mailto:${organization.generalEmail}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                {organization.generalEmail}
              </a>
            </div>
          </div>

          <div className="surface-card min-w-0 p-6 sm:p-9 lg:col-span-7">
            <h2 className="!text-2xl">Send a Message</h2>
            <p className="mt-1.5 mb-6 text-xs text-muted">
              Every inquiry goes directly to our team—we never share your contact details.
            </p>
            <ContactForm
              initialInquiryType={parsedType.success ? parsedType.data : undefined}
              initialSubject={subject}
            />
          </div>
        </div>

        <div className="container-wide mt-16">
          <TibebDivider />
        </div>
      </section>
    </>
  );
}
