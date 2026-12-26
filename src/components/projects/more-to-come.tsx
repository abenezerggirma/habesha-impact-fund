import Link from "next/link";
import { cn } from "@/lib/utils";

interface MoreToComeProps {
  headingLevel: "h2" | "h3";
  className?: string;
}

/** The open space after the programs: these are where the work starts, not all it will be. */
export function MoreToCome({ headingLevel: Heading, className }: MoreToComeProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 rounded-2xl border-2 border-dashed border-gold-light p-6 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-12",
        className
      )}
    >
      <div className="max-w-2xl">
        <Heading className="!text-2xl leading-snug sm:!text-3xl">
          There are more lives to touch.
        </Heading>
        <p className="mt-2 text-base leading-relaxed text-balance text-muted">
          This is where we start. As we grow, we’ll help more people back home, in more ways.
        </p>
      </div>
      <Link
        href="/donate"
        className="btn-secondary shrink-0 self-start !px-4 !text-sm md:self-auto"
      >
        Give where it’s needed most
      </Link>
    </div>
  );
}
