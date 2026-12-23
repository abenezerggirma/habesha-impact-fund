import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import { FieldFilmsShowcase } from "@/components/home/field-films-showcase";
import { ImpactProcessFlow } from "@/components/home/impact-process-flow";
import { TibebDivider } from "@/components/layout/brand-mark";
import { AmbientVideo } from "@/components/media/ambient-video";
import { ProgramCard } from "@/components/projects/program-card";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-stone-deep/80 bg-gradient-to-b from-alabaster via-canvas to-canvas pt-10 pb-16 md:pt-16 md:pb-22">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="eyebrow">U.S. 501(c)(3) Humanitarian Relief</p>
            <h1 className="mt-4">
              People in Ethiopia are struggling to eat once a day. Help them survive.
            </h1>
            <p className="lead mt-5 max-w-lg">
              Food and rent have soared out of reach. 100% of your gift funds hot meals, dry elder
              roofs, and monthly survival aid.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/donate" className="btn-primary">
                Give 100% to Survival
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/projects" className="btn-secondary">
                See Our 3 Programs
              </Link>
            </div>

            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-stone-deep pt-6">
              <div>
                <dt className="text-xs font-medium text-muted">Direct Aid</dt>
                <dd className="mt-0.5 font-serif text-2xl text-ink sm:text-3xl">100%</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Survival Focus</dt>
                <dd className="mt-0.5 font-serif text-2xl text-ink sm:text-3xl">3 Programs</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Tax Status</dt>
                <dd className="mt-0.5 font-serif text-2xl text-ink sm:text-3xl">501(c)(3)</dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative">
              <AmbientVideo
                src="/media/videos/feeding-loop.mp4"
                poster="/media/photos/feeding-platters.jpg"
                alt="Freshly cooked platters of Ethiopian injera, lentil stews, and vegetables"
                badge="Field Footage · Ethiopia"
                className="aspect-16/10 shadow-elevated"
              />

              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-stone-deep bg-canvas p-3 shadow-soft sm:relative sm:z-10 sm:-mt-9 sm:ml-8 sm:max-w-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/photos/shelter-elder-portrait.jpg"
                  alt="Elderly Ethiopian woman inside her repaired home"
                  className="h-14 w-18 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <p className="text-[0.68rem] font-bold tracking-wider text-gold-deep uppercase">
                    Zero Overhead Taken
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-ink-soft">
                    Our Board pays all fees privately—every donor dollar reaches the ground.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Humanitarian Programs */}
      <section id="programs" aria-labelledby="programs-heading" className="py-16 md:py-24">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Three Survival Programs</p>
              <h2 id="programs-heading" className="mt-2">
                Food today, a dry roof tonight, and monthly rent aid.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              Pick a program below or give to Where Most Needed.
            </p>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {projects.map((project) => (
              <ProgramCard key={project.slug} project={project} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Visual Process Flow */}
      <section
        id="how-it-works"
        aria-labelledby="process-heading"
        className="border-y border-stone-deep/80 bg-alabaster py-16 md:py-24"
      >
        <div className="container-wide">
          <div className="mb-9 max-w-xl">
            <p className="eyebrow">How the Process Works</p>
            <h2 id="process-heading" className="mt-2">
              Follow every dollar from your hand to Ethiopia.
            </h2>
            <p className="mt-2 text-sm text-muted">
              Tap a program or gift amount below to trace how 100% reaches people in need.
            </p>
          </div>

          <ImpactProcessFlow />
        </div>
      </section>

      {/* Field Documentary Films Showcase */}
      <section aria-labelledby="field-films-heading" className="py-16 md:py-24">
        <div className="container-wide">
          <div className="max-w-xl">
            <p className="eyebrow">Real Footage from Ethiopia</p>
            <h2 id="field-films-heading" className="mt-2">
              Watch the work on the ground.
            </h2>
            <p className="mt-2 text-sm text-muted">
              Real field recordings—never stock video. Select any program to watch with audio.
            </p>
          </div>

          <div className="mt-9">
            <FieldFilmsShowcase projects={projects} />
          </div>

          <div className="mt-14">
            <TibebDivider />
          </div>

          {/* Sleek Corporate Matching Strip */}
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-stone-deep bg-alabaster p-6 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep sm:inline-flex">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg">Workplace Matching & Benevity</h3>
                <p className="mt-0.5 text-xs text-muted">
                  Double your gift through your employer’s U.S. 501(c)(3) matching portal.
                </p>
              </div>
            </div>
            <Link href="/donate#corporate-matching" className="btn-secondary !min-h-10 !px-5 !text-xs shrink-0">
              Corporate Matching
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
