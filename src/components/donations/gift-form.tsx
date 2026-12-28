"use client";

import * as React from "react";
import { ArrowUpRight, ChevronDown, HeartHandshake, Mail } from "lucide-react";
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
}

interface GiftFormProps {
  /** Omit for the General Fund. */
  project?: GiftFormProjectOption;
  /** Lets a General Fund donor name a cause. The amounts stay as they are. */
  causes?: GiftFormProjectOption[];
  initialAmount?: number;
  initialFrequency?: DonationFrequency;
  /** Opens Stripe through /api/donate. Without it, gifts go by email. */
  canPayOnline?: boolean;
  /** On the "Step 1 of 2" page, the button leads on to step 2. */
  inSteps?: boolean;
}

/** How often, asked in the words of the project. */
const HOW_OFTEN: Record<string, string> = {
  "sponsor-vulnerable-families": "Every month, or a year at once?",
  "feed-the-homeless": "Give meals once, or every month?",
  "shelter-elders-and-poor": "Help fix one home, or one every month?",
  "help-mothers-start-a-business": "Back one mother, or one every month?",
};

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

/** Monthly suggests the smaller amount: $25, or the project's lowest. One-time suggests the middle one. */
const defaultAmountFor = (
  project: GiftFormProjectOption | undefined,
  frequency: DonationFrequency
): number => {
  const amounts = amountsFor(project);
  if (frequency === "monthly") return amounts.includes(25) ? 25 : amounts[0]!;
  return amounts.includes(50) ? 50 : (amounts[1] ?? amounts[0]!);
};

export function GiftForm({
  project,
  causes,
  initialAmount,
  initialFrequency = "one-time",
  canPayOnline = false,
  inSteps = false,
}: GiftFormProps) {
  const [chosenFrequency, setFrequency] = React.useState<DonationFrequency>(initialFrequency);
  const [name, setName] = React.useState("");
  const [anonymous, setAnonymous] = React.useState(false);
  const [dedication, setDedication] = React.useState("");
  const [causeSlug, setCauseSlug] = React.useState("");
  /** Where the gift goes. The amounts on offer always follow `project`. */
  const fund = project ?? causes?.find((cause) => cause.slug === causeSlug);
  const [sponsorChoice, setSponsorChoice] = React.useState<GiftRequest["helping"]>("");
  const [reportsBy, setReportsBy] = React.useState({ email: true, phone: false });
  const noReports = !reportsBy.email && !reportsBy.phone;

  const presetAmounts = amountsFor(project);
  // A donor who comes back with another amount keeps it, so the plans step aside.
  const keepsAmount =
    initialAmount !== undefined &&
    !plansFor(project).some(
      (tier) => tier.amount === initialAmount && tier.frequency === initialFrequency
    );
  const plans = keepsAmount ? [] : plansFor(project);
  const defaultPreset = defaultAmountFor(project, chosenFrequency);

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
  const canChooseWho = fund?.slug === "sponsor-vulnerable-families";
  const howOften =
    (canChooseWho && !plan ? null : HOW_OFTEN[project?.slug ?? ""]) ?? "Give once, or every month?";
  const helping = canChooseWho ? sponsorChoice : "";
  const validation = validateDonationAmount(numericAmount);

  const gift: GiftRequest = {
    program: fund?.slug ?? "",
    amount: numericAmount,
    frequency,
    helping,
    name: anonymous ? "Anonymous" : name,
    dedication,
    ...reportsBy,
  };
  const email = giftEmail({ ...gift, project: fund });

  // What the chosen amount does, in one line
  const impactNote = React.useMemo(() => {
    const amountForNote = validation.valid ? numericAmount : defaultPreset;
    if (!fund) {
      return "Can help a child or an elder, give hot meals, make a home safe, or start a mother’s small business.";
    }
    if (fund.slug === "feed-the-homeless") {
      const people = Math.floor(amountForNote / MEAL_COST);
      const feeds = `Feeds ${people.toLocaleString("en-US")} people a hot meal`;
      return frequency === "monthly"
        ? `${feeds} every month. That’s ${(people * 12).toLocaleString("en-US")} meals a year.`
        : `${feeds}.`;
    }
    if (canChooseWho && !plan) return fund.tagline;
    const tier = [...(fund.impactTiers ?? [])]
      .sort((a, b) => b.amount - a.amount)
      .find((t) => amountForNote >= t.amount);
    if (!tier) return fund.tagline;
    if (helping) return `${tier.title.replace("one person", helping)}.`;
    return `${tier.title}. ${tier.detail}`;
  }, [
    fund,
    plan,
    canChooseWho,
    defaultPreset,
    frequency,
    helping,
    numericAmount,
    validation.valid,
  ]);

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
        } else if (window.location.pathname === "/donate/give") {
          // Going back from Stripe then finds this gift still filled in.
          window.history.replaceState(null, "", giftPath(gift));
        }
      }}
      noValidate
      className="grid gap-7"
    >
      <input type="hidden" name="gift" value={JSON.stringify(gift)} />
      <fieldset hidden={plans.length > 0}>
        <legend className={QUESTION}>{howOften}</legend>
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
        <legend className={QUESTION}>{plan ? howOften : "How much?"}</legend>
        <div
          className={cn(
            "grid gap-2.5",
            plan
              ? "grid-cols-2"
              : presetAmounts.length === 3
                ? "grid-cols-4"
                : presetAmounts.length === 4
                  ? "grid-cols-2 sm:grid-cols-5"
                  : "grid-cols-3"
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
                    <Months filled={planPeriod === "every month" ? 12 : "bar"} checked={checked} />
                  </>
                ) : null}
              </label>
            );
          })}
          <label
            hidden={plan !== null}
            className={cn(
              "flex min-h-12 items-center justify-center rounded-xl text-sm font-semibold",
              presetAmounts.length === 4 && "max-sm:col-span-2",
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

      {!project && causes ? (
        <div>
          <label htmlFor="gift-cause" className={cn(QUESTION, "block")}>
            How should we use your gift?
          </label>
          <select
            id="gift-cause"
            value={causeSlug}
            onChange={(e) => setCauseSlug(e.target.value)}
            aria-describedby="gift-cause-note"
            className="input-clean"
          >
            <option value="">General Fund</option>
            {causes.map((cause) => (
              <option key={cause.slug} value={cause.slug}>
                {cause.title}
              </option>
            ))}
          </select>
          <p id="gift-cause-note" className="mt-1.5 text-sm text-ink-soft">
            Not sure? Leave it as it is, and we’ll use it where it’s needed most.
          </p>
        </div>
      ) : null}

      {/* Live Impact Context */}
      <div className="rounded-xl border border-gold-light/80 bg-gold-tint/85 p-4">
        <div className="flex items-start gap-3">
          <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
          <div className="text-sm leading-relaxed text-ink-soft">
            <p className="text-base font-semibold text-ink">{impactNote}</p>
            <p className="mt-1">
              {fund ? "Every dollar goes to this." : "Every dollar goes to people."} Tax-deductible
              in the U.S.
            </p>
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
              : fund
                ? "We’ll show your name and gift on the project’s page."
                : null}
        </p>
        <details className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-gold-deep [&::-webkit-details-marker]:hidden">
            Dedicate this gift <span className="font-normal text-muted">(optional)</span>
            <ChevronDown
              className="h-4 w-4 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <label htmlFor="gift-dedication" className="mb-2 block text-sm font-semibold text-ink">
            In honor or in memory of
          </label>
          <input
            id="gift-dedication"
            type="text"
            maxLength={80}
            value={dedication}
            onChange={(e) => setDedication(e.target.value)}
            className="input-clean"
          />
        </details>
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
                  reportsBy[way] ? "border-ink bg-alabaster" : "border-stone-deep hover:border-gold"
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
              This opens an email to <strong className="font-semibold text-ink">{email.to}</strong>.
              We’ll reply within 2 days with how to pay and your tax receipt details.
            </p>
            <CopyEmailActions email={email.to} subject={email.subject} body={email.body} />
          </div>
        </div>
      ) : (
        <div>
          <button type="submit" className="btn-primary w-full !min-h-13 !text-base">
            {inSteps ? "Continue to checkout" : `Donate ${formattedCtaAmount}`}
            {validation.valid ? (
              <ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />
            ) : null}
          </button>
          {inSteps && validation.valid ? (
            <p aria-live="polite" className="mt-3 text-center text-sm text-ink-soft">
              Step 2: pay {formatCurrency(numericAmount)}
              {frequency === "monthly" ? " every month" : " once"} on Stripe’s secure page.
            </p>
          ) : null}
        </div>
      )}
    </form>
  );
}
