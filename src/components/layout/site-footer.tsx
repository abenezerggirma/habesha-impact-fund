"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Building2, Mail, ShieldCheck } from "lucide-react";
import { BrandMark, TibebDivider } from "@/components/layout/brand-mark";
import { organization } from "@/content/organization";
import { projects } from "@/content/projects";

export function SiteFooter() {
  const pathname = usePathname();
  const isDonatePage = pathname === "/donate";

  return (
    <footer className="border-t border-stone-deep bg-alabaster text-ink">
      {!isDonatePage ? (
        <div className="border-b border-stone-deep/80 bg-stone/55">
          <div className="container-wide grid items-center gap-8 py-14 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">100% Direct Survival Aid</p>
              <h2 className="mt-3 max-w-2xl">
                Every dollar you give helps people in Ethiopia eat, stay sheltered, and survive.
              </h2>
              <p className="lead mt-3 max-w-xl">
                With soaring prices leaving people struggling to afford even one meal a day, our
                Board covers all overhead and fees privately—so 100% of your tax-deductible gift
                goes straight to food, elder shelter, and keeping families off the street.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              <Link href="/donate" className="btn-primary">
                Give Today
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/donate#corporate-matching" className="btn-secondary">
                <Building2 className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                Corporate Matching
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <div className="container-wide pt-14 pb-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {organization.taxNotice}
            </p>
            {organization.ein ? (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-stone-deep bg-canvas px-3 py-1 text-xs font-semibold text-ink">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                EIN: {organization.ein}
              </p>
            ) : (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-stone-deep bg-canvas px-3 py-1 text-xs font-medium text-ink-soft">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                IRS Determination Letter Available Upon Request
              </p>
            )}
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-deep uppercase">
              Humanitarian Programs
            </p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-ink-soft transition-colors hover:text-gold-deep"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="font-medium text-ink transition-colors hover:text-gold-deep"
                >
                  View All Programs →
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-deep uppercase">
              Organization
            </p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              <li>
                <Link
                  href="/transparency"
                  className="text-ink-soft transition-colors hover:text-gold-deep"
                >
                  100% Model & Stewardship
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-ink-soft transition-colors hover:text-gold-deep"
                >
                  About & Governance
                </Link>
              </li>
              <li>
                <Link
                  href="/donate#corporate-matching"
                  className="text-ink-soft transition-colors hover:text-gold-deep"
                >
                  Benevity & Matching
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-ink-soft transition-colors hover:text-gold-deep"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-gold-deep uppercase">
              Direct Desk
            </p>
            <ul className="mt-4 grid gap-3 text-sm">
              <li>
                <span className="block text-xs text-muted">Donor & Corporate Matching</span>
                <a
                  href={`mailto:${organization.donationEmail}`}
                  className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-gold-deep"
                >
                  <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {organization.donationEmail}
                </a>
              </li>
              <li>
                <span className="block text-xs text-muted">General & NGO Partnerships</span>
                <a
                  href={`mailto:${organization.generalEmail}`}
                  className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-gold-deep"
                >
                  <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {organization.generalEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <TibebDivider className="my-10" />

        <div className="flex flex-col justify-between gap-4 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {organization.name}. All rights reserved. Founded in the
            United States.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-ink">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
