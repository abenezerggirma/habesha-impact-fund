import type { Metadata } from "next";
import { Hero } from "@/components/shared/hero";
import { DonationWidget } from "@/components/donations/donation-widget";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllProjects } from "@/lib/projects";
import { organizationContent } from "@/content/organization";
import { Building2, CheckCircle2, Scale, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Habesha Impact Fund's charitable initiatives in education, child well-being, and community development.",
  alternates: {
    canonical: "/donate",
  },
};

interface DonatePageProps {
  searchParams: Promise<{ project?: string }>;
}

export default async function DonatePage({ searchParams }: DonatePageProps) {
  const { project: projectParam } = await searchParams;
  const projects = getAllProjects();

  return (
    <div>
      <Hero
        compact
        badgeText="Support Our Mission"
        headline="Invest in Education, Children, and Community Resilience."
        subheadline="Your generosity fuels accountable charitable initiatives designed to create lasting opportunity."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Interactive Donation Configuration Widget */}
            <div className="lg:col-span-7">
              <DonationWidget
                projects={projects}
                initialProjectSlug={projectParam}
              />
            </div>

            {/* Right Column: Stewardship, Workplace Giving & Governance */}
            <div className="space-y-6 lg:col-span-5">
              <Card className="border-slate-200 bg-white">
                <CardHeader>
                  <div className="flex items-center gap-2.5 text-[#16856A]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Financial Stewardship
                    </span>
                  </div>
                  <CardTitle className="mt-2 font-serif text-xl">
                    Accountable Program Giving
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-relaxed text-[#243746]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16856A]"
                      aria-hidden="true"
                    />
                    <p>
                      <strong>Direct Program Focus:</strong> 85% or more of project budgets are
                      allocated directly to educational infrastructure, classroom furnishings, and
                      student supplies.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16856A]"
                      aria-hidden="true"
                    />
                    <p>
                      <strong>Workplace Giving & Institutional Grants:</strong> We coordinate
                      directly with corporate matching programs, donor-advised funds, and
                      foundation grantmakers.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Scale
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16856A]"
                      aria-hidden="true"
                    />
                    <p>
                      <strong>Milestone Verification:</strong> Every initiative is tracked with
                      documented progress milestones and transparent financial reporting.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#D6A84B]/40 bg-[#102A43] text-white">
                <CardHeader>
                  <CardTitle className="font-serif text-lg text-[#D6A84B]">
                    Corporate & Donor Inquiries
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  <p>{organizationContent.taxStatusNotice}</p>
                  <p className="text-slate-300">
                    For workplace giving disbursements, institutional grants, or donor
                    documentation, please contact{" "}
                    <a
                      href={`mailto:${organizationContent.contact.email}`}
                      className="font-semibold text-[#D6A84B] underline"
                    >
                      {organizationContent.contact.email}
                    </a>
                    .
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
