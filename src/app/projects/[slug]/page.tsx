import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { GiftForm } from "@/components/donations/gift-form";
import { TibebDivider } from "@/components/layout/brand-mark";
import { DocumentaryPlayer } from "@/components/media/documentary-player";
import { ProgramCard } from "@/components/projects/program-card";
import { VisualProcessTrack } from "@/components/projects/visual-process-track";
import { ShareProgramButton } from "@/components/shared/share-program-button";
import { getProject, projects } from "@/content/projects";
import { formatCurrency } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Habesha Impact Fund`,
      description: project.summary,
      images: [{ url: project.heroPhoto.src, alt: project.heroPhoto.alt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const siblingProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <>
      {/* Top Program Header */}
      <section className="border-b border-stone-deep/80 bg-alabaster pt-9 pb-12 md:pt-13 md:pb-16">
        <div className="container-wide">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted uppercase transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
              All Programs
            </Link>
            <ShareProgramButton title={project.title} slug={project.slug} />
          </div>

          <div className="mt-6 max-w-2xl">
            <p className="eyebrow">
              {project.number} · {project.pillar}
            </p>
            <h1 className="mt-2.5">{project.title}</h1>
            <p className="lead mt-4">{project.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.beneficiaries.map((group) => (
                <span
                  key={group}
                  className="rounded-full border border-stone-deep bg-canvas px-3 py-1 text-xs font-medium text-ink-soft"
                >
                  {group}
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-light bg-gold-tint px-3 py-1 text-xs font-semibold text-gold-deep">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                100% Direct Aid
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Program Donation Suite */}
      <section className="py-12 md:py-18">
        <div className="container-wide grid items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 grid gap-11 lg:col-span-7">
            {/* Field Documentary Player */}
            <div id="field-film" className="scroll-mt-24">
              <DocumentaryPlayer video={project.video} />
            </div>

            {/* Concise Reality + Visual Provision Chips */}
            <div>
              <p className="eyebrow">On the Ground</p>
              <h2 className="mt-2 !text-2xl sm:!text-3xl">{project.needHeading}</h2>
              <div className="mt-3 grid gap-2.5 text-sm leading-relaxed text-ink-soft">
                {project.needParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {project.whatWeProvide.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-stone-deep bg-alabaster px-3.5 py-3 text-xs font-medium text-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual 4-Step Field Process Diagram */}
            <div>
              <p className="eyebrow">Field Process</p>
              <h2 className="mt-2 mb-4 !text-2xl">How It Works Step by Step</h2>
              <VisualProcessTrack slug={project.slug} steps={project.deliverySteps} />
            </div>

            {/* Before & After Shelter Transformation (if applicable) */}
            {project.beforeAfter ? (
              <div className="rounded-2xl border border-stone-deep bg-alabaster p-5 sm:p-7">
                <p className="eyebrow">Before & After Proof</p>
                <h2 className="mt-2 !text-2xl">{project.beforeAfter.heading}</h2>
                <p className="mt-1.5 text-xs text-muted">{project.beforeAfter.summary}</p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <figure className="overflow-hidden rounded-xl border border-stone-deep bg-canvas">
                    <div className="relative aspect-4/5 overflow-hidden bg-stone">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.beforeAfter.before.src}
                        alt={project.beforeAfter.before.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                        {project.beforeAfter.before.label}
                      </span>
                    </div>
                    <figcaption className="p-3 text-xs text-muted">
                      {project.beforeAfter.before.caption}
                    </figcaption>
                  </figure>

                  <figure className="overflow-hidden rounded-xl border border-gold-light bg-canvas">
                    <div className="relative aspect-4/5 overflow-hidden bg-stone">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.beforeAfter.afterExterior.src}
                        alt={project.beforeAfter.afterExterior.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-white uppercase shadow-sm">
                        {project.beforeAfter.afterExterior.label}
                      </span>
                    </div>
                    <figcaption className="p-3 text-xs text-ink-soft">
                      {project.beforeAfter.afterExterior.caption}
                    </figcaption>
                  </figure>
                </div>

                <figure className="mt-4 overflow-hidden rounded-xl border border-gold-light bg-canvas">
                  <div className="relative aspect-16/9 overflow-hidden bg-stone">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.beforeAfter.afterInterior.src}
                      alt={project.beforeAfter.afterInterior.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-gold px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-white uppercase shadow-sm">
                      {project.beforeAfter.afterInterior.label}
                    </span>
                  </div>
                  <figcaption className="p-3 text-xs text-ink-soft">
                    {project.beforeAfter.afterInterior.caption}
                  </figcaption>
                </figure>
              </div>
            ) : null}

            {/* Impact Tiers */}
            <div>
              <p className="eyebrow">What Your Gift Buys</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {project.impactTiers.map((tier) => (
                  <div
                    key={tier.amount}
                    className="rounded-2xl border border-stone-deep bg-alabaster/70 p-4"
                  >
                    <p className="font-serif text-2xl text-ink tabular-nums">
                      {formatCurrency(tier.amount)}
                      {tier.frequency === "monthly" ? (
                        <span className="font-sans text-xs font-medium text-gold-deep"> / mo</span>
                      ) : null}
                    </p>
                    <h3 className="mt-1 !font-sans text-sm font-semibold">{tier.title}</h3>
                    <p className="mt-0.5 text-xs text-muted">{tier.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Field Photo Gallery */}
            <div>
              <p className="eyebrow">Field Photos</p>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-2xl border border-stone-deep bg-canvas"
                  >
                    <div className="aspect-16/10 overflow-hidden bg-stone">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {photo.caption ? (
                      <figcaption className="p-3 text-xs text-muted">{photo.caption}</figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Giving Card */}
          <aside
            aria-label={`Donate to ${project.title}`}
            className="surface-card min-w-0 p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
          >
            <p className="eyebrow">100% Direct Gift</p>
            <h2 className="mt-2 !text-2xl">Support {project.shortTitle}</h2>
            <p className="mt-1.5 text-xs text-muted">
              Board covers all fees—100% goes to survival aid in Ethiopia.
            </p>
            <div className="mt-5">
              <GiftForm
                projects={projects}
                initialProject={project.slug}
                initialFrequency={project.recommendedFrequency}
                lockedProject
              />
            </div>
          </aside>
        </div>
      </section>

      <div className="container-wide">
        <TibebDivider />
      </div>

      {/* Sibling Programs */}
      <section aria-labelledby="other-programs-heading" className="py-14 md:py-20">
        <div className="container-wide">
          <p className="eyebrow">Other Survival Programs</p>
          <h2 id="other-programs-heading" className="mt-2 !text-2xl">
            Explore Our Other Programs
          </h2>
          <div className="mt-7 grid gap-7 md:grid-cols-2">
            {siblingProjects.map((sibling) => (
              <ProgramCard key={sibling.slug} project={sibling} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
