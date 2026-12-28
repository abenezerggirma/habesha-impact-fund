import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { AmbientVideo } from "@/components/media/ambient-video";
import type { Project } from "@/types";

interface ProgramCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
  /** With this, the card is only the film and this title, as on the homepage. */
  titleOnly?: string;
}

export function ProgramCard({ project, headingLevel = "h3", titleOnly }: ProgramCardProps) {
  const Heading = headingLevel;

  return (
    <article className="surface-card group flex flex-col overflow-hidden transition-all duration-300 hover:border-gold/60 hover:shadow-elevated">
      <div className="relative aspect-16/10 overflow-hidden bg-stone">
        {project.video?.loopSrc ? (
          <AmbientVideo
            src={project.video.loopSrc}
            poster={project.heroPhoto.src}
            alt={project.heroPhoto.alt}
            className="h-full rounded-none border-0"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.heroPhoto.src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
        {/* Covers the clip, so a tap anywhere but the pause button opens the film. */}
        <Link
          href={`/projects/${project.slug}${project.video ? "#film" : ""}`}
          aria-label={
            project.video ? `Watch: ${project.title} (${project.video.duration})` : project.title
          }
          className="absolute inset-0"
        >
          {project.video ? (
            <span className="absolute bottom-3.5 left-3.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink/80 px-4 text-sm font-medium text-white">
              <Play className="h-3.5 w-3.5 fill-current text-gold-light" aria-hidden="true" />
              Watch ({project.video.duration})
            </span>
          ) : null}
        </Link>
      </div>

      <div className="flex flex-1 flex-col p-6">
        {titleOnly ? null : (
          <p className="mb-1.5 text-sm font-semibold text-gold-deep">{project.pillar}</p>
        )}
        <Heading className="text-2xl leading-snug">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors group-hover:text-gold-deep"
          >
            {titleOnly ?? project.title}
          </Link>
        </Heading>

        {titleOnly ? null : (
          <>
            <p className="mt-2 text-base leading-relaxed text-muted">{project.summary}</p>
            <p className="mt-3 flex-1 text-base leading-snug font-medium text-ink">
              100% of your tax-deductible gift goes to the work in Ethiopia.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/donate/give?project=${project.slug}&frequency=${project.recommendedFrequency}`}
                aria-label={`Donate: ${project.title}`}
                className="btn-primary !min-h-11 !px-6 !py-2"
              >
                Donate
              </Link>
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`View story: ${project.title}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
              >
                View story
                <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
