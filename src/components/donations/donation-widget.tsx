"use client";

import * as React from "react";
import {
  SUGGESTED_DONATION_AMOUNTS,
  resolveDonationCheckout,
  validateDonationAmount,
} from "@/lib/donations";
import { formatCurrency } from "@/lib/utils";
import { DonationFrequency, ShowcaseArea } from "@/types";
import { CreditCard, ExternalLink, Mail, ShieldCheck } from "lucide-react";

interface DonationWidgetProps {
  showcases: ShowcaseArea[];
  initialFocusSlug?: string;
}

export function DonationWidget({
  showcases,
  initialFocusSlug,
}: DonationWidgetProps) {
  const validInitialSlug = showcases.some((s) => s.slug === initialFocusSlug)
    ? (initialFocusSlug as string)
    : "general";

  const [frequency, setFrequency] =
    React.useState<DonationFrequency>("one-time");
  const [selectedPreset, setSelectedPreset] = React.useState<number | "custom">(
    100
  );
  const [customAmount, setCustomAmount] = React.useState<string>("");
  const [designation, setDesignation] =
    React.useState<string>(validInitialSlug);

  const effectiveAmount =
    selectedPreset === "custom" ? Number(customAmount) : selectedPreset;

  const amountValidation = validateDonationAmount(effectiveAmount);

  const resolution = React.useMemo(
    () =>
      resolveDonationCheckout({
        amount: amountValidation.valid ? effectiveAmount : undefined,
        frequency,
        designation,
      }),
    [amountValidation.valid, effectiveAmount, frequency, designation]
  );

  React.useEffect(() => {
    if (!resolution.supportsRecurring && frequency === "monthly") {
      setFrequency("one-time");
    }
  }, [resolution.supportsRecurring, frequency]);

  const formattedSelected = amountValidation.valid
    ? formatCurrency(effectiveAmount)
    : "$100";

  const directEmailHref = `mailto:${resolution.donationEmail}?subject=${encodeURIComponent(
    `Tax-Deductible Contribution (${formattedSelected}) — ${resolution.designationLabel}`
  )}&body=${encodeURIComponent(
    `Hello Habesha Impact Fund Team,\n\nI would like to make a ${formattedSelected} contribution toward: ${resolution.designationLabel}.\n\nPlease share the credit card payment link or banking details along with my 501(c)(3) tax receipt instructions.\n\nThank you.`
  )}`;

  return (
    <div className="v2-form-card grid gap-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e2d6] pb-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#e6efe9] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1f4d36]">
          <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Credit Card Giving</span>
        </div>
        <span className="text-[12px] font-medium text-[#1f4d36]">
          100% to people in need · 0% fees
        </span>
      </div>

      {/* 1. Amount Selector */}
      <div className="grid gap-3">
        <label className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6b736e]">
          Select amount (USD)
        </label>
        <div
          className="grid grid-cols-3 gap-2.5 sm:grid-cols-6"
          role="group"
          aria-label="Suggested donation amounts"
        >
          {SUGGESTED_DONATION_AMOUNTS.map((amt) => {
            const isSelected = selectedPreset === amt;
            return (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setSelectedPreset(amt);
                  setCustomAmount("");
                }}
                aria-pressed={isSelected}
                className={`hv-num flex h-12 items-center justify-center rounded-full border text-[14px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4d36] ${
                  isSelected
                    ? "border-[#1f4d36] bg-[#1f4d36] text-[#f4f7f3] shadow-xs"
                    : "border-[#e6e2d6] bg-white text-[#0d1410] hover:border-[#1f4d36]/50 hover:bg-[#f6f4ee]"
                }`}
              >
                {formatCurrency(amt)}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setSelectedPreset("custom")}
            aria-pressed={selectedPreset === "custom"}
            className={`flex h-12 items-center justify-center rounded-full border text-[13.5px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4d36] ${
              selectedPreset === "custom"
                ? "border-[#1f4d36] bg-[#1f4d36] text-[#f4f7f3] shadow-xs"
                : "border-[#e6e2d6] bg-white text-[#0d1410] hover:border-[#1f4d36]/50 hover:bg-[#f6f4ee]"
            }`}
          >
            Custom
          </button>
        </div>

        {selectedPreset === "custom" ? (
          <div className="mt-1">
            <label
              htmlFor="custom-donation-amount"
              className="mb-1.5 block text-xs font-medium text-[#2d3531]"
            >
              Custom Amount (USD)
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm font-medium text-[#6b736e]">
                $
              </span>
              <input
                id="custom-donation-amount"
                type="number"
                min={5}
                max={100000}
                step={1}
                placeholder="Enter amount (e.g. 150)"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="flex h-12 w-full rounded-xl border border-[#e6e2d6] bg-white pr-4 pl-8 text-sm text-[#0d1410] focus:border-[#1f4d36] focus:outline-none focus:ring-2 focus:ring-[#1f4d36]/20"
              />
            </div>
            {!amountValidation.valid && customAmount.length > 0 ? (
              <p
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {amountValidation.error}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* 2. Optional Focus Preference */}
      <div className="grid gap-2">
        <label
          htmlFor="donation-designation"
          className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6b736e]"
        >
          Focus area
        </label>
        <select
          id="donation-designation"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          className="flex h-12 w-full rounded-xl border border-[#e6e2d6] bg-white px-4 text-[14.5px] text-[#0d1410] focus:border-[#1f4d36] focus:outline-none focus:ring-2 focus:ring-[#1f4d36]/20"
        >
          <option value="general">
            Where Most Needed (100% Direct Impact)
          </option>
          {showcases.map((item) => (
            <option key={item.id} value={item.slug}>
              {item.title}
            </option>
          ))}
        </select>
      </div>

      {/* 3. Action Panel */}
      <div className="rounded-2xl border border-[#e6e2d6] bg-[#f6f4ee] p-5">
        {resolution.isConfigured &&
        resolution.checkoutUrl &&
        amountValidation.valid ? (
          <div className="grid gap-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#6b736e]">Your gift</span>
              <span className="hv-display text-2xl font-medium text-[#0d1410]">
                {formatCurrency(effectiveAmount)}
              </span>
            </div>

            <a
              href={resolution.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hv-btn-primary w-full justify-center py-4 text-[15px]"
            >
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>
                Donate {formatCurrency(effectiveAmount)} by Credit Card
              </span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <p className="text-center text-xs text-[#6b736e]">
              {resolution.statusMessage}
            </p>
          </div>
        ) : (
          <div role="status" aria-live="polite" className="grid gap-4">
            <div className="flex items-baseline justify-between border-b border-[#e6e2d6] pb-3">
              <span className="text-sm text-[#6b736e]">Selected gift</span>
              <span className="hv-display text-2xl font-medium text-[#0d1410]">
                {formattedSelected}
              </span>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#2d3531]">
              {resolution.statusMessage}
            </p>

            <a
              href={directEmailHref}
              className="hv-btn-primary w-full justify-center py-4 text-[15px]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>
                Complete {formattedSelected} Gift via{" "}
                {resolution.donationEmail}
              </span>
            </a>
          </div>
        )}
      </div>

      {/* 4. 501(c)(3) Tax Receipt Assurance */}
      <div className="flex items-start gap-3 text-[12.5px] leading-relaxed text-[#6b736e]">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-[#1f4d36]"
          aria-hidden="true"
        />
        <p className="m-0">{resolution.taxDisclaimer}</p>
      </div>
    </div>
  );
}
