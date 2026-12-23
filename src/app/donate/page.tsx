import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { GiftForm } from "@/components/donations/gift-form";
import { TibebDivider } from "@/components/layout/brand-mark";
import { CopyEmailActions } from "@/components/shared/copy-email-actions";
import { organization } from "@/content/organization";
import { projects } from "@/content/projects";
import { validateDonationAmount } from "@/lib/donations";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Make a 100% direct-to-impact, U.S. 501(c)(3) tax-deductible gift to Habesha Impact Fund—supporting hot meals, elder home restoration, and family sponsorship in Ethiopia.",
  alternates: { canonical: "/donate" },
};

interface DonatePageProps {
  searchParams: Promise<{
    project?: string;
    amount?: string;
    frequency?: string;
  }>;
}

const COMPANY_MATCHING_EMAIL = {
  subject: "Corporate Matching / Institutional Gift — Habesha Impact Fund",
  body: "Hello Habesha Impact Fund team,\n\nWe would like to arrange a corporate gift, workplace match (e.g. Benevity), or wire transfer. Please send your IRS 501(c)(3) determination letter and banking instructions.\n\nCompany / Institution:\nMatching Portal (if applicable):\n\nThank you,\n",
};

export default async function DonatePage({ searchParams }: DonatePageProps) {
  const { project, amount, frequency } = await searchParams;
  const parsedAmount = Number(amount);
  const validInitialAmount = validateDonationAmount(parsedAmount).valid ? parsedAmount : undefined;

  return (
    <>
      <section className="border-b border-stone-deep/80 bg-gradient-to-b from-alabaster to-canvas pt-12 pb-20 md:pt-18 md:pb-28">
        <div className="container-wide grid items-start gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow">U.S. 501(c)(3) Tax-Deductible Giving</p>
            <h1 className="mt-3">100% of your gift goes to food, shelter, and survival.</h1>
            <p className="lead mt-5">
              When soaring prices leave people in Ethiopia struggling to eat even once a day, every
              dollar matters. Choose a specific survival program—or give to Where Most Needed so we
              can respond wherever hunger and homelessness hit hardest.
            </p>

            <div className="mt-8 grid gap-5 rounded-2xl border border-stone-deep bg-canvas p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <h2 className="!font-sans !text-sm !font-semibold text-ink">
                    100% Direct-to-Program Model
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Our Board privately funds overhead and platform expenses, so zero administrative
                    costs are taken from public contributions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-stone-deep/70 pt-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <h2 className="!font-sans !text-sm !font-semibold text-ink">
                    Official U.S. 501(c)(3) Tax Receipt
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Habesha Impact Fund is an IRS-approved 501(c)(3) public charity
                    {organization.ein ? ` (EIN ${organization.ein})` : ""}. Every donor receives an
                    official tax-deductible receipt.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 text-xs text-muted">
              Want to inspect how funds are governed first?{" "}
              <Link href="/transparency" className="link-underline">
                Read our 100% stewardship model
              </Link>
              .
            </div>
          </div>

          <section
            aria-label="Make a gift"
            className="surface-card min-w-0 p-6 sm:p-9 lg:col-span-7"
          >
            <GiftForm
              projects={projects}
              initialProject={project}
              initialAmount={validInitialAmount}
              initialFrequency={frequency === "monthly" ? "monthly" : "one-time"}
            />
          </section>
        </div>
      </section>

      {/* Corporate Matching, Benevity & Wire Transfers */}
      <section
        id="corporate-matching"
        aria-labelledby="corporate-heading"
        className="scroll-mt-24 py-18 md:py-24"
      >
        <div className="container-wide grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow">Workplace & Institutional Philanthropy</p>
            <h2 id="corporate-heading" className="mt-3">
              Corporate matching, Benevity & wire transfers.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Many U.S. employers match employee donations dollar-for-dollar through Benevity and
              corporate philanthropy portals. We also welcome donor-advised funds (DAFs), family
              foundation grants, and direct bank transfers.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="surface-card bg-alabaster/75 p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl">Request IRS Determination Letter & Wire Details</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Write to our donor desk at{" "}
                    <a
                      href={`mailto:${organization.donationEmail}?subject=${encodeURIComponent(
                        COMPANY_MATCHING_EMAIL.subject
                      )}&body=${encodeURIComponent(COMPANY_MATCHING_EMAIL.body)}`}
                      className="link-underline"
                    >
                      {organization.donationEmail}
                    </a>{" "}
                    and we will promptly provide our IRS 501(c)(3) determination letter, W-9, and
                    bank transfer instructions.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-deep pt-5">
                <a
                  href={`mailto:${organization.donationEmail}?subject=${encodeURIComponent(
                    COMPANY_MATCHING_EMAIL.subject
                  )}&body=${encodeURIComponent(COMPANY_MATCHING_EMAIL.body)}`}
                  className="btn-primary !min-h-10 !px-5 !text-xs"
                >
                  <Mail className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                  Email Corporate Giving Desk
                </a>
                <CopyEmailActions
                  email={organization.donationEmail}
                  {...COMPANY_MATCHING_EMAIL}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container-wide mt-16">
          <TibebDivider />
        </div>
      </section>
    </>
  );
}
