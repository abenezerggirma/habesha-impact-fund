import type { Metadata } from "next";
import { Building2, Globe2, Mail } from "lucide-react";
import { DotDivider } from "@/components/layout/brand-mark";
import { ContactForm } from "@/components/shared/contact-form";
import { organization } from "@/content/organization";
import { ContactInquiryTypeSchema } from "@/lib/validation/schemas";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Habesha Impact about giving, tax receipts, employer matching or working together.",
  alternates: { canonical: "/contact" },
};

interface ContactPageProps {
  searchParams: Promise<{
    type?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type } = await searchParams;
  const parsedType = ContactInquiryTypeSchema.safeParse(type);

  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="container-wide">
          <h1 className="max-w-2xl">Write to us.</h1>
          <p className="lead mt-4 max-w-xl">
            Ask about giving, tax receipts, employer matching, or working with us in Ethiopia.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-12">
          <div className="min-w-0 grid gap-5 lg:col-span-5">
            <div className="surface-card p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gold-deep">
                <Building2 className="h-4 w-4 text-gold" aria-hidden="true" />
                Giving and employer matching
              </div>
              <p className="mt-2 text-sm text-muted">
                Gifts, tax receipts, matching and bank transfers.
              </p>
              <a
                href={`mailto:${organization.donationEmail}`}
                className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-gold-deep min-h-11"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                {organization.donationEmail}
              </a>
            </div>

            <div className="surface-card p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gold-deep">
                <Globe2 className="h-4 w-4 text-gold" aria-hidden="true" />
                Everything else
              </div>
              <p className="mt-2 text-sm text-muted">
                Questions, press, and nonprofits in Ethiopia.
              </p>
              <a
                href={`mailto:${organization.generalEmail}`}
                className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-gold-deep min-h-11"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                {organization.generalEmail}
              </a>
            </div>
          </div>

          <div className="surface-card min-w-0 p-6 sm:p-9 lg:col-span-7">
            <h2 className="!text-2xl">Send a message</h2>
            <p className="mt-1.5 mb-6 text-sm text-muted">We only use your details to reply.</p>
            <ContactForm initialInquiryType={parsedType.success ? parsedType.data : undefined} />
          </div>
        </div>

        <div className="container-wide mt-16">
          <DotDivider />
        </div>
      </section>
    </>
  );
}
