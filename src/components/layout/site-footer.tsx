"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Building2, Mail, ShieldCheck } from "lucide-react";
import { BrandMark, DotDivider } from "@/components/layout/brand-mark";
import { organization } from "@/content/organization";
import { projects } from "@/content/projects";

export function SiteFooter() {
  const pathname = usePathname();
  const asksForGift = !pathname.startsWith("/donate") && pathname !== "/thank-you";

  return (
    <footer className="border-t border-stone-deep bg-alabaster text-ink">
      {asksForGift ? (
        <div className="border-b border-stone-deep/80 bg-stone/55">
          <div className="container-wide grid items-center gap-8 py-14 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <h2 className="max-w-xl">Every dollar makes an impact.</h2>
              <p className="mt-3 max-w-lg text-base text-muted">
                Give once or every month. If your employer matches gifts, yours could go twice as
                far.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              <Link href="/donate" className="btn-primary">
                Donate
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link href="/donate#corporate-matching" className="btn-secondary">
                <Building2 className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                Employer matching
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <div className="container-wide pt-14 pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:gap-10 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-1 lg:col-span-4">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {organization.taxNotice}
            </p>
            {organization.ein ? (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-stone-deep bg-canvas px-3 py-1 text-sm font-semibold text-ink">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                EIN: {organization.ein}
              </p>
            ) : (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-stone-deep bg-canvas px-3 py-1 text-sm font-medium text-ink-soft">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Ask us for our IRS letter
              </p>
            )}
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-gold-deep">Projects</p>
            <ul className="mt-2 grid text-[0.9375rem] leading-snug md:mt-4 md:gap-2.5 md:text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex min-h-11 items-center text-ink-soft transition-colors hover:text-gold-deep md:min-h-0"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="flex min-h-11 items-center font-medium text-ink transition-colors hover:text-gold-deep md:min-h-0"
                >
                  All projects
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-gold-deep">Organization</p>
            <ul className="mt-2 grid text-[0.9375rem] leading-snug md:mt-4 md:gap-2.5 md:text-sm">
              <li>
                <Link
                  href="/transparency"
                  className="flex min-h-11 items-center text-ink-soft transition-colors hover:text-gold-deep md:min-h-0"
                >
                  Where money goes
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="flex min-h-11 items-center text-ink-soft transition-colors hover:text-gold-deep md:min-h-0"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/donate#corporate-matching"
                  className="flex min-h-11 items-center text-ink-soft transition-colors hover:text-gold-deep md:min-h-0"
                >
                  Employer matching
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="flex min-h-11 items-center text-ink-soft transition-colors hover:text-gold-deep md:min-h-0"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <p className="text-sm font-semibold text-gold-deep">Email us</p>
            <ul className="mt-4 grid gap-3 text-sm">
              <li>
                <span className="block text-sm text-muted">Giving and employer matching</span>
                <a
                  href={`mailto:${organization.donationEmail}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium md:mt-0.5 md:min-h-0 md:text-sm text-ink transition-colors hover:text-gold-deep"
                >
                  <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {organization.donationEmail}
                </a>
              </li>
              <li>
                <span className="block text-sm text-muted">Everything else</span>
                <a
                  href={`mailto:${organization.generalEmail}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-base font-medium md:mt-0.5 md:min-h-0 md:text-sm text-ink transition-colors hover:text-gold-deep"
                >
                  <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {organization.generalEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <DotDivider className="my-10" />

        <div className="flex flex-col justify-between gap-2 text-sm text-muted sm:gap-4 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {organization.name}. All rights reserved. Founded in the
            United States.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy"
              className="inline-flex min-h-11 items-center transition-colors hover:text-ink"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-11 items-center transition-colors hover:text-ink"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
