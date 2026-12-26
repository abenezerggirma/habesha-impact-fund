"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, Check, ChevronDown, HeartHandshake, Mail } from "lucide-react";
import { CopyEmailActions } from "@/components/shared/copy-email-actions";
import { giftEmail, giftPath, SUGGESTED_AMOUNTS, validateDonationAmount } from "@/lib/donations";
import { MEAL_COST } from "@/content/projects";
import { cn, formatCurrency } from "@/lib/utils";
import type { DonationFrequency, GiftRequest, ImpactTier } from "@/types";

export interface GiftFormProjectOption {
  slug: string;
  title: string;
  shortTitle?: string;
  tagline?: string;
  impactTiers?: ImpactTier[];
  recommendedFrequency?: DonationFrequency;
}

interface GiftFormProps {
  projects: GiftFormProjectOption[];
  initialProject?: string;
  initialAmount?: number;
  initialFrequency?: DonationFrequency;
  lockedProject?: boolean;
  /** Opens Stripe through /api/donate. Without it, gifts go by email. */
  canPayOnline?: boolean;
}

/** Each program's photo box and the question it leads to. "" is Where it’s needed most. */
const PROGRAM_COPY: Record<
  string,
  {
    box: string;
    note?: string;
    photo: string;
    crop?: string;
    ask: string;
  }
> = {
  "sponsor-vulnerable-families": {
    box: "Sponsor a child or an elder",
    photo: "/media/photos/sponsorship-families.jpg",
    ask: "Every month, or a year at once?",
  },
  "feed-the-homeless": {
    box: "Help someone eat",
    photo: "/media/photos/feeding-platters.jpg",
    ask: "Give meals once, or every month?",
  },
  "shelter-elders-and-poor": {
    box: "Shelter a family",
    photo: "/media/photos/shelter-renovated-doorway.jpg",
    crop: "object-bottom",
    ask: "Help fix one home, or one every month?",
  },
  "help-mothers-start-a-business": {
    box: "Start a mother’s business",
    photo: "/media/photos/business-sewing-machine.jpg",
    ask: "Back one mother, or one every month?",
  },
  "": {
    box: "Help where it’s needed most",
    note: "Not sure? We’ll choose for you.",
    photo: "/media/photos/all-four-programs.jpg",
    ask: "Give once, or every month?",
  },
};

function ChosenMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-light text-ink",
        className
      )}
    >
      <Check className="h-4 w-4" strokeWidth={3} />
    </span>
  );
}

/** Twelve months: one dot for a single gift, twelve for monthly, one bar for a year paid at once. */
function Months({ filled, checked }: { filled: 1 | 12 | "bar"; checked: boolean }) {
  const on = checked ? "bg-gold-light" : "bg-gold";
  return (
    <span aria-hidden="true" className="mt-2 flex h-[5px] w-[93px] gap-[3px]">
      {filled === "bar" ? (
        <span className={cn("w-full rounded-full", on)} />
      ) : (
        Array.from({ length: 12 }, (_, month) => (
          <span
            key={month}
            className={cn(
              "w-[5px] rounded-full",
              month < filled ? on : checked ? "bg-white/25" : "bg-stone-deep"
            )}
          />
        ))
      )}
    </span>
  );
}

const QUESTION = "font-display mb-3 text-[1.4rem] leading-tight text-balance text-ink";
const focusRing =
  "has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-gold";
const boxStyle = (checked: boolean) =>
  cn(
    "cursor-pointer border transition-colors",
    focusRing,
    checked
      ? "border-ink bg-ink text-white shadow-sm"
      : "border-stone-deep bg-canvas text-ink hover:border-gold hover:bg-alabaster"
  );

/** Label, and how it reads in a sentence. The first one is the default: whoever needs it most. */
const SPONSOR_CHOICES = [
  ["Whoever needs it most", ""],
  ["A child", "a child"],
  ["An elder", "an elder"],
  ["A mother", "a mother"],
] as const;

const amountsFor = (project?: GiftFormProjectOption): number[] =>
  project?.impactTiers?.length
    ? project.impactTiers.map((tier) => tier.amount)
    : [...SUGGESTED_AMOUNTS];

/** Sponsor's amounts each carry their own frequency, so there is nothing else to choose. */
const plansFor = (project?: GiftFormProjectOption) =>
  project?.impactTiers?.filter((tier) => tier.frequency !== "either") ?? [];

/** Monthly suggests the smaller amount: $25, or the program's lowest. One-time suggests the middle one. */
const defaultAmountFor = (
  project: GiftFormProjectOption | undefined,
  frequency: DonationFrequency
): number => {
  const amounts = amountsFor(project);
  if (frequency === "monthly") return amounts.includes(25) ? 25 : amounts[0]!;
  return amounts.includes(50) ? 50 : (amounts[1] ?? amounts[0]!);
};

export function GiftForm({
  projects,
  initialProject,
  initialAmount,
  initialFrequency = "one-time",
  lockedProject = false,
  canPayOnline = false,
}: GiftFormProps) {
  const matchedInitialProject = projects.find((p) => p.slug === initialProject);
  /** null until the donor chooses; "" is Where it’s needed most. */
  const [selectedSlug, setSelectedSlug] = React.useState<string | null>(
    matchedInitialProject?.slug ?? (initialProject === "" ? "" : null)
  );
  const nextStepRef = React.useRef<HTMLDivElement>(null);
  const [chosenFrequency, setFrequency] = React.useState<DonationFrequency>(initialFrequency);
  const [name, setName] = React.useState("");
  const [anonymous, setAnonymous] = React.useState(false);
  const [sponsorChoice, setSponsorChoice] = React.useState<GiftRequest["helping"]>("");
  const [reportsBy, setReportsBy] = React.useState({ email: true, phone: false });
  const noReports = !reportsBy.email && !reportsBy.phone;

  const activeProject = projects.find((p) => p.slug === selectedSlug);
  const presetAmounts = amountsFor(activeProject);
  const plans = plansFor(activeProject);
  const defaultPreset = defaultAmountFor(activeProject, chosenFrequency);

  const initialMatchesPreset = initialAmount !== undefined && presetAmounts.includes(initialAmount);

  /** null until the donor picks an amount, so the suggested one can follow how often they give. */
  const [choice, setChoice] = React.useState<number | "other" | null>(
    initialAmount !== undefined ? (initialMatchesPreset ? initialAmount : "other") : null
  );
  const [customValue, setCustomValue] = React.useState<string>(
    initialAmount !== undefined && !initialMatchesPreset ? String(initialAmount) : ""
  );
  const [error, setError] = React.useState<string | null>(null);
  const customInputRef = React.useRef<HTMLInputElement>(null);

  const handleProgramChange = (newSlug: string) => {
    setSelectedSlug(newSlug);
    const nextProj = projects.find((p) => p.slug === newSlug);
    setFrequency(nextProj?.recommendedFrequency ?? "one-time");
    if (typeof choice === "number" && !amountsFor(nextProj).includes(choice)) setChoice(null);
    // Moves the page only if the next step is off screen.
    requestAnimationFrame(() => nextStepRef.current?.scrollIntoView?.({ block: "nearest" }));
  };

  const plan = plans.length ? (plans.find((tier) => tier.amount === choice) ?? plans[0]!) : null;
  const numericAmount = plan
    ? plan.amount
    : choice === "other"
      ? Number(customValue)
      : (choice ?? defaultPreset);
  const frequency: DonationFrequency = plan
    ? plan.frequency === "monthly"
      ? "monthly"
      : "one-time"
    : chosenFrequency;
  const copy = PROGRAM_COPY[activeProject?.slug ?? ""];
  const canChooseWho = activeProject?.slug === "sponsor-vulnerable-families";
  const helping = canChooseWho ? sponsorChoice : "";
  const validation = validateDonationAmount(numericAmount);

  const gift: GiftRequest = {
    program: activeProject?.slug ?? "",
    amount: numericAmount,
    frequency,
    helping,
    name: anonymous ? "Anonymous" : name,
    ...reportsBy,
  };
  const email = giftEmail({ ...gift, project: activeProject });

  // What the chosen amount does, in one line
  const impactNote = React.useMemo(() => {
    const amountForNote = validation.valid ? numericAmount : defaultPreset;
    if (!activeProject) {
      return "Goes where it’s needed most: a child, an elder or someone in need, meals, a home, or a mother’s small business.";
    }
    if (activeProject.slug === "feed-the-homeless") {
      const people = Math.floor(amountForNote / MEAL_COST);
      const feeds = `Feeds ${people.toLocaleString("en-US")} people a hot meal`;
      return frequency === "monthly"
        ? `${feeds} every month. That’s ${(people * 12).toLocaleString("en-US")} meals a year.`
        : `${feeds}.`;
    }
    const tier = [...(activeProject.impactTiers ?? [])]
      .sort((a, b) => b.amount - a.amount)
      .find((t) => amountForNote >= t.amount);
    if (!tier) return activeProject.tagline;
    if (helping) return `${tier.title.replace("one person", helping)}.`;
    return `${tier.title}. ${tier.detail}`;
  }, [activeProject, defaultPreset, frequency, helping, numericAmount, validation.valid]);

  const handleInvalidAttempt = (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();
    const res = validateDonationAmount(numericAmount);
    if (!res.valid) {
      setError(res.error || "Enter an amount of $10 or more.");
      customInputRef.current?.focus();
    }
  };

  const formattedCtaAmount = validation.valid
    ? `${formatCurrency(numericAmount)}${frequency === "monthly" ? "/month" : ""}`
    : "";

  return (
    <form
      method="post"
      action="/api/donate"
      onSubmit={(e) => {
        if (!validation.valid) {
          handleInvalidAttempt(e);
        } else if (!canPayOnline) {
          e.preventDefault();
          window.location.assign(email.href);
        } else if (!lockedProject) {
          // Going back from Stripe then finds this gift still filled in.
          window.history.replaceState(null, "", giftPath(gift));
        }
      }}
      noValidate
      className="grid gap-7"
    >
      <input type="hidden" name="gift" value={JSON.stringify(gift)} />
      {/* What for */}
      {lockedProject ? null : (
        <fieldset>
          <legend className={QUESTION}>Choose the cause you want to donate to</legend>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-6">
            {[...projects, { slug: "", title: "" }].map((p, i) => {
              const box = PROGRAM_COPY[p.slug];
              const checked = selectedSlug === p.slug;
              return (
                <label
                  key={p.slug}
                  className={cn(
                    "group relative isolate flex aspect-[6/5] cursor-pointer items-end overflow-hidden rounded-2xl bg-ink ring-offset-2 ring-offset-canvas transition-shadow sm:aspect-auto sm:h-42",
                    i < 3 ? "sm:col-span-2" : "sm:col-span-3",
                    p.slug === "" && "col-span-full aspect-[5/2]",
                    focusRing,
                    checked && "ring-2 ring-ink"
                  )}
                >
                  <input
                    type="radio"
                    name="gift-program"
                    value={p.slug}
                    checked={checked}
                    onChange={() => handleProgramChange(p.slug)}
                    className="sr-only"
                  />
                  {box ? (
                    <Image
                      src={box.photo}
                      alt=""
                      fill
                      sizes={`(width < 40rem) ${p.slug ? 45 : 90}vw, 300px`}
                      className={cn(
                        "-z-10 object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none",
                        box.crop
                      )}
                    />
                  ) : null}
                  {/* The shade grows with the words, so every line stays readable on any photo. */}
                  <span className="w-full bg-gradient-to-t from-ink/90 via-ink/70 via-[calc(100%-2.25rem)] to-transparent p-3 pt-9 text-[0.9375rem] leading-tight font-semibold text-white">
                    {box?.box ?? p.title}
                    {box?.note ? (
                      <span className="mt-1 block text-sm font-medium text-white/90">
                        {box.note}
                      </span>
                    ) : null}
                  </span>
                  {checked ? <ChosenMark className="absolute top-2 right-2" /> : null}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {selectedSlug !== null ? (
        <div className="grid gap-7 transition-opacity duration-500 motion-reduce:transition-none starting:opacity-0">
          <div ref={nextStepRef} className="grid scroll-mb-6 gap-7">
            {/* How often, asked in the words of what they chose */}
            <fieldset hidden={plans.length > 0}>
              <legend className={QUESTION}>{copy?.ask}</legend>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    ["one-time", "Just once", 1],
                    ["monthly", "Every month", 12],
                  ] as const
                ).map(([value, label, months]) => {
                  const checked = frequency === value;
                  return (
                    <label
                      key={value}
                      className={cn(
                        "flex min-h-18 flex-col items-center justify-center rounded-xl text-base font-semibold",
                        boxStyle(checked)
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
                      {label}
                      <Months filled={months} checked={checked} />
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Amount Selector */}
            <fieldset>
              <legend className={QUESTION}>{plan ? copy?.ask : "How much?"}</legend>
              <div
                className={cn(
                  "grid gap-2.5",
                  plan ? "grid-cols-2" : presetAmounts.length === 3 ? "grid-cols-4" : "grid-cols-3"
                )}
              >
                {presetAmounts.map((amt) => {
                  const checked = numericAmount === amt && (plan !== null || choice !== "other");
                  const planPeriod =
                    plan &&
                    (plans.find((tier) => tier.amount === amt)?.frequency === "monthly"
                      ? "every month"
                      : "once, for a year");
                  return (
                    <label
                      key={amt}
                      className={cn(
                        "flex min-h-12 flex-col items-center justify-center rounded-xl text-base font-semibold tabular-nums",
                        plan && "min-h-24 text-xl",
                        boxStyle(checked)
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
                      {planPeriod ? (
                        <>
                          <span className="text-sm leading-tight font-medium"> {planPeriod}</span>
                          <Months
                            filled={planPeriod === "every month" ? 12 : "bar"}
                            checked={checked}
                          />
                        </>
                      ) : null}
                    </label>
                  );
                })}
                <label
                  hidden={plan !== null}
                  className={cn(
                    "flex min-h-12 items-center justify-center rounded-xl text-sm font-semibold",
                    boxStyle(choice === "other")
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

              {choice === "other" && !plan ? (
                <div className="mt-3">
                  <label
                    htmlFor="custom-gift-amount"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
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
                      min={10}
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
          </div>

          {/* Live Impact Context */}
          <div className="rounded-xl border border-gold-light/80 bg-gold-tint/85 p-4">
            <div className="flex items-start gap-3">
              <HeartHandshake
                className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-ink-soft">
                <p className="text-base font-semibold text-ink">{impactNote}</p>
                <p className="mt-1">Every dollar goes to this. Tax-deductible in the U.S.</p>
              </div>
            </div>
            {canChooseWho ? (
              <details className="group mt-1 pl-8">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-gold-deep [&::-webkit-details-marker]:hidden">
                  Choose who you help <span className="font-normal text-muted">(optional)</span>
                  <ChevronDown
                    className="h-4 w-4 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <fieldset className="pb-1">
                  <legend className="sr-only">Who would you like to help?</legend>
                  {SPONSOR_CHOICES.map(([label, value]) => (
                    <label
                      key={label}
                      className="flex min-h-11 cursor-pointer items-center gap-3 text-base text-ink"
                    >
                      <input
                        type="radio"
                        name="sponsor-choice"
                        value={value}
                        checked={sponsorChoice === value}
                        onChange={() => setSponsorChoice(value)}
                        className="h-5 w-5 shrink-0 accent-ink"
                      />
                      {label}
                    </label>
                  ))}
                </fieldset>
              </details>
            ) : null}
          </div>

          <div>
            <label htmlFor="gift-name" className="mb-2 block text-sm font-semibold text-ink">
              Your name
            </label>
            <input
              id="gift-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder={anonymous ? "Anonymous" : "Or your family’s name"}
              value={anonymous ? "" : name}
              disabled={anonymous}
              onChange={(e) => setName(e.target.value)}
              className="input-clean disabled:bg-alabaster"
            />
            <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-2 px-2.5 text-sm font-semibold text-ink sm:px-3.5">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-5 w-5 shrink-0 accent-ink"
              />
              Give anonymously
            </label>
            <p aria-live="polite" className="mt-1 text-sm text-ink-soft empty:hidden">
              {!canPayOnline
                ? null
                : anonymous
                  ? "Your card will still ask for a name. We keep it private."
                  : activeProject
                    ? "We’ll show your name and gift on the program’s page."
                    : null}
            </p>
          </div>

          {canPayOnline ? (
            <fieldset aria-describedby="reports-note">
              <legend className="mb-2.5 text-sm font-semibold text-ink">
                Send my receipt and show me how my gift helped
              </legend>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    ["email", "By email"],
                    ["phone", "By phone"],
                  ] as const
                ).map(([way, label]) => (
                  <label
                    key={way}
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-2.5 text-sm sm:px-3.5 font-semibold text-ink transition-all",
                      reportsBy[way]
                        ? "border-ink bg-alabaster"
                        : "border-stone-deep hover:border-gold"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={reportsBy[way]}
                      onChange={(e) => setReportsBy({ ...reportsBy, [way]: e.target.checked })}
                      className="h-5 w-5 shrink-0 accent-ink"
                    />
                    {label}
                  </label>
                ))}
              </div>
              <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-2 px-2.5 text-sm font-semibold text-ink sm:px-3.5">
                <input
                  type="checkbox"
                  checked={noReports}
                  onChange={() => setReportsBy({ email: noReports, phone: false })}
                  className="h-5 w-5 shrink-0 accent-ink"
                />
                No thanks
              </label>
              <p
                id="reports-note"
                aria-live="polite"
                className="mt-1 text-sm text-ink-soft empty:hidden"
              >
                {reportsBy.phone ? "Add your number on the next page. " : null}
                {/* Without their email, Stripe can't send them a way to cancel. */}
                {frequency === "monthly" && !reportsBy.email
                  ? `To stop any time, write to ${email.to}. `
                  : null}
                {noReports && numericAmount >= 250
                  ? "You need a receipt to deduct a gift of $250 or more."
                  : null}
              </p>
            </fieldset>
          ) : null}

          {/* Primary Action */}
          {validation.valid && !canPayOnline ? (
            <div className="grid gap-3">
              <a href={email.href} className="btn-primary w-full !min-h-13 !text-base">
                <Mail className="h-4 w-4 text-gold-light" aria-hidden="true" />
                Email us to give {formattedCtaAmount}
              </a>
              <div className="rounded-xl border border-stone-deep/80 bg-alabaster p-4 text-sm text-ink-soft">
                <p className="mb-3 leading-relaxed">
                  This opens an email to{" "}
                  <strong className="font-semibold text-ink">{email.to}</strong>. We’ll reply within
                  2 days with how to pay and your tax receipt details.
                </p>
                <CopyEmailActions email={email.to} subject={email.subject} body={email.body} />
              </div>
            </div>
          ) : (
            <button type="submit" className="btn-primary w-full !min-h-13 !text-base">
              Donate {formattedCtaAmount}
              {validation.valid ? (
                <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
              ) : null}
            </button>
          )}
        </div>
      ) : null}
    </form>
  );
}
