import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { TibebDivider } from "@/components/layout/brand-mark";
import {
  boardCoveredExpenses,
  donorFundedWork,
  organization,
} from "@/content/organization";

export const metadata: Metadata = {
  title: "100% Model & Financial Stewardship",
  description:
    "How Habesha Impact Fund guarantees 100% of public donations reach humanitarian programs in Ethiopia, backed by Board-funded operations and U.S. 501(c)(3) governance.",
  alternates: { canonical: "/transparency" },
};

const disbursementControls = [
  {
    step: "01",
    title: "Legal Vetting of Local Partners",
    detail:
      "We partner exclusively with legally registered nonprofit and charitable organizations operating on the ground in Ethiopia—never informal intermediaries.",
  },
  {
    step: "02",
    title: "Written Scope & Ring-Fenced Grants",
    detail:
      "Every disbursement is governed by a written program scope specifying the intended beneficiaries—street meal outreach, elder shelter repair, or household sponsorship.",
  },
  {
    step: "03",
    title: "Receipts & Visual Field Documentation",
    detail:
      "Implementing teams collect market purchase receipts, builder material logs, meal counts, and before-and-after field documentation.",
  },
  {
    step: "04",
    title: "Verified Reporting & Family Privacy",
    detail:
      "We share verified outcomes and annual financial disclosures while blurring or withholding identifying details to protect the privacy and safety of children, widows, and elders.",
  },
] as const;

export default function TransparencyPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-16 md:pt-20 md:pb-22">
        <div className="container-wide max-w-4xl lg:mx-0 lg:max-w-none">
          <p className="eyebrow">100% Direct-to-Impact Stewardship</p>
          <h1 className="mt-3 max-w-3xl">
            Every public dollar is dedicated entirely to humanitarian work.
          </h1>
          <p className="lead mt-5 max-w-2xl">{organization.promiseSummary}</p>
        </div>
      </section>

      {/* Two-Fund Separation Architecture */}
      <section aria-labelledby="two-funds-heading" className="py-18 md:py-24">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">Separated Accounting</p>
            <h2 id="two-funds-heading" className="mt-3">
              Two distinct funds, zero ambiguity.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              To keep our 100% commitment verifiable and straightforward, public contributions and
              administrative expenses are separated by design.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="surface-card border-gold-light bg-gold-tint/50 p-7 sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3.5 py-1 text-xs font-semibold text-gold-deep ring-1 ring-gold-light">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  100% of Public Gifts
                </span>
                <span className="font-serif text-3xl text-gold-deep">100%</span>
              </div>
              <h3 className="mt-5 text-2xl">Humanitarian Program Account</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Funded by individual donors, monthly sponsors, and corporate matching programs. Used
                exclusively for direct field programs in Ethiopia:
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-ink-soft">
                {donorFundedWork.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card bg-alabaster/80 p-7 sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3.5 py-1 text-xs font-semibold text-ink-soft ring-1 ring-stone-deep">
                  <Lock className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  Board-Funded Only
                </span>
                <span className="font-serif text-3xl text-ink-soft">$0 from Donors</span>
              </div>
              <h3 className="mt-5 text-2xl">Operations & Compliance Account</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Privately funded by members of our Board of Directors so organizational overhead
                never diminishes a donor’s gift:
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-ink-soft">
                {boardCoveredExpenses.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Grant Controls & Field Verification */}
      <section
        aria-labelledby="controls-heading"
        className="border-y border-stone-deep/80 bg-alabaster py-18 md:py-24"
      >
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">Grant & Partner Controls</p>
            <h2 id="controls-heading" className="mt-3">
              How funds move from the United States to Ethiopia.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {disbursementControls.map((item) => (
              <div key={item.step} className="surface-card flex flex-col p-6">
                <span className="font-serif text-3xl text-gold">{item.step}</span>
                <h3 className="mt-3 text-lg">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* U.S. 501(c)(3) Documentation & Verification */}
      <section aria-labelledby="compliance-heading" className="py-18 md:py-24">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow">Regulatory Compliance</p>
            <h2 id="compliance-heading" className="mt-3">
              Verified U.S. 501(c)(3) public charity status.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
              {organization.taxNotice}
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-stone-deep bg-alabaster p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <FileCheck2 className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  IRS Determination Letter
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Available immediately upon request for individual donors, DAF sponsors, and
                  corporate compliance teams.
                </p>
              </div>
              <div className="rounded-xl border border-stone-deep bg-alabaster p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Building2 className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  Corporate & Benevity Ready
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Governed by an independent Board of Directors in strict compliance with U.S.
                  federal and state nonprofit regulations.
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="surface-card p-7">
              <h3 className="text-xl">Request Official Documentation</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Need our IRS 501(c)(3) determination letter, W-9, or wire details for a matching
                gift or grant? Reach our donor desk directly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${organization.donationEmail}`} className="btn-primary !text-sm">
                  <Mail className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  Email Donor Desk
                </a>
                <Link href="/donate" className="btn-secondary !text-sm">
                  Make a Gift
                  <ArrowRight className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                </Link>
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
