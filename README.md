# Habesha Impact Fund — Official Website (`habeshaimpact.org`)

Official website for **Habesha Impact Fund**, an approved U.S. 501(c)(3) tax-exempt nonprofit organization connecting donors with verified humanitarian relief and family self-reliance initiatives in Ethiopia.

---

## Core Principles

- **Founded in the USA · Approved 501(c)(3):** Governed by an accredited Board of Directors in full compliance with U.S. federal and state nonprofit regulations.
- **100% Direct Impact (`0%` Fees Deducted):** Every dollar donated goes directly to people in need, with official tax-deductible receipts issued to donors.
- **Approved Ethiopian Nonprofit Partners:** Funds are deployed through legally registered nonprofits in Ethiopia under structured agreements, continuous follow-up, donor impact updates, and published annual reports.
- **Streamlined 4-Page Architecture:**
  1. **`/` (Home)** — Full-bleed portrait hero with frosted-glass mission plate, 100% / 501(c)(3) / Verified trust strip, 4 sample showcases of initial focus areas, 3-step accountability model, and closing CTA.
  2. **`/about` (About & How It Works)** — Concise overview of U.S. governance, Ethiopian nonprofit partner verification, and annual reporting.
  3. **`/donate` (Donate)** — Credit card giving selector + Corporate & Bank Transfer instructions (`donation@habeshaimpact.org`).
  4. **`/contact` (Contact)** — Direct donor (`donation@habeshaimpact.org`) and general/partnership (`info@habeshaimpact.org`) channels + validated contact form.

---

## Local Development & Verification

```bash
npm install
cp .env.example .env.local
npm run dev
```

```bash
npm run typecheck    # TypeScript check
npm run lint         # ESLint check
npm test             # Vitest unit & integration suite
npm run build        # Production Next.js build
npm run test:e2e     # Playwright end-to-end suite
```

---

## Activating Credit Card Checkout

When your Stripe Payment Link (or hosted credit card checkout URL) is ready, set two variables in Vercel Project Settings → Environment Variables:

```env
NEXT_PUBLIC_DONATION_PROVIDER="stripe_payment_link"
NEXT_PUBLIC_DONATION_GENERAL_URL="https://buy.stripe.com/your-live-link"
```
