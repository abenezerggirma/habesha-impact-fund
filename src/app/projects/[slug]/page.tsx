import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { GiftForm } from "@/components/donations/gift-form";
import { DotDivider } from "@/components/layout/brand-mark";
import { DocumentaryPlayer } from "@/components/media/documentary-player";
import { ProgramCard } from "@/components/projects/program-card";
import { VisualProcessTrack } from "@/components/projects/visual-process-track";
import { ShareProgramButton } from "@/components/shared/share-program-button";
import { getProject, projects } from "@/content/projects";
import { recentGifts, stripeKey } from "@/lib/donations/stripe";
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
      title: `${project.title} | Habesha Impact`,
      description: project.summary,
      images: [{ url: project.heroPhoto.src, alt: project.heroPhoto.alt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const gifts = await recentGifts(project.slug);
  const siblingProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <>
      {/* Top Program Header */}
      <section className="border-b border-stone-deep/80 bg-alabaster pt-9 pb-12 md:pt-13 md:pb-16">
        <div className="container-wide">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
              All programs
            </Link>
            <ShareProgramButton title={project.title} slug={project.slug} />
          </div>

          <div className="mt-6 max-w-2xl">
            <p className="font-semibold text-gold-deep">{project.pillar}</p>
            <h1 className="mt-2">{project.title}</h1>
            <p className="lead mt-4">{project.summary}</p>
          </div>
        </div>
      </section>

      {/* On a phone the giving form (order-1) comes before the detail (order-2). */}
      <section className="py-12 md:py-18">
        <div className="container-wide grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-12">
          <div className="contents lg:col-span-7 lg:grid lg:min-w-0 lg:gap-11">
            <div id="film" className="scroll-mt-24">
              {project.video ? (
                <DocumentaryPlayer video={project.video} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.heroPhoto.src}
                  alt={project.heroPhoto.alt}
                  className="aspect-16/9 w-full rounded-2xl border border-stone-deep object-cover"
                />
              )}
            </div>

            <div>
              <h2 className="!text-2xl sm:!text-3xl">{project.needHeading}</h2>
              <div className="mt-3 grid gap-2.5 text-base leading-relaxed text-ink-soft">
                {project.needParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            {gifts.length ? (
              <div className="order-2 lg:order-none">
                <h2 className="!text-2xl sm:!text-3xl">Recent gifts</h2>
                <ul className="mt-4 divide-y divide-stone-deep rounded-2xl border border-stone-deep bg-alabaster/70 px-4 sm:px-5">
                  {gifts.map((gift) => (
                    <li key={gift.id} className="flex items-baseline justify-between gap-4 py-3.5">
                      <span className="min-w-0 font-semibold break-words text-ink">
                        {gift.name}
                      </span>
                      <span className="shrink-0 text-ink-soft tabular-nums">
                        {formatCurrency(gift.amount)}
                        {gift.monthly ? " a month" : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="order-2 lg:order-none">
              <h2 className="mb-4 !text-2xl sm:!text-3xl">How your gift will help</h2>
              <VisualProcessTrack slug={project.slug} steps={project.deliverySteps} />
            </div>

            {project.gallery.length ? (
              <div
                role="region"
                aria-label="Photos"
                tabIndex={0}
                className="order-2 -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:p-0 lg:order-none"
              >
                {project.gallery.map((photo) => (
                  <figure
                    key={photo.src}
                    className="w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-stone-deep bg-canvas sm:w-auto"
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
                  </figure>
                ))}
              </div>
            ) : null}
          </div>

          {/* Sticky Giving Card */}
          <aside
            aria-label={`Donate to ${project.title}`}
            className="surface-card order-1 min-w-0 p-5 sm:p-8 lg:sticky lg:top-28 lg:order-none lg:col-span-5"
          >
            <GiftForm
              projects={projects}
              initialProject={project.slug}
              initialFrequency={project.recommendedFrequency}
              lockedProject
              canPayOnline={Boolean(stripeKey())}
            />
          </aside>
        </div>
      </section>

      <div className="container-wide">
        <DotDivider />
      </div>

      {/* Sibling Programs */}
      <section aria-labelledby="other-programs-heading" className="py-14 md:py-20">
        <div className="container-wide">
          <h2 id="other-programs-heading" className="!text-2xl sm:!text-3xl">
            Other ways to help
          </h2>
          <div className="-mx-5 mt-7 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:p-0">
            {siblingProjects.map((sibling) => (
              <div key={sibling.slug} className="grid w-[84%] shrink-0 snap-start md:w-auto">
                <ProgramCard project={sibling} headingLevel="h3" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
