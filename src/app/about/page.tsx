import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CoffeeDrawing, PlateDrawing } from "@/components/home/gift-illustrations";
import { DotDivider } from "@/components/layout/brand-mark";
import { organization } from "@/content/organization";
import { MEAL_COST } from "@/content/projects";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Habesha Impact is a U.S. 501(c)(3) nonprofit that connects Ethiopians abroad with people in need in Ethiopia. Read our story and how we work.",
  alternates: { canonical: "/about" },
};

const COFFEE_PRICE = 5;
const PEOPLE_FED = COFFEE_PRICE / MEAL_COST;

const questions = [
  {
    question: "Is Habesha Impact a registered nonprofit?",
    answer: (
      <>
        Yes. We are registered with the IRS as {organization.legalName}, a U.S. 501(c)(3) nonprofit,
        and your gift is tax-deductible in the U.S.
        {organization.ein ? ` Our EIN is ${organization.ein}.` : null}{" "}
        <a href={`mailto:${organization.donationEmail}`} className="link-underline">
          Request our IRS letter
        </a>
        .
      </>
    ),
  },
  {
    question: "How are your operating costs covered?",
    answer:
      "Our Board pays the platform fees and other business expenses, so 100% of your donation goes to the people.",
  },
  {
    question: "How will I know my gift was delivered?",
    answer: (
      <>
        We ask for a report and confirmation of delivery, and we share them with you.{" "}
        <Link href="/transparency" className="link-underline">
          Follow your gift
        </Link>
        .
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Our story, and who we are */}
      <section
        aria-labelledby="story-heading"
        className="border-b border-stone-deep/80 bg-alabaster pt-12 pb-16 md:pt-18 md:pb-20"
      >
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-7">
            <h1 id="story-heading">Our story</h1>
            <p className="lead mt-5">
              For years, our founders gave individually to people in need and to nonprofits in
              Ethiopia. They saw first-hand how even modest support could change lives.
            </p>
            <p className="lead mt-4">
              They also saw a gap. Many Ethiopians abroad want to help, but have no reliable way to
              find organizations they can trust. Habesha Impact was founded to close that gap.
            </p>
          </div>
          <div className="grid min-w-0 content-start gap-6 lg:col-span-5">
            <div className="grid grid-cols-12 gap-3.5">
              <figure className="col-span-7 overflow-hidden rounded-2xl border border-stone-deep bg-canvas shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/photos/feeding-sharing.jpg"
                  alt="Hands breaking injera and sharing a freshly prepared meal in Ethiopia"
                  className="aspect-4/3 h-full w-full object-cover"
                />
              </figure>
              <figure className="col-span-5 overflow-hidden rounded-2xl border border-gold-light bg-canvas shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/photos/business-mother-baby.jpg"
                  alt="A young mother smiling down at the baby in her arms, the baby’s face blurred"
                  className="aspect-4/3 h-full w-full object-cover"
                />
              </figure>
            </div>
            <div className="surface-card p-6 sm:p-8">
              <h2 className="!text-2xl">Who we are</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Habesha Impact is a U.S. 501(c)(3) nonprofit that connects Ethiopians abroad with
                people in need in Ethiopia. You give here, and proven local nonprofits deliver the
                help there.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What one coffee buys */}
      <section
        aria-labelledby="coffee-heading"
        className="border-b border-stone-deep/80 py-14 md:py-20"
      >
        <div className="container-wide">
          <h2 id="coffee-heading" className="max-w-3xl">
            The price of one coffee here feeds {PEOPLE_FED}&nbsp;people in Ethiopia.
          </h2>

          <div className="mt-9 grid grid-cols-[3.75rem_1fr] items-end gap-x-7 md:mt-12 md:grid-cols-[6.5rem_1fr] md:gap-x-16">
            <CoffeeDrawing />
            <div className="grid max-w-xl grid-cols-4 gap-2 md:gap-4">
              {Array.from({ length: PEOPLE_FED }, (_, person) => (
                <PlateDrawing key={person} />
              ))}
            </div>
            <p className="mt-4 self-start text-base leading-snug text-muted">
              <strong className="block text-lg font-semibold text-ink">
                {formatCurrency(COFFEE_PRICE)}
              </strong>
              1&nbsp;coffee
            </p>
            <p className="mt-4 self-start text-base leading-snug text-muted">
              <strong className="block text-lg font-semibold text-ink">
                {formatCurrency(MEAL_COST)} each
              </strong>
              {PEOPLE_FED} hot meals
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="questions-heading" className="py-14 md:py-20">
        <div className="container-wide">
          <h2 id="questions-heading">Common questions</h2>
          <dl className="mt-8 grid gap-x-10 md:mt-10 md:grid-cols-3">
            {questions.map(({ question, answer }) => (
              <div key={question} className="border-t border-stone-deep py-6">
                <dt className="font-serif text-xl leading-snug text-ink md:text-2xl">{question}</dt>
                <dd className="mt-2 text-base leading-relaxed text-muted">{answer}</dd>
              </div>
            ))}
          </dl>

          <div className="surface-card mt-8 flex flex-col items-start justify-between gap-6 bg-gold-tint/45 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="!text-2xl">Do you run a registered nonprofit in Ethiopia?</h2>
              <p className="mt-1.5 text-base text-ink-soft">
                Tell us what you do and who you help.
              </p>
            </div>
            <Link href="/contact?type=A+nonprofit+in+Ethiopia" className="btn-primary shrink-0">
              Write to us
              <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14">
            <DotDivider />
          </div>
        </div>
      </section>
    </>
  );
}
