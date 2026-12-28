import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { DotDivider } from "@/components/layout/brand-mark";
import { AmbientVideo } from "@/components/media/ambient-video";
import { MoreToCome } from "@/components/projects/more-to-come";
import { siteConfig } from "@/config/site";
import { projects, TIER_PERIOD } from "@/content/projects";
import { cn, formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Sponsor a child or an elder, help repair a home, help someone eat, or help a mother start a small business in Ethiopia.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-12 pb-14 md:pt-18 md:pb-16">
        <div className="container-wide">
          <h1 className="max-w-3xl">Current projects</h1>
          <p className="mt-3 font-serif text-xl text-gold-deep md:text-2xl">{siteConfig.tagline}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/donate" className="btn-primary !min-h-15 !px-8 !text-lg">
              Donate to General Fund
              <ArrowUpRight className="h-5 w-5 text-gold-light" aria-hidden="true" />
            </Link>
            <a href="#causes" className="btn-secondary !min-h-15 !px-8 !text-lg">
              Browse causes
              <ArrowDown className="h-5 w-5 text-gold-deep" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <div
        id="causes"
        className="container-wide scroll-mt-16 divide-y divide-stone-deep md:scroll-mt-20"
      >
        {projects.map((project, index) => (
          <section
            key={project.slug}
            id={project.slug}
            aria-labelledby={`heading-${project.slug}`}
            className="scroll-mt-24 py-14 md:py-20"
          >
            <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
              <div className={`min-w-0 lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                {project.video?.loopSrc ? (
                  <AmbientVideo
                    src={project.video.loopSrc}
                    poster={project.heroPhoto.src}
                    alt={project.heroPhoto.alt}
                    className="aspect-16/10 shadow-soft"
                  />
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-stone-deep bg-stone shadow-soft">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.heroPhoto.src}
                      alt={project.heroPhoto.alt}
                      className="aspect-16/10 h-full w-full object-cover"
                    />
                  </div>
                )}
                {project.video ? (
                  <Link
                    href={`/projects/${project.slug}#film`}
                    aria-label={`Watch: ${project.title} (${project.video.duration})`}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
                  >
                    <Play className="h-3.5 w-3.5 fill-current text-gold" aria-hidden="true" />
                    Watch ({project.video.duration})
                  </Link>
                ) : null}
              </div>

              <div className={`min-w-0 lg:col-span-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="text-sm font-semibold text-gold-deep">{project.pillar}</p>
                <h2 id={`heading-${project.slug}`} className="mt-2">
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{project.summary}</p>

                <div
                  className={cn(
                    "mt-5 grid gap-2.5",
                    project.impactTiers.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
                  )}
                >
                  {project.impactTiers.map((tier) => (
                    <Link
                      key={tier.amount}
                      href={`/donate/give?project=${project.slug}&amount=${tier.amount}&frequency=${
                        tier.frequency === "either" ? project.recommendedFrequency : tier.frequency
                      }`}
                      className="flex items-center gap-3 rounded-xl border border-stone-deep bg-canvas p-3 transition-colors hover:border-gold hover:bg-gold-tint sm:block"
                    >
                      <span className="w-18 shrink-0 font-serif text-xl leading-tight font-medium text-ink tabular-nums sm:block sm:w-auto">
                        {formatCurrency(tier.amount)}
                        <span className="block font-sans text-sm font-normal text-muted sm:inline">
                          {TIER_PERIOD[tier.frequency]}
                        </span>
                      </span>
                      <span className="block text-[0.9375rem] leading-snug text-muted sm:mt-0.5 sm:text-sm">
                        {tier.title}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/donate/give?project=${project.slug}&frequency=${project.recommendedFrequency}`}
                    aria-label={`Donate: ${project.title}`}
                    className="btn-primary"
                  >
                    Donate
                  </Link>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View story: ${project.title}`}
                    className="btn-secondary"
                  >
                    View story
                    <ArrowRight className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="container-wide pb-14">
        <MoreToCome headingLevel="h2" className="mb-14" />
        <DotDivider />
      </div>
    </>
  );
}
