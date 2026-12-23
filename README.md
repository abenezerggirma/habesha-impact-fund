# Habesha Impact Fund — Official Website

Official website for **Habesha Impact Fund**, an approved U.S. 501(c)(3) tax-exempt nonprofit dedicated to humanitarian relief and homelessness prevention in Ethiopia (`habeshaimpact.org`).

## Three Core Humanitarian Programs

1. **Feeding the Homeless & Poor** (`/projects/feed-the-homeless`) — Freshly cooked hot Ethiopian meals and clean bottled drinking water served with dignity to unhoused neighbors, elders, and impoverished families.
2. **Sheltering Elders & the Poor** (`/projects/shelter-elders-and-poor`) — Rebuilding collapsing, rain-damaged dwellings into dry, weatherproof, lockable homes with clean interiors and warm bedding for vulnerable elders.
3. **Sponsoring Children, Elders & Widowed Mothers** (`/projects/sponsor-vulnerable-families`) — Monthly food staples, rent/shelter continuity, health care, and school essentials that stop families, elders, and widowed mothers from falling into street homelessness.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Editorial hero with live field footage, 3-program continuum of care, interactive field film showcase, and 100% Direct-to-Impact ledger |
| `/projects` | Overview of all three active humanitarian programs |
| `/projects/[slug]` | Dedicated program detail page with full field documentary player, photo gallery, before/after restoration proof, and direct program giving card |
| `/transparency` | Detailed breakdown of the 100% Direct-to-Program model, Board-funded operations, and Ethiopian partner controls |
| `/about` | Organization background, governance principles, beneficiary dignity standards, and local NGO partnership inquiry |
| `/donate` | One-time and monthly donation suite with program designation plus Corporate Matching & Benevity instructions |
| `/contact` | Direct donor/partnership desks and validated contact form |

## Media Assets

- **Field Photographs:** `public/media/photos/*.jpg` (extracted and cleanly framed directly from real field footage in Ethiopia)
- **Field Videos:** `public/media/videos/*-loop.mp4` (lightweight silent ambient previews) and `public/media/videos/*-full.mp4` (web-optimized progressive H.264/AAC documentaries with audio)
- Raw source `.mov` files in `photos_videos/` are excluded via `.gitignore`.

## Configuring Online Checkout

Until a hosted checkout URL is configured, the giving form coordinates gifts and 501(c)(3) tax receipts cleanly via pre-addressed email (`donation@habeshaimpact.org`). To enable hosted online checkout (e.g., Zeffy, Stripe Payment Link, or PayPal), set in `.env.local` or Vercel Environment Variables:

```env
NEXT_PUBLIC_DONATION_PROVIDER="external_hosted"
NEXT_PUBLIC_DONATION_GENERAL_URL="https://your-hosted-checkout-url"
NEXT_PUBLIC_DONATION_MONTHLY_URL="https://your-monthly-checkout-url"
NEXT_PUBLIC_DONATION_SUPPORTS_RECURRING="true"
```

## Development & Verification

```bash
npm install
npm run dev
```

CI & quality verification suite:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```
