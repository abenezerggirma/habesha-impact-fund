import Link from "next/link";
import { cn } from "@/lib/utils";

/** Two people form an H for Habesha; their joined arms form ሀ, the Ethiopic letter "ha". */
export function BrandEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="11 1 78 96"
      aria-hidden="true"
      className={cn("h-9 w-auto shrink-0 fill-ink", className)}
    >
      <circle cx="23" cy="13.5" r="11.5" />
      <circle cx="77" cy="24.5" r="11.5" className="fill-gold" />
      <path d="M12 28h22v16a16 16 0 0 0 32 0v-5h22v5a38 38 0 0 1-76 0ZM12 61.89A42 42 0 0 0 34 82.83V96H12ZM88 61.89A42 42 0 0 1 66 82.83V96h22Z" />
    </svg>
  );
}

export function BrandMark({ showBadge = true }: { showBadge?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex min-h-11 items-center gap-2 text-ink sm:gap-3 transition-opacity hover:opacity-90"
    >
      <BrandEmblem />
      <span className="flex flex-col">
        <span className="font-serif text-base leading-tight tracking-tight min-[22rem]:whitespace-nowrap sm:text-[1.275rem]">
          Habesha Impact
        </span>
        {showBadge ? (
          <span className="hidden text-[0.6875rem] font-medium tracking-[0.12em] text-muted uppercase sm:block">
            U.S. 501(c)(3) Public Charity
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/** Hairline with one gold dot, echoing the gold head in the logo. */
export function DotDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center justify-center gap-3 py-1", className)}
    >
      <span className="h-px flex-1 bg-stone-deep" />
      <span className="size-2 rounded-full bg-gold" />
      <span className="h-px flex-1 bg-stone-deep" />
    </div>
  );
}
