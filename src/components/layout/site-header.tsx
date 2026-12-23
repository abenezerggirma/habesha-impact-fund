"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-deep/80 bg-canvas/92 backdrop-blur-md">
      <div className="container-wide flex h-20 items-center justify-between gap-4">
        <BrandMark />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {siteConfig.navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1.5 text-[0.9375rem] font-medium transition-colors",
                  active ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {item.name}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-gold"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="hidden items-center gap-1.5 rounded-full border border-gold-light/80 bg-gold-tint px-3 py-1 text-xs font-medium text-gold-deep lg:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            100% Direct Model
          </span>
          <Link href="/donate" className="btn-primary !min-h-10 !px-5 !py-2.5 !text-sm">
            Donate
            <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link href="/donate" className="btn-primary !min-h-9 !px-4 !py-2 !text-xs">
            Donate
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-deep bg-canvas text-ink transition-colors hover:border-gold"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-stone-deep bg-canvas px-5 pt-4 pb-6 shadow-lg md:hidden"
        >
          <ul className="grid gap-1">
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium transition-colors",
                      active ? "bg-alabaster text-ink" : "text-ink-soft hover:bg-alabaster"
                    )}
                  >
                    <span>{item.name}</span>
                    {active ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-stone-deep pt-4">
            <p className="mb-3 flex items-center gap-2 text-xs font-medium text-gold-deep">
              <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
              100% of every public gift funds programs in Ethiopia
            </p>
            <Link
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full"
            >
              Make a Tax-Deductible Gift
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
