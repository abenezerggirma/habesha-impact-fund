import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { ImpactProcessFlow } from "@/components/home/impact-process-flow";
import { DotDivider } from "@/components/layout/brand-mark";
import { organization } from "@/content/organization";

export const metadata: Metadata = {
  title: "Where your money goes",
  description:
    "Every dollar you give goes to people in Ethiopia. Our Board pays the platform fees and other business expenses.",
  alternates: { canonical: "/transparency" },
};

export default function TransparencyPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-12 pb-14 md:pt-18 md:pb-16">
        <div className="container-wide">
          <h1 className="max-w-3xl">Your whole gift goes to people.</h1>
          <p className="lead mt-4 max-w-xl">
            Our Board pays the platform fees and other business expenses. Nothing is taken out of
            what you give.
          </p>
        </div>
      </section>

      <section aria-labelledby="flow-visualizer-heading" className="overflow-hidden py-14 md:py-20">
        <div className="container-wide">
          <h2 id="flow-visualizer-heading" className="mb-6 md:mb-8">
            Follow your gift
          </h2>

          <ImpactProcessFlow />
        </div>
      </section>

      <section aria-labelledby="compliance-heading" className="pb-14 md:pb-20">
        <div className="container-wide">
          <div className="surface-card grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="compliance-heading" className="!text-2xl">
                Check us first
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                We are registered with the IRS as {organization.legalName}, a U.S. 501(c)(3)
                nonprofit.
                {organization.ein ? ` Our EIN is ${organization.ein}.` : null} Ask us for our IRS
                letter, W-9 or bank details.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a href={`mailto:${organization.donationEmail}`} className="btn-secondary">
                <Mail className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                Ask for our IRS letter
              </a>
              <Link href="/donate" className="btn-primary">
                Donate
                <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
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
