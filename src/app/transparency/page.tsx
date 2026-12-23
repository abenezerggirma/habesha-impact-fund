import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Camera,
  EyeOff,
  FileCheck2,
  Mail,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { ImpactProcessFlow } from "@/components/home/impact-process-flow";
import { TibebDivider } from "@/components/layout/brand-mark";
import { organization } from "@/content/organization";

export const metadata: Metadata = {
  title: "100% Model & Process",
  description:
    "See visually how Habesha Impact Fund routes 100% of public donations directly to food, elder roofs, and family rent in Ethiopia while the Board covers all fees separately.",
  alternates: { canonical: "/transparency" },
};

const controls = [
  {
    step: "01",
    icon: ShieldCheck,
    title: "Registered Local NGOs",
    detail: "Only legally registered Ethiopian nonprofits—no middlemen.",
  },
  {
    step: "02",
    icon: FileCheck2,
    title: "Ring-Fenced Scope",
    detail: "Written grant locked to meals, elder roofs, or rent.",
  },
  {
    step: "03",
    icon: Receipt,
    title: "Receipts & Video",
    detail: "Market receipts, meal counts, and before/after footage.",
  },
  {
    step: "04",
    icon: EyeOff,
    title: "Privacy Protected",
    detail: "Faces blurred whenever needed to protect kids & mothers.",
  },
] as const;

export default function TransparencyPage() {
  return (
    <>
      <section className="border-b border-stone-deep/80 bg-alabaster pt-12 pb-14 md:pt-18 md:pb-16">
        <div className="container-wide">
          <p className="eyebrow">The 100% Promise</p>
          <h1 className="mt-2.5 max-w-2xl">
            100% of your gift fights hunger and homelessness. Zero goes to overhead.
          </h1>
          <p className="lead mt-4 max-w-xl">
            Private Board members pay every card fee, wire cost, and administrative bill
            separately—so your entire gift reaches people in crisis.
          </p>
        </div>
      </section>

      {/* Interactive Two-Track Dollar & Process Visualizer */}
      <section aria-labelledby="flow-visualizer-heading" className="py-14 md:py-20">
        <div className="container-wide">
          <div className="mb-8 max-w-xl">
            <p className="eyebrow">Interactive Flow</p>
            <h2 id="flow-visualizer-heading" className="mt-2">
              Two separate tracks. Zero ambiguity.
            </h2>
          </div>

          <ImpactProcessFlow />
        </div>
      </section>

      {/* Visual 4-Gate Control Pipeline */}
      <section
        aria-labelledby="controls-heading"
        className="border-y border-stone-deep/80 bg-alabaster py-14 md:py-20"
      >
        <div className="container-wide">
          <p className="eyebrow">U.S. to Ethiopia Controls</p>
          <h2 id="controls-heading" className="mt-2">
            Four verification gates on every grant.
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {controls.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="surface-card relative flex flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-xl text-gold">{item.step}</span>
                  </div>
                  <h3 className="mt-4 !font-sans text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs leading-snug text-muted">{item.detail}</p>

                  {idx < controls.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light bg-gold-tint text-gold-deep lg:inline-flex"
                    >
                      <Camera className="hidden" />
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path
                          d="M3 2L7 5L3 8"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact U.S. 501(c)(3) Verification Bar */}
      <section aria-labelledby="compliance-heading" className="py-14 md:py-20">
        <div className="container-wide">
          <div className="surface-card grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">IRS 501(c)(3) Public Charity</p>
              <h2 id="compliance-heading" className="mt-2 !text-2xl">
                Official U.S. tax receipts & Benevity verification.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                IRS determination letter, W-9, and wire instructions available immediately upon
                request.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a href={`mailto:${organization.donationEmail}`} className="btn-secondary !text-xs">
                <Building2 className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                Request IRS Letter
              </a>
              <Link href="/donate" className="btn-primary !text-xs">
                <Mail className="hidden" aria-hidden="true" />
                Give 100% Today
                <ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <TibebDivider />
          </div>
        </div>
      </section>
    </>
  );
}
