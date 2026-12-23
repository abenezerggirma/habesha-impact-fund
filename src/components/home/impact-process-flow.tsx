"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  HandHeart,
  Hammer,
  Home,
  Lock,
  Receipt,
  ShieldCheck,
  ShoppingBasket,
  Utensils,
  Wallet,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

type ProgramKey = "feed-the-homeless" | "shelter-elders-and-poor" | "sponsor-vulnerable-families";

interface ProgramFlowConfig {
  slug: ProgramKey;
  shortLabel: string;
  frequency: "one-time" | "monthly";
  amounts: number[];
  defaultAmount: number;
  icon: React.ComponentType<{ className?: string }>;
  actionIcon: React.ComponentType<{ className?: string }>;
  actionTitle: string;
  actionSub: string;
  outcomeTitle: string;
  outcomeSub: string;
  photo: string;
  photoAlt: string;
}

const FLOW_CONFIGS: ProgramFlowConfig[] = [
  {
    slug: "feed-the-homeless",
    shortLabel: "01 · Feed the Hungry",
    frequency: "one-time",
    amounts: [25, 50, 100, 250],
    defaultAmount: 100,
    icon: Utensils,
    actionIcon: ShoppingBasket,
    actionTitle: "Market → Morning Kitchen",
    actionSub: "Teff, lentils, oil & bottled water cooked fresh",
    outcomeTitle: "Hungry People Eat Today",
    outcomeSub: "Hot meal + clean water + market receipts",
    photo: "/media/photos/feeding-platters.jpg",
    photoAlt: "Freshly cooked platters of Ethiopian food",
  },
  {
    slug: "shelter-elders-and-poor",
    shortLabel: "02 · Rebuild Elder Roofs",
    frequency: "one-time",
    amounts: [50, 100, 250, 500],
    defaultAmount: 250,
    icon: Home,
    actionIcon: Hammer,
    actionTitle: "Local Masons & Materials",
    actionSub: "Tin roofing, cement walls & locking steel door",
    outcomeTitle: "Elder Dry & Safe Indoors",
    outcomeSub: "Warm bed + before & after video proof",
    photo: "/media/photos/shelter-elder-portrait.jpg",
    photoAlt: "Elderly mother inside her repaired home",
  },
  {
    slug: "sponsor-vulnerable-families",
    shortLabel: "03 · Monthly Food & Rent",
    frequency: "monthly",
    amounts: [35, 75, 150, 300],
    defaultAmount: 75,
    icon: HandHeart,
    actionIcon: Wallet,
    actionTitle: "Monthly Food + Room Rent",
    actionSub: "Grain, oil, rent & medicine before eviction",
    outcomeTitle: "Family Stays Off the Street",
    outcomeSub: "Monthly check-in + verified delivery log",
    photo: "/media/photos/sponsorship-mother-child.jpg",
    photoAlt: "Mother and child during monthly survival intake",
  },
];

function FlowArrow({ label }: { label: string }) {
  return (
    <>
      {/* Desktop horizontal SVG connector */}
      <div
        aria-hidden="true"
        className="hidden flex-col items-center justify-center px-1 lg:flex"
      >
        <span className="mb-1 rounded-full bg-gold-tint px-2 py-0.5 text-[0.625rem] font-bold tracking-wider text-gold-deep uppercase ring-1 ring-gold-light">
          {label}
        </span>
        <svg width="54" height="16" viewBox="0 0 54 16" fill="none" className="text-gold">
          <line
            x1="2"
            y1="8"
            x2="45"
            y2="8"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx="6" cy="8" r="2.5" fill="currentColor" />
          <path
            d="M42 3L49 8L42 13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Mobile vertical SVG connector */}
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-2 py-1 lg:hidden"
      >
        <svg width="16" height="28" viewBox="0 0 16 28" fill="none" className="text-gold">
          <line
            x1="8"
            y1="2"
            x2="8"
            y2="21"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          <path
            d="M4 18L8 24L12 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="rounded-full bg-gold-tint px-2.5 py-0.5 text-[0.625rem] font-bold tracking-wider text-gold-deep uppercase ring-1 ring-gold-light">
          {label}
        </span>
      </div>
    </>
  );
}

export function ImpactProcessFlow() {
  const [selectedSlug, setSelectedSlug] = React.useState<ProgramKey>("feed-the-homeless");
  const active = FLOW_CONFIGS.find((c) => c.slug === selectedSlug) ?? FLOW_CONFIGS[0]!;
  const [amount, setAmount] = React.useState<number>(active.defaultAmount);

  const selectProgram = (config: ProgramFlowConfig) => {
    setSelectedSlug(config.slug);
    setAmount(config.defaultAmount);
  };

  const ActionIcon = active.actionIcon;
  const formatted = `${formatCurrency(amount)}${active.frequency === "monthly" ? "/mo" : ""}`;

  return (
    <div className="surface-card overflow-hidden border-stone-deep bg-canvas p-5 sm:p-8 lg:p-10">
      {/* Top Interactive Selector Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-stone-deep/80 pb-6 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Choose a program to trace your gift"
          className="flex flex-wrap gap-2"
        >
          {FLOW_CONFIGS.map((item) => {
            const Icon = item.icon;
            const isActive = item.slug === active.slug;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectProgram(item)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all",
                  isActive
                    ? "border-ink bg-ink text-white shadow-sm"
                    : "border-stone-deep bg-alabaster text-ink-soft hover:border-gold"
                )}
              >
                <Icon
                  className={cn("h-3.5 w-3.5", isActive ? "text-gold-light" : "text-gold-deep")}
                />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Sample Gift Amount Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[0.7rem] font-semibold tracking-wider text-muted uppercase">
            Trace Gift:
          </span>
          {active.amounts.map((preset) => {
            const selected = amount === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold tabular-nums transition-all",
                  selected
                    ? "bg-gold text-white shadow-xs"
                    : "bg-alabaster text-ink-soft ring-1 ring-stone-deep hover:ring-gold"
                )}
              >
                {formatCurrency(preset)}
                {active.frequency === "monthly" ? "/mo" : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* TRACK 1: 100% PUBLIC DONATION PIPELINE */}
      <div className="mt-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-gold-deep uppercase">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            Track 01 · Your Public Gift (100% Direct Survival Aid)
          </span>
          <span className="text-xs font-semibold text-ink-soft tabular-nums">
            {formatted} in → {formatted} on the ground
          </span>
        </div>

        <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1.15fr_auto_1.2fr]">
          {/* Node 1: Donor */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-deep bg-alabaster p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-gold-light">
                <Receipt className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[0.65rem] font-semibold text-muted ring-1 ring-stone-deep">
                Step 01
              </span>
            </div>
            <div className="mt-4">
              <p className="font-serif text-2xl font-medium text-ink tabular-nums">{formatted}</p>
              <p className="mt-0.5 text-xs font-semibold text-ink">Your U.S. Gift</p>
              <p className="mt-0.5 text-[0.7rem] text-muted">501(c)(3) tax receipt issued</p>
            </div>
          </div>

          <FlowArrow label="100%" />

          {/* Node 2: Vetted Ethiopian NGO */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-deep bg-alabaster p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gold-light bg-gold-tint text-gold-deep">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[0.65rem] font-semibold text-muted ring-1 ring-stone-deep">
                Step 02
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-semibold text-ink">Registered Local NGO</p>
              <p className="mt-1 text-[0.72rem] leading-snug text-muted">
                Ring-fenced grant in Ethiopia · zero foreign middlemen
              </p>
            </div>
          </div>

          <FlowArrow label="$0 Cut" />

          {/* Node 3: Local Purchase & Execution */}
          <div className="flex flex-col justify-between rounded-2xl border border-gold-light bg-gold-tint/55 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold text-white">
                <ActionIcon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[0.65rem] font-semibold text-gold-deep ring-1 ring-gold-light">
                Step 03
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-semibold text-ink">{active.actionTitle}</p>
              <p className="mt-1 text-[0.72rem] leading-snug text-ink-soft">{active.actionSub}</p>
            </div>
          </div>

          <FlowArrow label="Proof" />

          {/* Node 4: Verified Survival Outcome */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-gold bg-canvas p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.photo}
                  alt={active.photoAlt}
                  className="h-10 w-10 rounded-xl border border-stone-deep object-cover"
                />
                <span className="inline-flex items-center gap-1 rounded-full bg-gold-tint px-2 py-0.5 text-[0.65rem] font-bold text-gold-deep">
                  <Camera className="h-3 w-3" aria-hidden="true" />
                  Verified
                </span>
              </div>
              <span className="font-serif text-lg font-semibold text-gold-deep tabular-nums">
                {formatted}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-sm font-bold text-ink">{active.outcomeTitle}</p>
              <p className="mt-0.5 text-[0.72rem] leading-snug text-muted">{active.outcomeSub}</p>
            </div>
          </div>
        </div>
      </div>

      {/* TRACK 2: SEPARATE BOARD OVERHEAD CONDUIT */}
      <div className="mt-6 rounded-2xl border border-dashed border-stone-deep bg-alabaster/80 p-4 sm:px-5 sm:py-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-deep bg-canvas text-ink-soft">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold tracking-wider text-ink uppercase">
                Track 02 · Board Private Fund ($0 Taken From You)
              </p>
              <p className="text-xs text-muted">
                Our Board pays all overhead separately so your {formatted} is never touched:
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["Card & Wire Fees", "IRS 501(c)(3) Filings", "Banking & Hosting"].map((cost) => (
              <span
                key={cost}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-deep bg-canvas px-3 py-1 text-xs font-medium text-ink-soft"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                {cost}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Quick Action Bar */}
      <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-stone-deep/70 pt-5 sm:flex-row sm:items-center">
        <Link
          href="/transparency"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-ink"
        >
          See full accounting & partner controls
          <ArrowRight className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
        </Link>

        <Link
          href={`/donate?project=${active.slug}&amount=${amount}&frequency=${active.frequency}`}
          className="btn-primary !min-h-10 !px-5 !py-2 !text-xs"
        >
          Send {formatted} to {active.shortLabel.replace(/^0\d · /, "")}
          <ArrowUpRight className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
