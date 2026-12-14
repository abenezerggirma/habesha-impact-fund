import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  size = "md",
  tone = "hollow",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "hollow" | "solid";
}) {
  const sizeClass =
    size === "sm"
      ? "text-[1.05rem]"
      : size === "lg"
        ? "text-[1.45rem]"
        : "text-[1.2rem]";
  const pillSize = size === "sm" ? 26 : size === "lg" ? 36 : 30;
  const svgSize = pillSize - 8;

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 leading-none tracking-[-0.015em] no-underline",
        sizeClass,
        className
      )}
      aria-label="Habesha Impact Fund — home"
      style={{ fontFamily: "var(--font-display), Georgia, serif" }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-colors",
          tone === "solid"
            ? "bg-current"
            : "bg-current/[0.10] ring-1 ring-current/40"
        )}
        style={{ width: pillSize, height: pillSize }}
      >
        <svg
          viewBox="0 0 28 28"
          width={svgSize}
          height={svgSize}
          fill="none"
        >
          <circle
            cx="11"
            cy="14"
            r="7.4"
            stroke={tone === "solid" ? "#ffffff" : "currentColor"}
            strokeWidth="1.5"
          />
          <circle
            cx="17"
            cy="14"
            r="7.4"
            stroke={tone === "solid" ? "#ffffff" : "currentColor"}
            strokeWidth="1.5"
          />
        </svg>
      </span>

      <span className="inline-flex items-baseline gap-1.5">
        <span
          className="italic font-medium"
          style={{ fontVariationSettings: '"opsz" 96, "SOFT" 100' }}
        >
          Habesha
        </span>
        <span
          className="font-medium"
          style={{ fontVariationSettings: '"opsz" 96, "SOFT" 50' }}
        >
          Impact Fund
        </span>
      </span>
    </Link>
  );
}
