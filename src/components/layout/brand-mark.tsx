import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <rect
        x="1.25"
        y="1.25"
        width="37.5"
        height="37.5"
        rx="10"
        fill="#FAF8F5"
        stroke="#DFC99B"
        strokeWidth="1.5"
      />
      <path d="M20 7.5L28.75 16.25L20 25L11.25 16.25L20 7.5Z" stroke="#B5873A" strokeWidth="1.8" />
      <path d="M20 15L28.75 23.75L20 32.5L11.25 23.75L20 15Z" stroke="#171614" strokeWidth="1.8" />
      <circle cx="20" cy="20" r="2" fill="#B5873A" />
    </svg>
  );
}

export function BrandMark({ showBadge = true }: { showBadge?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 text-ink transition-opacity hover:opacity-90"
    >
      <BrandEmblem />
      <span className="flex flex-col">
        <span className="font-serif text-[1.15rem] leading-tight tracking-tight sm:text-[1.275rem]">
          Habesha Impact Fund
        </span>
        {showBadge ? (
          <span className="text-[0.6875rem] font-medium tracking-[0.12em] text-muted uppercase">
            U.S. 501(c)(3) Public Charity
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/**
 * Subtle geometric hairline divider inspired by traditional Ethiopian tibeb borders.
 */
export function TibebDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-3 py-1", className)}
    >
      <span className="h-px flex-1 bg-stone-deep" />
      <svg viewBox="0 0 56 12" fill="none" className="h-3 w-14 shrink-0 text-gold">
        <path
          d="M6 6L11 1.5L16 6L11 10.5L6 6ZM23 6L28 1.5L33 6L28 10.5L23 6ZM40 6L45 1.5L50 6L45 10.5L40 6Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="19.5" cy="6" r="1" fill="currentColor" />
        <circle cx="36.5" cy="6" r="1" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-stone-deep" />
    </div>
  );
}
