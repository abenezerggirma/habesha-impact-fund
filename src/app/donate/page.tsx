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
    "Make a 100% direct, U.S. 501(c)(3) tax-deductible gift to feed the hungry, rebuild roofs for elders, and keep families off the street in Ethiopia.",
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
      <section className="border-b border-stone-deep/80 bg-gradient-to-b from-alabaster to-canvas pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="container-wide grid items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow">100% Direct Impact · U.S. 501(c)(3)</p>
            <h1 className="mt-2.5">Hunger doesn’t wait. Send lifesaving aid today.</h1>
            <p className="lead mt-4">
              Every cent you give feeds the hungry, shelters frail elders, or keeps a family off
              the street—our Board covers all fees.
            </p>

            <div className="mt-7 grid gap-3 rounded-2xl border border-stone-deep bg-canvas p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <p className="text-xs text-ink-soft">
                  <strong className="font-semibold text-ink">100% Direct Aid:</strong> Board covers
                  all card, wire, and admin costs privately.
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-stone-deep/70 pt-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <p className="text-xs text-ink-soft">
                  <strong className="font-semibold text-ink">501(c)(3) Receipt:</strong> Official
                  U.S. tax-deductible receipt issued for every gift.
                </p>
              </div>
            </div>

            <div className="mt-4 text-xs text-muted">
              <Link href="/transparency" className="link-underline">
                See the visual dollar flow →
              </Link>
            </div>
          </div>

          <section
            aria-label="Make a gift"
            className="surface-card min-w-0 p-6 sm:p-8 lg:col-span-7"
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
                  Corporate Matching, Benevity & Wire Transfers
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Need our IRS 501(c)(3) determination letter, W-9, or bank wire instructions for a
                  workplace match or DAF grant? Email{" "}
                  <strong className="text-ink">{organization.donationEmail}</strong>.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:col-span-5 lg:justify-end">
              <a
                href={`mailto:${organization.donationEmail}?subject=${encodeURIComponent(
                  COMPANY_MATCHING_EMAIL.subject
                )}&body=${encodeURIComponent(COMPANY_MATCHING_EMAIL.body)}`}
                className="btn-primary !min-h-10 !px-5 !text-xs"
              >
                <Mail className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                Email Corporate Desk
              </a>
              <CopyEmailActions
                email={organization.donationEmail}
                {...COMPANY_MATCHING_EMAIL}
              />
            </div>
          </div>

          <div className="mt-14">
            <TibebDivider />
          </div>
        </div>
      </section>
    </>
  );
}
