import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, EyeOff, Globe2, Scale, Users } from "lucide-react";
import { TibebDivider } from "@/components/layout/brand-mark";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "About & Governance",
  description:
    "Learn about Habesha Impact Fund—a U.S.-founded 501(c)(3) public charity partnering with registered local organizations in Ethiopia to feed the hungry, shelter elders, and prevent family homelessness.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Scale,
    title: "Independent Board & 100% Model",
    body: "Habesha Impact Fund is governed by an independent U.S. Board of Directors. Board members privately cover administrative and platform costs so 100% of public donations go directly to food, shelter, and survival aid.",
  },
  {
    icon: Globe2,
    title: "Registered Local Partners on the Ground",
    body: "Survival aid has to reach hungry people fast without being eaten up by foreign overhead. We fund legally registered Ethiopian nonprofit teams working directly inside the neighborhoods hit hardest by rising prices.",
  },
  {
    icon: Users,
    title: "Focused on Basic Human Survival",
    body: "Hunger, caving roofs, and eviction are all driven by the same crushing cost of living. Our three programs feed people who struggle to eat once a day, rebuild roofs over frail elders, and pay monthly food and rent before families end up on the street.",
  },
  {
    icon: EyeOff,
    title: "Real Field Footage & Family Privacy",
    body: "We show real footage from the ground in Ethiopia—never stock imagery—while blurring faces whenever needed to protect the privacy and safety of children, widowed mothers, and vulnerable elders.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-14 pb-18 md:pt-20 md:pb-24">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="eyebrow">About Habesha Impact Fund</p>
            <h1 className="mt-3">
              Built to get 100% of your help to people fighting to survive in Ethiopia.
            </h1>
            <p className="lead mt-5">
              Life in Ethiopia has become crushingly expensive—leaving homeless people, frail
              elders, widowed mothers, and children struggling to eat even one meal a day. Habesha
              Impact Fund is an IRS-approved U.S. 501(c)(3) nonprofit ensuring every public dollar
              goes directly to food, shelter repair, and monthly survival support.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/projects" className="btn-primary">
                Explore Our 3 Programs
                <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/transparency" className="btn-secondary">
                Our 100% Model
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <figure className="col-span-7 overflow-hidden rounded-2xl border border-stone-deep bg-canvas shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/photos/feeding-sharing.jpg"
                  alt="Hands breaking injera and sharing a freshly prepared meal together in Ethiopia"
                  className="aspect-4/3 h-full w-full object-cover"
                />
              </figure>
              <figure className="col-span-5 overflow-hidden rounded-2xl border border-gold-light bg-canvas shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/photos/shelter-elder-portrait.jpg"
                  alt="An elderly Ethiopian mother in a white netela shawl inside her newly renovated home"
                  className="aspect-4/3 h-full w-full object-cover"
                />
              </figure>
            </div>
            <p className="mt-3 text-xs text-muted">
              Authentic field frames from our meal outreach and elder home restoration work in
              Ethiopia.
            </p>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section aria-labelledby="principles-heading" className="py-18 md:py-24">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">How We Operate</p>
            <h2 id="principles-heading" className="mt-3">
              Zero wasted overhead. Direct survival aid on the ground.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="surface-card p-7 sm:p-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Pillars Summary */}
      <section
        aria-labelledby="focus-areas-heading"
        className="border-y border-stone-deep/80 bg-alabaster py-18 md:py-24"
      >
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Mandate</p>
            <h2 id="focus-areas-heading" className="mt-3">
              Three focused humanitarian priorities.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.slug} className="surface-card flex flex-col p-6 sm:p-7">
                <span className="text-xs font-semibold tracking-wider text-gold-deep uppercase">
                  {project.number} · {project.pillar}
                </span>
                <h3 className="mt-2 text-xl">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-gold-deep"
                >
                  View program & field video
                  <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Ethiopian NGO Partnership Callout */}
      <section aria-labelledby="partner-cta-heading" className="py-18 md:py-24">
        <div className="container-wide">
          <div className="surface-card grid items-center gap-8 bg-gold-tint/45 p-8 sm:p-11 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow">Ethiopian Implementing Partners</p>
              <h2 id="partner-cta-heading" className="mt-3 !text-2xl sm:!text-3xl">
                Do you lead a registered humanitarian organization in Ethiopia?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
                We collaborate with legally registered local nonprofits serving unhoused communities,
                vulnerable elders, orphaned children, and widowed mothers. Introduce your
                organization, registration credentials, and community scope.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/contact?type=Ethiopian+Nonprofit+Partnership"
                className="btn-primary"
              >
                Inquire About Partnership
                <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-16">
            <TibebDivider />
          </div>
        </div>
      </section>
    </>
  );
}
