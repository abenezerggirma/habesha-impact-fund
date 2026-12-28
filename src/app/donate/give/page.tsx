import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { GiftForm } from "@/components/donations/gift-form";
import { organization } from "@/content/organization";
import { getProject, projects } from "@/content/projects";
import { validateDonationAmount } from "@/lib/donations";
import { stripeKey } from "@/lib/donations/stripe";

export const metadata: Metadata = {
  title: "Give online",
  description:
    "Give to the General Fund or to one cause, once or every month. Tax-deductible in the U.S.",
  alternates: { canonical: "/donate" },
};

interface GivePageProps {
  searchParams: Promise<{
    project?: string;
    amount?: string;
    frequency?: string;
    problem?: string;
  }>;
}

/** Step 1 of 2. Step 2 is Stripe's page. The gift goes to the General Fund unless the address names a project. */
export default async function GivePage({ searchParams }: GivePageProps) {
  const { project: slug, amount, frequency, problem } = await searchParams;
  const project = slug ? getProject(slug) : undefined;
  const parsedAmount = Number(amount);
  const validInitialAmount = validateDonationAmount(parsedAmount).valid ? parsedAmount : undefined;

  return (
    <section className="bg-gradient-to-b from-alabaster to-canvas pt-5 pb-16 md:pt-10 md:pb-24">
      <div className="container-wide !max-w-3xl">
        <Link
          href="/donate"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
          All ways to give
        </Link>
        <p className="mt-3 font-semibold text-gold-deep">Step 1 of 2</p>
        <h1 className="mt-1">{project?.title ?? "Make a gift to Habesha Impact"}</h1>
        {project ? (
          <>
            <p className="lead mt-3">{project.tagline}</p>
            <Link
              href="/donate"
              className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-ink transition-colors hover:text-gold-deep"
            >
              Give to the General Fund instead
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
          </>
        ) : null}

        <section
          id="give"
          aria-label="Make a gift"
          className="surface-card mt-6 scroll-mt-24 p-5 sm:p-8"
        >
          {problem ? (
            <p
              role="alert"
              className="mb-6 rounded-xl border border-gold bg-gold-tint p-4 text-base text-ink"
            >
              <strong className="font-semibold">The payment page didn’t open.</strong> You haven’t
              been charged. Please try again, or email{" "}
              <a href={`mailto:${organization.donationEmail}`} className="font-semibold underline">
                {organization.donationEmail}
              </a>
              .
            </p>
          ) : null}
          <GiftForm
            key={`${slug}-${amount}-${frequency}`}
            project={project}
            causes={projects}
            initialAmount={validInitialAmount}
            initialFrequency={frequency === "monthly" ? "monthly" : "one-time"}
            canPayOnline={Boolean(stripeKey())}
            inSteps
          />
        </section>

        <div className="mt-6 grid gap-3 rounded-2xl border border-stone-deep bg-canvas p-5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
            <p className="text-sm text-ink-soft">
              <strong className="font-semibold text-ink">Your whole gift goes to people.</strong>{" "}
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
        <Link
          href="/transparency"
          className="link-underline mt-4 inline-flex min-h-11 items-center text-sm text-muted"
        >
          See where your money goes
        </Link>
      </div>
    </section>
  );
}
