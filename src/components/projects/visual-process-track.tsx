import {
  Coins,
  Flame,
  Hammer,
  HandHeart,
  HeartPulse,
  Home,
  PackageCheck,
  ShoppingBasket,
  Store,
  Users,
  Utensils,
} from "lucide-react";
import type { DeliveryStep } from "@/types";

const STEP_ICONS = {
  "feed-the-homeless": [HandHeart, ShoppingBasket, Flame, Utensils],
  "sponsor-vulnerable-families": [HandHeart, Users, PackageCheck, HeartPulse],
  "shelter-elders-and-poor": [HandHeart, Users, Hammer, Home],
  "help-mothers-start-a-business": [HandHeart, Users, Store, Coins],
} as const;

interface VisualProcessTrackProps {
  slug: string;
  steps: DeliveryStep[];
}

export function VisualProcessTrack({ slug, steps }: VisualProcessTrackProps) {
  const icons = STEP_ICONS[slug as keyof typeof STEP_ICONS] ?? STEP_ICONS["feed-the-homeless"];

  return (
    <div className="sm:rounded-2xl sm:border sm:border-stone-deep sm:bg-alabaster/75 sm:p-7">
      <ol className="relative grid gap-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = icons[index % icons.length]!;
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.title}
              className="relative flex items-start gap-4 sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-2xl sm:border sm:border-stone-deep sm:bg-canvas sm:p-4 sm:shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="hidden font-serif text-lg font-medium text-gold-deep sm:inline">
                  0{index + 1}
                </span>
              </div>

              <div className="sm:mt-3.5">
                <h3 className="!font-sans !text-base font-bold !tracking-normal text-ink sm:!text-[0.9375rem]">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-[0.9375rem] leading-snug text-muted sm:mt-1 sm:text-sm">
                  {step.detail}
                </p>
              </div>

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
