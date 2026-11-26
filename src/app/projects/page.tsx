import type { Metadata } from "next";
import { Hero } from "@/components/shared/hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectGrid } from "@/components/projects/project-grid";
import { DonationCta } from "@/components/donations/donation-cta";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore Habesha Impact Fund's charitable initiatives in educational infrastructure, child support, and community development.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div>
      <Hero
        compact
        badgeText="Project Directory"
        headline="Charitable Initiatives & Programs"
        subheadline="Explore our structured charitable initiatives in Ethiopia. Filter by category or status to review program goals and budget allocations."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Browse Initiatives"
            title="Current Charitable Programs"
            description="Each initiative is structured around clear budget allocations, local community stewardship, and milestone-based reporting."
          />

          <ProjectGrid projects={projects} enableFiltering />

          <div className="pt-8">
            <DonationCta
              title="Interested in Partnering on a Project?"
              description="We welcome inquiries from educators, corporate giving programs, and philanthropic supporters who wish to collaborate on our educational and youth initiatives."
              primaryLabel="Support a Program"
              secondaryLabel="Contact Partnerships Team"
              secondaryHref="/contact?type=Partnership%20Inquiry"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
