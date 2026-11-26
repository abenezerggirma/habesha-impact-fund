import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/shared/hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ImpactStatistics } from "@/components/shared/impact-statistics";
import { DonationCta } from "@/components/donations/donation-cta";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  impactMetricsContent,
  impactMilestonesContent,
} from "@/content/impact";
import {
  FileSpreadsheet,
  FileText,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Impact & Accountability",
  description:
    "Review Habesha Impact Fund's program scope, implementation milestones, annual reporting framework, and financial stewardship standards.",
  alternates: {
    canonical: "/impact",
  },
};

export default function ImpactPage() {
  return (
    <div>
      <Hero
        compact
        badgeText="Results & Accountability"
        headline="Transparent Stewardship, Grounded in Action."
        subheadline="We structure every program around clear budget allocations, verifiable milestones, and accountable governance."
      />

      {/* 1. Impact Metrics & Program Scope */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Program Registry"
            title="Program Scope & Stewardship Standards"
            description="Key metrics and governance commitments guiding our educational infrastructure and youth support initiatives."
          />

          <ImpactStatistics metrics={impactMetricsContent} />
        </div>
      </section>

      {/* 2. Project & Organizational Milestones */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Implementation Framework"
            title="Program Execution Model"
            description="How Habesha Impact Fund delivers and verifies community programs from governance to field execution."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {impactMilestonesContent.map((milestone) => (
              <Card
                key={milestone.phase}
                className="flex flex-col justify-between border-slate-200 bg-[#F8FAFC]"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#16856A]">
                      {milestone.phase}
                    </span>
                    <Badge
                      variant={
                        milestone.status === "Active" ? "emerald" : "gold"
                      }
                    >
                      {milestone.status}
                    </Badge>
                  </div>
                  <CardTitle className="mt-3 text-lg">
                    {milestone.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-[#243746]">
                    {milestone.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Annual Reports & Financial Transparency */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Financial Governance"
            title="Reporting & Financial Transparency"
            description="Our commitment to publishing financial summaries, regulatory filings, and program disbursement ledgers."
          />

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-slate-200 bg-white">
              <CardHeader>
                <FileText
                  className="h-8 w-8 text-[#102A43]"
                  aria-hidden="true"
                />
                <CardTitle className="mt-3 text-lg">
                  Annual Impact Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-[#243746]">
                <p>
                  Habesha Impact Fund publishes annual program reviews detailing project progress,
                  partner outcomes, and fiscal year financial summaries.
                </p>
                <Badge variant="outline">FY 2026 Reporting Cycle</Badge>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white">
              <CardHeader>
                <FileSpreadsheet
                  className="h-8 w-8 text-[#16856A]"
                  aria-hidden="true"
                />
                <CardTitle className="mt-3 text-lg">
                  Program Fund Accounting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-[#243746]">
                <p>
                  Each project page details clear budget allocations across structural construction,
                  educational supplies, local logistics, and oversight.
                </p>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 font-semibold text-[#16856A] hover:underline"
                >
                  <span>Review Program Budgets</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white">
              <CardHeader>
                <ShieldCheck
                  className="h-8 w-8 text-[#D6A84B]"
                  aria-hidden="true"
                />
                <CardTitle className="mt-3 text-lg">
                  Corporate & Regulatory Filings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-[#243746]">
                <p>
                  Copies of corporate governance documents and regulatory filings are available
                  upon request for institutional partners and workplace giving portals.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link href="/contact?type=General%20Inquiry&subject=Governance%20Documentation%20Request">
                    Request Documentation
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="pt-6">
            <DonationCta />
          </div>
        </div>
      </section>
    </div>
  );
}
