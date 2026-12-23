import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Film, HeartHandshake } from "lucide-react";
import { TibebDivider } from "@/components/layout/brand-mark";
import { AmbientVideo } from "@/components/media/ambient-video";
import { projects } from "@/content/projects";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Survival Programs",
  description:
    "Explore Habesha Impact Fund’s three active programs in Ethiopia: feeding hungry people, rebuilding collapsing roofs for frail elders, and monthly food and rent support for vulnerable families.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-12 pb-14 md:pt-18 md:pb-16">
        <div className="container-wide">
          <p className="eyebrow">Three Urgent Survival Programs</p>
          <h1 className="mt-2.5 max-w-3xl">
            Food for the hungry, dry roofs for elders, and monthly rent aid.
          </h1>
          <p className="lead mt-4 max-w-xl">
            100% of every public dollar goes directly to urgent hunger relief, elder shelter repair,
            and keeping families off the street in Ethiopia.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {projects.map((project) => (
              <a
                key={project.slug}
                href={`#${project.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-stone-deep bg-canvas px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-gold"
              >
                <span className="text-gold-deep">{project.number}</span>
                <span>{project.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="container-wide divide-y divide-stone-deep">
        {projects.map((project, index) => (
          <section
            key={project.slug}
            id={project.slug}
            aria-labelledby={`heading-${project.slug}`}
            className="scroll-mt-24 py-14 md:py-20"
          >
            <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
              <div
                className={`min-w-0 lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                {project.video.loopSrc ? (
                  <AmbientVideo
                    src={project.video.loopSrc}
                    poster={project.heroPhoto.src}
                    alt={project.heroPhoto.alt}
                    badge={`${project.number} · ${project.pillar}`}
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
                <div className="mt-2.5 flex items-center justify-between gap-4 text-xs text-muted">
                  <span>{project.heroPhoto.caption}</span>
                  <Link
                    href={`/projects/${project.slug}#field-film`}
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-gold-deep hover:underline"
                  >
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    Watch ({project.video.duration})
                  </Link>
                </div>
              </div>

              <div
                className={`min-w-0 lg:col-span-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <p className="eyebrow">
                  {project.number} · {project.pillar}
                </p>
                <h2 id={`heading-${project.slug}`} className="mt-2">
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{project.summary}</p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {project.whatWeProvide.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-stone-deep/80 bg-alabaster px-3 py-2 text-xs font-medium text-ink-soft"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {project.impactTiers.map((tier) => (
                    <Link
                      key={tier.amount}
                      href={`/donate?project=${project.slug}&amount=${tier.amount}&frequency=${
                        tier.frequency === "monthly" ? "monthly" : project.recommendedFrequency
                      }`}
                      className="rounded-xl border border-stone-deep bg-canvas p-3 transition-colors hover:border-gold hover:bg-gold-tint"
                    >
                      <span className="block font-serif text-xl font-medium text-ink tabular-nums">
                        {formatCurrency(tier.amount)}
                        {tier.frequency === "monthly" ? (
                          <span className="font-sans text-xs font-normal text-muted">/mo</span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 block line-clamp-2 text-[0.68rem] leading-snug text-muted">
                        {tier.title}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={`/projects/${project.slug}`} className="btn-primary">
                    Details & Film
                    <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/donate?project=${project.slug}&frequency=${project.recommendedFrequency}`}
                    className="btn-secondary"
                  >
                    <HeartHandshake className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    Give Now
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="container-wide pb-14">
        <TibebDivider />
      </div>
    </>
  );
}
