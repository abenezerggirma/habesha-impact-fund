import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, CreditCard, Mail, Smartphone } from "lucide-react";
import { DonorThanks } from "@/components/home/donor-thanks";
import { DotDivider } from "@/components/layout/brand-mark";
import { CopyButton, CopyEmailActions } from "@/components/shared/copy-email-actions";
import { organization } from "@/content/organization";
import { topDonors } from "@/content/top-donors";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support children, elders and mothers in Ethiopia through education, healthcare, hot meals, safe homes and small businesses. Give once or every month. Tax-deductible in the U.S.",
  alternates: { canonical: "/donate" },
};

const COMPANY_MATCHING_EMAIL = {
  subject: "Employer matching — Habesha Impact",
  body: "Hello Habesha Impact team,\n\nI would like to arrange a matching gift or bank transfer. Please send your IRS 501(c)(3) letter and bank details.\n\nCompany:\nMatching portal, if there is one (for example Benevity):\n\nThank you,\n",
};

/** The General Fund: every way to give to it. The online form is one step further, at /donate/give. */
export default function DonatePage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-7 pb-4 md:py-12">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1>Make a Donation</h1>
            <p className="lead mt-3 max-w-xl">
              Support children, elders and mothers in Ethiopia with education, healthcare, hot
              meals, safe homes and small businesses, wherever it’s needed most.
            </p>
            <Link
              href="/projects#causes"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-ink transition-colors hover:text-gold-deep"
            >
              Choose a cause instead
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/photos/all-four-programs.jpg"
            alt="The four projects: sponsorship, meals, safe homes and small businesses"
            loading="lazy"
            className="w-full rounded-2xl border border-stone-deep max-lg:hidden"
          />
        </div>
      </section>

      <section aria-labelledby="ways-heading" className="pt-6 pb-12 md:py-14">
        <div className="container-wide">
          <h2 id="ways-heading">Choose how to give</h2>
          <div
            className={cn("mt-4 grid gap-5 md:mt-6", organization.zelleEmail && "lg:grid-cols-2")}
          >
            <div className="surface-card flex flex-col p-5 sm:p-8">
              <h3 className="flex items-center gap-3 text-2xl">
                <CreditCard className="h-6 w-6 shrink-0 text-gold-deep" aria-hidden="true" />
                Give online
              </h3>
              <p className="mt-2 mb-5 text-base leading-relaxed text-ink-soft">
                Pay by card, once or every month, on Stripe’s secure page.
              </p>
              <Link href="/donate/give" className="btn-primary mt-auto w-full !min-h-15 !text-lg">
                Donate now
                <ArrowUpRight className="h-5 w-5 text-gold-light" aria-hidden="true" />
              </Link>
            </div>

            {organization.zelleEmail ? (
              <div id="zelle" className="surface-card scroll-mt-24 p-5 sm:p-8">
                <h3 className="flex items-center gap-3 text-2xl">
                  <Smartphone className="h-6 w-6 shrink-0 text-gold-deep" aria-hidden="true" />
                  Zelle
                </h3>
                <p className="mt-3 text-base text-ink-soft">
                  In your bank’s app, send your gift to
                </p>
                <p className="mt-1 text-lg font-semibold break-words text-ink">
                  {organization.zelleEmail}
                </p>
                <p className="mt-3 mb-5 text-base leading-relaxed text-ink-soft">
                  Write your name and email in the note, so we can send your tax receipt. If it’s
                  for one cause, name it too.
                </p>
                <CopyButton text={organization.zelleEmail} label="Copy Zelle address" />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <DonorThanks donors={topDonors} />

      <section aria-label="Employer matching" className="pb-14 md:pb-20">
        <div className="container-wide">
          <div id="corporate-matching" className="surface-card scroll-mt-24 p-6 sm:p-8">
            <h2 className="flex items-center gap-3 !text-2xl">
              <Building2 className="h-6 w-6 shrink-0 text-gold-deep" aria-hidden="true" />
              Employer matching
            </h2>
            <p className="mt-3 mb-5 max-w-2xl text-base leading-relaxed text-ink-soft">
              If your employer matches gifts, yours could go twice as far. We can send them our IRS
              letter, W-9 and bank details.
            </p>
            <a
              href={`mailto:${organization.donationEmail}?subject=${encodeURIComponent(
                COMPANY_MATCHING_EMAIL.subject
              )}&body=${encodeURIComponent(COMPANY_MATCHING_EMAIL.body)}`}
              className="btn-secondary mb-3"
            >
              <Mail className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              Email us about matching
            </a>
            <CopyEmailActions email={organization.donationEmail} {...COMPANY_MATCHING_EMAIL} />
          </div>

          <div className="mt-14">
            <DotDivider />
          </div>
        </div>
      </section>
    </>
  );
}
