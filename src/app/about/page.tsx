import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, EyeOff, Globe2, Scale, Users } from "lucide-react";
import { TibebDivider } from "@/components/layout/brand-mark";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "Habesha Impact Fund is a U.S. 501(c)(3) public charity delivering 100% of public gifts to feed the hungry, shelter elders, and keep families off the street in Ethiopia.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Scale,
    title: "Board Pays Overhead",
    body: "Board members privately fund fees and filings so 100% of public gifts reach people in need.",
  },
  {
    icon: Globe2,
    title: "Local Ethiopian Teams",
    body: "Registered local partners buy food, roofing, and rent directly—zero foreign overhead.",
  },
  {
    icon: Users,
    title: "Focused on Survival",
    body: "Hot meals today, dry roofs for elders, and monthly food + rent before eviction hits.",
  },
  {
    icon: EyeOff,
    title: "Real Footage, Private Faces",
    body: "100% real field video—blurring faces whenever needed to protect kids and mothers.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-12 pb-16 md:pt-18 md:pb-20">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="eyebrow">About Habesha Impact Fund</p>
            <h1 className="mt-2.5">
              Built to get 100% of your help to people fighting to survive in Ethiopia.
            </h1>
            <p className="lead mt-4">
              Soaring prices have left thousands struggling to eat once a day. As a U.S. 501(c)(3)
              nonprofit, we send every public dollar straight to food, shelter, and rent.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn-primary">
                See Our 3 Programs
                <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/transparency" className="btn-secondary">
                See How It Works
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="grid grid-cols-12 gap-3.5">
              <figure className="col-span-7 overflow-hidden rounded-2xl border border-stone-deep bg-canvas shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/photos/feeding-sharing.jpg"
                  alt="Hands breaking injera and sharing a freshly prepared meal in Ethiopia"
                  className="aspect-4/3 h-full w-full object-cover"
                />
              </figure>
              <figure className="col-span-5 overflow-hidden rounded-2xl border border-gold-light bg-canvas shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/photos/shelter-elder-portrait.jpg"
                  alt="An elderly Ethiopian mother inside her repaired home"
                  className="aspect-4/3 h-full w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section aria-labelledby="principles-heading" className="py-14 md:py-20">
        <div className="container-wide">
          <p className="eyebrow">How We Operate</p>
          <h2 id="principles-heading" className="mt-2">
            Zero wasted overhead. Direct survival aid.
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="surface-card p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 !font-sans text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Pillars Summary */}
      <section
        aria-labelledby="focus-areas-heading"
        className="border-y border-stone-deep/80 bg-alabaster py-14 md:py-20"
      >
        <div className="container-wide">
          <p className="eyebrow">Three Survival Priorities</p>
          <h2 id="focus-areas-heading" className="mt-2">
            Where your gift goes.
          </h2>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.slug} className="surface-card flex flex-col p-6">
                <span className="text-xs font-semibold tracking-wider text-gold-deep uppercase">
                  {project.number} · {project.pillar}
                </span>
                <h3 className="mt-2 text-xl">{project.title}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{project.summary}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-gold-deep"
                >
                  Watch field video
                  <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Ethiopian NGO Partnership Callout */}
      <section aria-labelledby="partner-cta-heading" className="py-14 md:py-20">
        <div className="container-wide">
          <div className="surface-card flex flex-col items-start justify-between gap-6 bg-gold-tint/45 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="eyebrow">Ethiopian Nonprofits</p>
              <h2 id="partner-cta-heading" className="mt-1.5 !text-2xl">
                Lead a registered humanitarian NGO in Ethiopia?
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Share your registration and local feeding, shelter, or family relief work.
              </p>
            </div>
            <Link
              href="/contact?type=Ethiopian+Nonprofit+Partnership"
              className="btn-primary shrink-0"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14">
            <TibebDivider />
          </div>
        </div>
      </section>
    </>
  );
}
