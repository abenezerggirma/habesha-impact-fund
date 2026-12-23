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
      <section className="relative overflow-hidden bg-gradient-to-b from-alabaster via-canvas to-canvas pt-10 pb-16 md:pt-16 md:pb-22">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="eyebrow">Urgent Relief in Ethiopia · 100% Direct Impact</p>
            <h1 className="mt-4">
              Families in Ethiopia are on the brink. Be their lifeline.
            </h1>
            <p className="lead mt-5 max-w-lg">
              Runaway prices have put even one meal a day out of reach. 100% of your gift delivers
              hot food, safe elder roofs, and emergency rent.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/donate" className="btn-primary">
                Send Lifesaving Aid
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/projects" className="btn-secondary">
                See the 3 Crises
              </Link>
            </div>

            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-stone-deep pt-6">
              <div>
                <dt className="text-xs font-medium text-muted">Reaches the Ground</dt>
                <dd className="mt-0.5 font-serif text-2xl text-ink sm:text-3xl">100%</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Taken for Overhead</dt>
                <dd className="mt-0.5 font-serif text-2xl text-ink sm:text-3xl">$0</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">U.S. Tax-Deductible</dt>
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
                badge="Frontline Footage · Ethiopia"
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
                    The 100% Promise
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-ink-soft">
                    Our Board pays every fee privately—100% of your gift saves lives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Contrast Crisis Severity Band */}
      <section aria-label="The Crisis in Ethiopia" className="bg-ink py-10 text-white md:py-12">
        <div className="container-wide grid gap-7 md:grid-cols-3 md:divide-x md:divide-white/15 md:gap-0">
          <div className="md:pr-8">
            <p className="text-[0.68rem] font-bold tracking-[0.14em] text-gold-light uppercase">
              The Hunger Crisis
            </p>
            <p className="mt-1.5 font-serif text-2xl text-white">1 Meal — Or Nothing</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              Soaring food costs force hungry elders and children through entire days on an empty
              stomach.
            </p>
          </div>

          <div className="md:px-8">
            <p className="text-[0.68rem] font-bold tracking-[0.14em] text-gold-light uppercase">
              The Shelter Crisis
            </p>
            <p className="mt-1.5 font-serif text-2xl text-white">Roofs Caving In</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              Frail seniors sleep under leaking tarps on flooded dirt floors, unable to buy tin or
              cement.
            </p>
          </div>

          <div className="md:pl-8">
            <p className="text-[0.68rem] font-bold tracking-[0.14em] text-gold-light uppercase">
              The Eviction Crisis
            </p>
            <p className="mt-1.5 font-serif text-2xl text-white">One Missed Rent Away</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">
              Widowed mothers face a brutal choice every month: feed their kids today, or end up on
              the street.
            </p>
          </div>
        </div>
      </section>

      {/* Three Core Humanitarian Programs */}
      <section id="programs" aria-labelledby="programs-heading" className="py-16 md:py-24">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Where Lives Are on the Line</p>
              <h2 id="programs-heading" className="mt-2">
                Three urgent crises. Three ways your gift saves lives.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              100% of every dollar goes straight to the front lines in Ethiopia.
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
          <div className="mb-9 max-w-2xl">
            <p className="eyebrow">The 100% Promise</p>
            <h2 id="process-heading" className="mt-2">
              100% of your money fights hunger and homelessness. Not overhead.
            </h2>
            <p className="mt-2 text-sm text-muted">
              Tap a crisis below to see exactly where every dollar goes—and how we prove it.
            </p>
          </div>

          <ImpactProcessFlow />
        </div>
      </section>

      {/* Field Documentary Films Showcase */}
      <section aria-labelledby="field-films-heading" className="py-16 md:py-24">
        <div className="container-wide">
          <div className="max-w-xl">
            <p className="eyebrow">Proof From the Front Lines</p>
            <h2 id="field-films-heading" className="mt-2">
              Don’t just take our word for it. See the reality on the ground.
            </h2>
            <p className="mt-2 text-sm text-muted">
              Unfiltered field footage from Ethiopia—never stock video. Click to watch with audio.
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
                <h3 className="text-lg">Double Your Lifeline Through Employer Matching</h3>
                <p className="mt-0.5 text-xs text-muted">
                  Match your U.S. 501(c)(3) gift dollar-for-dollar via Benevity and workplace
                  portals.
                </p>
              </div>
            </div>
            <Link
              href="/donate#corporate-matching"
              className="btn-secondary !min-h-10 !px-5 !text-xs shrink-0"
            >
              Match Your Gift
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
