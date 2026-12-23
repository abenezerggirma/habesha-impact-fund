import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  HandHeart,
  Home,
  ShieldCheck,
  Utensils,
} from "lucide-react";
import { FieldFilmsShowcase } from "@/components/home/field-films-showcase";
import { TibebDivider } from "@/components/layout/brand-mark";
import { AmbientVideo } from "@/components/media/ambient-video";
import { ProgramCard } from "@/components/projects/program-card";
import {
  boardCoveredExpenses,
  donorFundedWork,
  organization,
  stewardshipPillars,
} from "@/content/organization";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-stone-deep/80 bg-gradient-to-b from-alabaster via-canvas to-canvas pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <p className="eyebrow">U.S. 501(c)(3) Humanitarian Relief</p>
            <h1 className="mt-4">
              People in Ethiopia are struggling to eat once a day. Help them survive.
            </h1>
            <p className="lead mt-6 max-w-xl">
              Life in Ethiopia has become crushingly expensive. Soaring food and rent prices have
              left homeless people, frail elders, widowed mothers, and children fighting just to
              survive the day. 100% of your gift puts hot meals in front of the hungry, rebuilds
              collapsing elder roofs, and keeps families from ending up on the street.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/donate" className="btn-primary">
                Give 100% to Impact
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/projects" className="btn-secondary">
                Explore Our 3 Programs
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-stone-deep pt-7">
              <div>
                <dt className="text-xs font-medium text-muted">Public Gift Allocation</dt>
                <dd className="mt-1 font-serif text-2xl text-ink sm:text-3xl">100%</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Core Initiatives</dt>
                <dd className="mt-1 font-serif text-2xl text-ink sm:text-3xl">3 Pillars</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">U.S. Tax Status</dt>
                <dd className="mt-1 font-serif text-2xl text-ink sm:text-3xl">501(c)(3)</dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative">
              <AmbientVideo
                src="/media/videos/feeding-loop.mp4"
                poster="/media/photos/feeding-platters.jpg"
                alt="Freshly cooked platters of Ethiopian injera, lentil stews, and vegetables being prepared for community feeding"
                badge="Field Footage · Ethiopia"
                className="aspect-16/10 shadow-elevated"
              />

              {/* Secondary real field portrait card */}
              <div className="mt-4 grid grid-cols-12 items-center gap-4 rounded-2xl border border-stone-deep bg-canvas p-3.5 shadow-soft sm:-mt-10 sm:ml-8 sm:max-w-md sm:relative sm:z-10">
                <div className="col-span-4 overflow-hidden rounded-xl bg-stone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/media/photos/shelter-elder-portrait.jpg"
                    alt="An elderly Ethiopian woman in a white netela shawl inside her newly restored warm home"
                    className="aspect-4/3 h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-8">
                  <p className="text-[0.6875rem] font-semibold tracking-[0.1em] text-gold-deep uppercase">
                    100% Direct-to-Program Model
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">
                    Our Board covers overhead and platform fees privately so every donor dollar
                    serves people directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Urgent Survival Strip */}
      <section aria-label="Survival Priorities" className="border-b border-stone-deep/70 bg-alabaster">
        <div className="container-wide grid gap-6 py-10 md:grid-cols-3 md:gap-8">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
              <Utensils className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-deep uppercase">
                01 · Daily Hunger Relief
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink">Feed the Homeless & Poor</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Hot cooked meals and clean water for people who otherwise go all day without food.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
              <Home className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-deep uppercase">
                02 · Emergency Shelter
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink">Shelter Elders & the Poor</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Rebuilding caving roofs and mud walls so frail elders survive out of the rain and cold.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
              <HandHeart className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-deep uppercase">
                03 · Survival & Rent Support
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink">
                Sponsor Kids, Elders & Widowed Mothers
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Monthly food staples and rent support stopping families from falling onto the street.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Humanitarian Programs */}
      <section id="programs" aria-labelledby="programs-heading" className="py-20 md:py-28">
        <div className="container-wide">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Three Urgent Survival Programs</p>
              <h2 id="programs-heading" className="mt-3">
                Food today, a dry roof tonight, and monthly support to stay off the street.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              With prices soaring across Ethiopia, every gift goes 100% to urgent survival needs.
              Choose a specific program or give to Where Most Needed.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {projects.map((project) => (
              <ProgramCard key={project.slug} project={project} headingLevel="h3" />
            ))}
          </div>
        </div>
      </section>

      {/* Field Documentary Films Showcase */}
      <section
        aria-labelledby="field-films-heading"
        className="border-y border-stone-deep/80 bg-alabaster py-20 md:py-28"
      >
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">Real Footage from Ethiopia</p>
            <h2 id="field-films-heading" className="mt-3">
              See the hungry being fed, elder roofs rebuilt, and mothers fighting to keep their kids off the street.
            </h2>
            <p className="lead mt-4">
              Every video and photo on this site comes straight from the ground in Ethiopia—never
              stock photography. Select any of our three programs below to watch the field recording
              with audio.
            </p>
          </div>

          <div className="mt-12">
            <FieldFilmsShowcase projects={projects} />
          </div>
        </div>
      </section>

      {/* The 100% Direct-to-Impact Model */}
      <section aria-labelledby="hundred-percent-heading" className="py-20 md:py-28">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow">The 100% Promise</p>
            <h2 id="hundred-percent-heading" className="mt-3">
              Give $100, and $100 buys food, roofing, and rent in Ethiopia.
            </h2>
            <p className="lead mt-5">{organization.promiseSummary}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/transparency" className="btn-secondary">
                How We Handle Every Dollar
                <ArrowRight className="h-4 w-4 text-gold-deep" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="surface-card border-gold-light bg-gold-tint/55 p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-gold-deep ring-1 ring-gold-light">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  100% of Public Donations
                </span>
                <h3 className="mt-4 text-xl">Humanitarian Program Fund</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Every dollar contributed by individual and corporate donors is restricted to field
                  programs:
                </p>
                <ul className="mt-5 grid gap-3 text-sm text-ink-soft">
                  {donorFundedWork.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card bg-alabaster/80 p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink-soft ring-1 ring-stone-deep">
                  Privately Funded by Our Board
                </span>
                <h3 className="mt-4 text-xl">Operations & Compliance Fund</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Our Board of Directors covers institutional expenses from separate private
                  contributions:
                </p>
                <ul className="mt-5 grid gap-3 text-sm text-ink-soft">
                  {boardCoveredExpenses.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-wide">
        <TibebDivider />
      </div>

      {/* Institutional Accountability & Corporate Matching */}
      <section aria-labelledby="stewardship-heading" className="py-20 md:py-28">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">Institutional Governance</p>
            <h2 id="stewardship-heading" className="mt-3">
              Structured accountability from U.S. gift to local impact.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stewardshipPillars.map((pillar) => (
              <div key={pillar.number} className="surface-card flex flex-col p-7">
                <span className="font-serif text-3xl text-gold">{pillar.number}</span>
                <h3 className="mt-4 text-xl">{pillar.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{pillar.summary}</p>
                <p className="mt-5 border-t border-stone-deep/80 pt-3.5 text-xs font-semibold text-gold-deep">
                  {pillar.tag}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-stone-deep bg-alabaster p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <span className=" hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold-light bg-gold-tint text-gold-deep sm:inline-flex">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl">Workplace Giving & Corporate Matching (Benevity)</h3>
                <p className="mt-1 max-w-2xl text-sm text-muted">
                  Double your impact through your employer’s matching gift portal. As an approved
                  U.S. 501(c)(3) public charity, we provide official IRS determination documentation
                  and direct banking details for corporate grants and matching programs.
                </p>
              </div>
            </div>
            <Link href="/donate#corporate-matching" className="btn-secondary shrink-0">
              Corporate Giving Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
