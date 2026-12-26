import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { GiftForm } from "@/components/donations/gift-form";
import { DotDivider } from "@/components/layout/brand-mark";
import { CopyEmailActions } from "@/components/shared/copy-email-actions";
import { organization } from "@/content/organization";
import { projects } from "@/content/projects";
import { validateDonationAmount } from "@/lib/donations";
import { stripeKey } from "@/lib/donations/stripe";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Sponsor a child, an elder or someone in need in Ethiopia for $10 a month, feed 20 people for $25, help repair a home, or help a mother start a small business. Tax-deductible in the U.S.",
  alternates: { canonical: "/donate" },
};

interface DonatePageProps {
  searchParams: Promise<{
    project?: string;
    amount?: string;
    frequency?: string;
    problem?: string;
  }>;
}

const COMPANY_MATCHING_EMAIL = {
  subject: "Employer matching — Habesha Impact",
  body: "Hello Habesha Impact team,\n\nI would like to arrange a matching gift or bank transfer. Please send your IRS 501(c)(3) letter and bank details.\n\nCompany:\nMatching portal, if there is one (for example Benevity):\n\nThank you,\n",
};

export default async function DonatePage({ searchParams }: DonatePageProps) {
  const { project, amount, frequency, problem } = await searchParams;
  const parsedAmount = Number(amount);
  const validInitialAmount = validateDonationAmount(parsedAmount).valid ? parsedAmount : undefined;

  return (
    <>
      <section className="border-b border-stone-deep/80 bg-gradient-to-b from-alabaster to-canvas pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="container-wide grid items-start gap-7 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10">
          <h1 className="min-w-0 lg:col-span-5">Every dollar makes an impact.</h1>

          <section
            id="give"
            aria-label="Make a gift"
            className="surface-card min-w-0 scroll-mt-24 p-5 sm:p-8 lg:col-span-7 lg:row-span-2"
          >
            {problem ? (
              <p
                role="alert"
                className="mb-6 rounded-xl border border-gold bg-gold-tint p-4 text-base text-ink"
              >
                <strong className="font-semibold">The payment page didn’t open.</strong> You haven’t
                been charged. Please try again, or email{" "}
                <a
                  href={`mailto:${organization.donationEmail}`}
                  className="font-semibold underline"
                >
                  {organization.donationEmail}
                </a>
                .
              </p>
            ) : null}
            <GiftForm
              projects={projects}
              initialProject={project}
              initialAmount={validInitialAmount}
              initialFrequency={frequency === "monthly" ? "monthly" : "one-time"}
              canPayOnline={Boolean(stripeKey())}
            />
          </section>

          <div className="min-w-0 lg:col-span-5 lg:row-start-2">
            <div className="grid gap-3 rounded-2xl border border-stone-deep bg-canvas p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <p className="text-sm text-ink-soft">
                  <strong className="font-semibold text-ink">
                    Your whole gift goes to people.
                  </strong>{" "}
                  Our Board pays the platform fees and other business expenses.
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-stone-deep/70 pt-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <p className="text-sm text-ink-soft">
                  <strong className="font-semibold text-ink">Tax-deductible in the U.S.</strong> Tax
                  receipt available for every gift.
                  {organization.ein ? ` EIN ${organization.ein}.` : null}
                </p>
              </div>
            </div>

            <div className="mt-5 text-sm text-muted">
              <Link
                href="/transparency"
                className="link-underline inline-flex min-h-11 items-center"
              >
                See where your money goes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Employer matching and bank transfers */}
      <section
        id="corporate-matching"
        aria-labelledby="corporate-heading"
        className="scroll-mt-24 py-14 md:py-20"
      >
        <div className="container-wide">
          <div className="surface-card grid items-center gap-6 bg-alabaster/75 p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex items-start gap-4 lg:col-span-7">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 id="corporate-heading" className="!text-xl">
                  Does your employer match gifts?
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Your gift could go twice as far. We can send your employer our IRS letter, W-9 and
                  bank details. Email{" "}
                  <strong className="text-ink">{organization.donationEmail}</strong>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:col-span-5 lg:justify-end">
              <a
                href={`mailto:${organization.donationEmail}?subject=${encodeURIComponent(
                  COMPANY_MATCHING_EMAIL.subject
                )}&body=${encodeURIComponent(COMPANY_MATCHING_EMAIL.body)}`}
                className="btn-primary !px-5 !text-sm"
              >
                <Mail className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                Email us about matching
              </a>
              <CopyEmailActions email={organization.donationEmail} {...COMPANY_MATCHING_EMAIL} />
            </div>
          </div>

          <div className="mt-14">
            <DotDivider />
          </div>
        </div>
      </section>
    </>
  );
}
