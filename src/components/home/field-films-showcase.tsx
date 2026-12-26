"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Film } from "lucide-react";
import { DocumentaryPlayer } from "@/components/media/documentary-player";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function FieldFilmsShowcase({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = React.useState<string>(projects[0]?.slug ?? "");
  const activeProject = projects.find((p) => p.slug === activeSlug) ?? projects[0]!;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="grid gap-3 lg:col-span-5">
        {projects.map((project) => {
          const isSelected = project.slug === activeProject.slug;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActiveSlug(project.slug)}
              aria-pressed={isSelected}
              className={cn(
                "flex cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all",
                isSelected
                  ? "border-gold bg-canvas shadow-soft"
                  : "border-stone-deep/80 bg-canvas/60 hover:border-gold/50 hover:bg-canvas"
              )}
            >
              <div className="flex w-full items-center justify-between gap-2 text-xs font-semibold tracking-wider uppercase">
                <span className={isSelected ? "text-gold-deep" : "text-muted"}>
                  {project.number} · {project.pillar}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-alabaster px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-soft ring-1 ring-stone-deep">
                  <Film className="h-3 w-3 text-gold" aria-hidden="true" />
                  {project.video?.duration}
                </span>
              </div>
              <p className="mt-2 font-serif text-xl text-ink">{project.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{project.video?.title}</p>
            </button>
          );
        })}

        <div className="pt-2">
          <Link
            href={`/projects/${activeProject.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
          >
            Read full program brief for {activeProject.shortTitle}
            <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="lg:col-span-7">
        {activeProject.video ? (
          <DocumentaryPlayer key={activeProject.slug} video={activeProject.video} />
        ) : null}
      </div>
    </div>
  );
}
