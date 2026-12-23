"use client";

import * as React from "react";
import { ArrowUpRight, HeartHandshake, Mail, ShieldCheck } from "lucide-react";
import { CopyEmailActions } from "@/components/shared/copy-email-actions";
import {
  routeGift,
  SUGGESTED_AMOUNTS,
  validateDonationAmount,
} from "@/lib/donations";
import { cn, formatCurrency } from "@/lib/utils";
import type { DonationFrequency, Project } from "@/types";

export interface GiftFormProjectOption {
  slug: string;
  title: string;
  shortTitle?: string;
  tagline?: string;
  suggestedAmounts?: number[];
  impactTiers?: { amount: number; title: string; detail: string }[];
  donateUrl?: string;
}

interface GiftFormProps {
  projects: GiftFormProjectOption[];
  initialProject?: string;
  initialAmount?: number;
  initialFrequency?: DonationFrequency;
  lockedProject?: boolean;
}

export function GiftForm({
  projects,
  initialProject,
  initialAmount,
  initialFrequency = "one-time",
  lockedProject = false,
}: GiftFormProps) {
  const matchedInitialProject = projects.find((p) => p.slug === initialProject);
  const [selectedSlug, setSelectedSlug] = React.useState<string>(
    matchedInitialProject ? matchedInitialProject.slug : ""
  );
  const [frequency, setFrequency] = React.useState<DonationFrequency>(initialFrequency);

  const activeProject = projects.find((p) => p.slug === selectedSlug);
  const presetAmounts = activeProject?.suggestedAmounts?.length
    ? activeProject.suggestedAmounts
    : [...SUGGESTED_AMOUNTS];

  const defaultPreset = presetAmounts.includes(100)
    ? 100
    : (presetAmounts[1] ?? presetAmounts[0] ?? 100);

  const initialMatchesPreset =
    initialAmount !== undefined && presetAmounts.includes(initialAmount);

  const [choice, setChoice] = React.useState<number | "other">(
    initialAmount !== undefined ? (initialMatchesPreset ? initialAmount : "other") : defaultPreset
  );
  const [customValue, setCustomValue] = React.useState<string>(
    initialAmount !== undefined && !initialMatchesPreset ? String(initialAmount) : ""
  );
  const [error, setError] = React.useState<string | null>(null);
  const customInputRef = React.useRef<HTMLInputElement>(null);

  const handleProgramChange = (newSlug: string) => {
    setSelectedSlug(newSlug);
    const nextProj = projects.find((p) => p.slug === newSlug);
    const nextPresets = nextProj?.suggestedAmounts?.length
      ? nextProj.suggestedAmounts
      : [...SUGGESTED_AMOUNTS];
    if (choice !== "other" && !nextPresets.includes(choice)) {
      setChoice(nextPresets[1] ?? nextPresets[0] ?? 100);
    }
  };

  const numericAmount = choice === "other" ? Number(customValue) : choice;
  const validation = validateDonationAmount(numericAmount);

  const giftRoute = validation.valid
    ? routeGift({
        amount: numericAmount,
        frequency,
        project: activeProject
          ? ({
              slug: activeProject.slug,
              title: activeProject.title,
              donateUrl: activeProject.donateUrl,
            } as Pick<Project, "slug" | "title" | "donateUrl">)
          : undefined,
      })
    : null;

  // Pick closest impact description for the chosen amount
  const impactNote = React.useMemo(() => {
    const amountForNote = validation.valid ? numericAmount : defaultPreset;
    if (activeProject?.impactTiers?.length) {
      const sorted = [...activeProject.impactTiers].sort((a, b) => b.amount - a.amount);
      const tier =
        sorted.find((t) => amountForNote >= t.amount) ??
        activeProject.impactTiers[0]!;
      return `${tier.title}: ${tier.detail}`;
    }
    if (frequency === "monthly") {
      return "Provides steady monthly food, shelter repair, and rent survival support keeping hungry people, frail elders, and widowed mothers alive and off the street in Ethiopia.";
    }
    return "Allocated 100% to urgent survival needs in Ethiopia—feeding people who struggle to eat once a day, rebuilding caving elder roofs, and keeping vulnerable families off the street.";
  }, [activeProject, defaultPreset, frequency, numericAmount, validation.valid]);

  const handleInvalidAttempt = (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();
    const res = validateDonationAmount(numericAmount);
    if (!res.valid) {
      setError(res.error || "Enter an amount of $5 or more.");
      customInputRef.current?.focus();
    }
  };

  const formattedCtaAmount = validation.valid
    ? `${formatCurrency(numericAmount)}${frequency === "monthly" ? "/month" : ""}`
    : "";

  return (
    <form
      onSubmit={(e) => {
        if (!validation.valid) {
          handleInvalidAttempt(e);
          return;
        }
        if (giftRoute) {
          e.preventDefault();
          window.location.assign(giftRoute.href);
        }
      }}
      noValidate
      className="grid gap-6"
    >
      {/* Frequency Selector */}
      <fieldset>
        <legend className="mb-2.5 text-xs font-semibold tracking-[0.1em] text-muted uppercase">
          Giving Frequency
        </legend>
        <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-stone-deep bg-alabaster p-1.5">
          {(
            [
              ["one-time", "One-time"],
              ["monthly", "Monthly"],
            ] as const
          ).map(([value, label]) => {
            const checked = frequency === value;
            return (
              <label
                key={value}
                className={cn(
                  "relative flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all",
                  checked
                    ? "bg-canvas text-ink shadow-sm ring-1 ring-stone-deep"
                    : "text-muted hover:text-ink"
                )}
              >
                <input
                  type="radio"
                  name="frequency"
                  value={value}
                  checked={checked}
                  onChange={() => setFrequency(value)}
                  className="sr-only"
                />
                <span>{label}</span>
                {value === "monthly" ? (
                  <span className="hidden rounded-full bg-gold-tint px-2 py-0.5 text-[0.65rem] font-semibold text-gold-deep ring-1 ring-gold-light sm:inline">
                    Sustaining
                  </span>
                ) : null}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Program Designation */}
      {lockedProject && activeProject ? (
        <div className="rounded-xl border border-stone-deep/80 bg-alabaster px-4 py-3">
          <p className="text-[0.7rem] font-semibold tracking-[0.1em] text-gold-deep uppercase">
            Designated Program
          </p>
          <p className="mt-0.5 text-sm font-semibold text-ink">{activeProject.title}</p>
        </div>
      ) : (
        <div>
          <label
            htmlFor="gift-program-select"
            className="mb-2 block text-xs font-semibold tracking-[0.1em] text-muted uppercase"
          >
            Program Designation
          </label>
          <select
            id="gift-program-select"
            value={selectedSlug}
            onChange={(e) => handleProgramChange(e.target.value)}
            className="input-clean font-medium"
          >
            <option value="">Where Most Needed (All Three Programs)</option>
            {projects.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Amount Selector */}
      <fieldset>
        <legend className="mb-2.5 text-xs font-semibold tracking-[0.1em] text-muted uppercase">
          Select Amount (USD)
        </legend>
        <div className="grid grid-cols-3 gap-2.5">
          {presetAmounts.map((amt) => {
            const checked = choice === amt;
            return (
              <label
                key={amt}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center justify-center rounded-xl border text-base font-semibold tabular-nums transition-all",
                  checked
                    ? "border-ink bg-ink text-white shadow-sm"
                    : "border-stone-deep bg-canvas text-ink hover:border-gold hover:bg-alabaster"
                )}
              >
                <input
                  type="radio"
                  name="gift-amount"
                  value={amt}
                  checked={checked}
                  onChange={() => {
                    setChoice(amt);
                    setError(null);
                  }}
                  className="sr-only"
                />
                {formatCurrency(amt)}
              </label>
            );
          })}
          <label
            className={cn(
              "flex min-h-12 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition-all",
              choice === "other"
                ? "border-ink bg-ink text-white shadow-sm"
                : "border-stone-deep bg-canvas text-ink hover:border-gold hover:bg-alabaster"
            )}
          >
            <input
              type="radio"
              name="gift-amount"
              value="other"
              checked={choice === "other"}
              onChange={() => {
                setChoice("other");
                setError(null);
                setTimeout(() => customInputRef.current?.focus(), 0);
              }}
              className="sr-only"
            />
            Other
          </label>
        </div>

        {choice === "other" ? (
          <div className="mt-3">
            <label htmlFor="custom-gift-amount" className="mb-1.5 block text-sm font-medium text-ink">
              Your amount
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-semibold text-muted"
              >
                $
              </span>
              <input
                ref={customInputRef}
                id="custom-gift-amount"
                type="number"
                inputMode="decimal"
                min={5}
                max={100000}
                step="any"
                placeholder="Enter amount (USD)"
                value={customValue}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "custom-gift-error" : undefined}
                onChange={(e) => {
                  setCustomValue(e.target.value);
                  if (error) setError(null);
                }}
                className="input-clean !pl-8 tabular-nums"
              />
            </div>
            {error ? (
              <p
                id="custom-gift-error"
                role="alert"
                className="mt-1.5 text-sm font-medium text-error"
              >
                {error}
              </p>
            ) : null}
          </div>
        ) : null}
      </fieldset>

      {/* Live Impact Context */}
      <div className="rounded-xl border border-gold-light/80 bg-gold-tint/85 p-4">
        <div className="flex items-start gap-3">
          <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
          <div className="text-sm leading-relaxed text-ink-soft">
            <p>{impactNote}</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-gold-deep">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              100% Direct Allocation · U.S. 501(c)(3) Tax-Deductible Receipt
            </p>
          </div>
        </div>
      </div>

      {/* Primary Action */}
      {validation.valid && giftRoute ? (
        <div className="grid gap-3">
          <a
            href={giftRoute.href}
            className="btn-primary w-full !min-h-13 !text-base"
          >
            {giftRoute.method === "checkout" ? (
              <>
                Donate {formattedCtaAmount}
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              </>
            ) : (
              <>
                <Mail className="h-4 w-4 text-gold-light" aria-hidden="true" />
                Arrange {formattedCtaAmount} Gift by Email
              </>
            )}
          </a>

          {giftRoute.method === "email" ? (
            <div className="rounded-xl border border-stone-deep/80 bg-alabaster p-3.5 text-xs text-muted">
              <p className="mb-2.5 leading-relaxed">
                To keep platform fees at zero until fee-free hosted checkout is enabled, gifts and
                official 501(c)(3) tax receipts are coordinated directly with our donor desk at{" "}
                <strong className="font-medium text-ink-soft">{giftRoute.email.to}</strong>.
              </p>
              <CopyEmailActions
                email={giftRoute.email.to}
                subject={giftRoute.email.subject}
                body={giftRoute.email.body}
              />
            </div>
          ) : null}
        </div>
      ) : (
        <button
          type="submit"
          onClick={handleInvalidAttempt}
          className="btn-primary w-full !min-h-13 !text-base"
        >
          Donate
        </button>
      )}
    </form>
  );
}
