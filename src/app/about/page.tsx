import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/v2/reveal";
import { HowWeWork } from "@/components/v2/how-we-work";
import { FinalCta } from "@/components/v2/final-cta";
import { organizationContent } from "@/content/organization";

export const metadata: Metadata = {
  title: "About & How It Works",
  description:
    "Founded in the USA, Habesha Impact Fund is an approved 501(c)(3) tax-exempt nonprofit governed by an accredited Board of Directors, partnering with approved nonprofits in Ethiopia with 100% direct donor impact.",
  alternates: {
    canonical: "/about",
  },
};

const PILLARS = [
  {
    eyebrow: "Board & Regulatory Approval",
    title: "Accredited U.S. governance",
    body: organizationContent.boardGovernance,
  },
  {
    eyebrow: "Structured Field Execution",
    title: "Approved nonprofits in Ethiopia",
    body: organizationContent.ethiopiaPartnershipModel,
  },
  {
    eyebrow: "Donor Accountability",
    title: "Impact tracking & annual reports",
    body: `${organizationContent.hundredPercentPromise} ${organizationContent.annualReportingCommitment}`,
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Editorial Mission Section (habeshafundme Mission layout) */}
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1180px] gap-10">
          <Reveal as="p" className="hv-eyebrow hv-reveal">
            Founded in the USA · Approved U.S. 501(c)(3) Nonprofit
          </Reveal>

          <Reveal
            as="h1"
            className="hv-display max-w-[18ch] text-[clamp(38px,5.2vw,72px)]"
          >
            <span
              className="hv-line"
              style={{ ["--hv-line-delay" as never]: "60ms" }}
            >
              <span>Built on trust,</span>
            </span>
            <span
              className="hv-line"
              style={{ ["--hv-line-delay" as never]: "180ms" }}
            >
              <span>
                verified <em>at every step.</em>
              </span>
            </span>
          </Reveal>

          <div className="grid gap-10 border-t border-[#e6e2d6] pt-8 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal
              as="div"
              className="hv-reveal grid gap-5 text-[17.5px] leading-relaxed text-[#2d3531] lg:col-span-7"
              delay={120}
            >
              <p>
                <strong>Habesha Impact Fund</strong> was founded in the United
                States to create a transparent, accountable bridge between
                generous donors and underserved families in Ethiopia.
              </p>
              <p>
                Led by a <strong>Board of Directors of highly accredited
                individuals</strong> and approved under U.S. federal{" "}
                <strong>501(c)(3)</strong> and state nonprofit regulations, we
                ensure that <strong>100% of every contribution</strong> goes
                directly to people in need — with zero fees or administrative
                costs deducted from your gift, and full tax deductibility for
                donors.
              </p>
            </Reveal>

            <Reveal
              as="div"
              className="hv-reveal overflow-hidden rounded-2xl border border-[#e6e2d6] bg-[#f6f4ee] lg:col-span-5"
              delay={200}
            >
              <div className="relative aspect-16/10 w-full">
                <Image
                  src="/home/bunna-pour.jpg"
                  alt="Traditional Ethiopian clay jebena pouring warm coffee"
                  fill
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-serif text-[17px] italic leading-snug text-[#133424]">
                  &ldquo;Every dollar is tracked under formal agreements with
                  approved local nonprofits — so donors see the real impact of
                  their generosity.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="hv-divider" aria-hidden="true" />

      {/* 3-Step Verification Flow */}
      <HowWeWork />

      {/* 3 Concise Institutional Pillars */}
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                as="div"
                className="hv-reveal grid content-start gap-3 rounded-2xl border border-[#e6e2d6] bg-white p-7"
                delay={i * 100}
              >
                <span className="hv-eyebrow">{pillar.eyebrow}</span>
                <h2 className="hv-display text-2xl">{pillar.title}</h2>
                <p className="text-[15px] leading-relaxed text-[#2d3531]">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1f4d36]/20 bg-[#e6efe9] px-7 py-6">
            <p className="m-0 text-[15px] text-[#133424]">
              <strong>Corporate &amp; institutional partners:</strong> Official
              501(c)(3) documentation and banking details are available on
              request at{" "}
              <a
                href="mailto:donation@habeshaimpact.org"
                className="font-semibold underline underline-offset-4"
              >
                donation@habeshaimpact.org
              </a>
              .
            </p>
            <Link href="/donate" className="hv-btn-primary shrink-0">
              <span>Support Our Mission</span>
              <span aria-hidden="true" className="hv-arrow">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
