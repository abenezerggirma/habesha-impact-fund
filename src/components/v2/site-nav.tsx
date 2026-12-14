"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/v2/brand-mark";
import { Menu, X } from "lucide-react";

export function SiteNav() {
  const pathname = usePathname();
  const isHeroOverlay = pathname === "/";
  const [past, setPast] = React.useState(!isHeroOverlay);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!isHeroOverlay) {
      setPast(true);
      return;
    }
    const onScroll = () => setPast(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHeroOverlay]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navTonePast = past || mobileOpen;

  return (
    <header
      className={[
        "hv-nav",
        navTonePast ? "hv-nav-past" : "hv-nav-clear",
        isHeroOverlay ? "hv-nav-fixed" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="hv-nav-row">
        <BrandMark size="md" tone="hollow" />

        <nav className="hv-nav-links" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="hv-nav-link"
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="hv-nav-actions">
          <Link href="/donate" className="hv-btn-primary hv-nav-cta">
            <span>Donate</span>
            <span aria-hidden="true" className="hv-arrow">
              ↗
            </span>
          </Link>

          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 bg-current/[0.06] md:hidden"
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
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="border-t border-[#e6e2d6] bg-white px-5 py-5 text-[#0d1410] shadow-xl md:hidden"
        >
          <nav aria-label="Mobile primary navigation" className="grid gap-1.5">
            {siteConfig.navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-[#e6efe9] text-[#1f4d36]"
                      : "text-[#0d1410] hover:bg-[#f6f4ee]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="hv-btn-primary mt-3 w-full justify-center"
            >
              <span>Donate</span>
              <span aria-hidden="true" className="hv-arrow">
                ↗
              </span>
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
