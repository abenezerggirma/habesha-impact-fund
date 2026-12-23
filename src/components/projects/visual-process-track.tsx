import {
  Camera,
  FileCheck2,
  Flame,
  Hammer,
  HeartPulse,
  Home,
  PackageCheck,
  ShieldCheck,
  ShoppingBasket,
  Users,
  Utensils,
  AlertTriangle,
} from "lucide-react";
import type { DeliveryStep } from "@/types";

const STEP_ICONS = {
  "feed-the-homeless": [ShoppingBasket, Flame, Utensils, FileCheck2],
  "shelter-elders-and-poor": [AlertTriangle, Hammer, Home, Camera],
  "sponsor-vulnerable-families": [Users, PackageCheck, HeartPulse, ShieldCheck],
} as const;

interface VisualProcessTrackProps {
  slug: string;
  steps: DeliveryStep[];
}

export function VisualProcessTrack({ slug, steps }: VisualProcessTrackProps) {
  const icons =
    STEP_ICONS[slug as keyof typeof STEP_ICONS] ?? STEP_ICONS["feed-the-homeless"];

  return (
    <div className="rounded-2xl border border-stone-deep bg-alabaster/75 p-5 sm:p-7">
      <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = icons[index % icons.length]!;
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.title}
              className="relative flex flex-col rounded-2xl border border-stone-deep bg-canvas p-4 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-serif text-lg font-medium text-gold-deep">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-3.5 !font-sans text-sm font-bold text-ink">{step.title}</h3>
              <p className="mt-1 text-xs leading-snug text-muted">{step.detail}</p>

              {/* Desktop directional arrow badge between cards */}
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light bg-gold-tint text-gold-deep lg:inline-flex"
                >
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
            </li>
          );
        })}
      </ol>
    </div>
  );
}
