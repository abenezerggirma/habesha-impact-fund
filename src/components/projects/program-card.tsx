import Link from "next/link";
import { ArrowRight, Film, HeartHandshake } from "lucide-react";
import type { Project } from "@/types";

interface ProgramCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
}

export function ProgramCard({ project, headingLevel = "h3" }: ProgramCardProps) {
  const Heading = headingLevel;

  return (
    <article className="surface-card group flex flex-col overflow-hidden transition-all duration-300 hover:border-gold/60 hover:shadow-elevated">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-16/10 overflow-hidden bg-stone"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.heroPhoto.src}
          alt={project.heroPhoto.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent"
        />
        <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink/70 px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-white uppercase backdrop-blur-md">
            <span className="text-gold-light">{project.number}</span>
            <span>·</span>
            <span>{project.pillar}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-ink/70 px-2.5 py-1 text-[0.7rem] font-medium text-white backdrop-blur-md">
            <Film className="h-3 w-3 text-gold-light" aria-hidden="true" />
            {project.video.duration}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap gap-1.5">
          {project.beneficiaries.map((group) => (
            <span
              key={group}
              className="rounded-full bg-alabaster px-2.5 py-0.5 text-[0.7rem] font-medium text-muted ring-1 ring-stone-deep/80"
            >
              {group}
            </span>
          ))}
        </div>

        <Heading className="mt-3.5 text-2xl leading-snug">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors group-hover:text-gold-deep"
          >
            {project.title}
          </Link>
        </Heading>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-5 rounded-xl border border-stone-deep/70 bg-alabaster px-3.5 py-2.5 text-xs text-ink-soft">
          <span className="font-semibold text-gold-deep">Focus: </span>
          {project.tagline}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-deep/70 pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
          >
            Explore & Watch Film
            <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
          </Link>
          <Link
            href={`/donate?project=${project.slug}&frequency=${project.recommendedFrequency}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-light bg-gold-tint px-3.5 py-1.5 text-xs font-semibold text-gold-deep transition-colors hover:border-gold hover:bg-gold hover:text-white"
          >
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
            Support
          </Link>
        </div>
      </div>
    </article>
  );
}
