# Habesha Impact — Official Website

Official website for **Habesha Impact**, an approved U.S. 501(c)(3) tax-exempt nonprofit dedicated to humanitarian relief and homelessness prevention in Ethiopia (`habeshaimpact.org`).

## Projects

1. **Sponsor a child or an elder** (`/projects/sponsor-vulnerable-families`): $10 a month, or $120 once for a year.
2. **Shelter a mother, an elder or a family** (`/projects/shelter-elders-and-poor`): from $150.
3. **Help someone eat today** (`/projects/feed-the-homeless`): from $25 for 20 people, in the donor's or their family's name.
4. **Help a mother start a small business** (`/projects/help-mothers-start-a-business`): from $150.

Wording, photos and gift amounts live in `src/content/projects.ts`. Every "feeds N people" figure comes from `MEAL_COST` there.

The donors thanked in the homepage card and on the General Fund page live in `src/content/top-donors.ts`. Add a name only with the donor's OK, and black out every private detail on a receipt before the picture goes in `public/`.

## Pages

| Route              | Purpose                                                           |
| ------------------ | ----------------------------------------------------------------- |
| `/`                | Opening, two featured causes, how it works                        |
| `/projects`        | General Fund button, then the four causes                         |
| `/projects/[slug]` | One project: film, need, steps, photos and giving form            |
| `/transparency`    | Where the money goes, and what donors hear back                   |
| `/about`           | Our story, who we are, what one coffee buys, and common questions |
| `/donate`          | Ways to give; Zelle shows once `organization.zelleEmail` is set   |
| `/donate/give`     | The online form (step 1 of 2); one project with `?project=slug`   |
| `/contact`         | Email addresses and contact form                                  |

## Media Assets

- **Photos:** `public/media/photos/*.jpg`
- **Films:** `public/media/videos/*-loop.mp4` (silent previews) and `public/media/videos/*-full.mp4` (full films with sound)
- **Logo:** ready-to-use files are in `logo-files/`. The site draws it in `src/components/layout/brand-mark.tsx`; `src/app/icon.svg`, `src/app/apple-icon.png`, `public/favicon.ico`, `public/logos/` and `src/app/opengraph-image.png` hold copies to update if it changes.
- Raw source `.mov` files in `photos_videos/` are excluded via `.gitignore`.

## Configuring Online Checkout

The donate form opens a Stripe payment page for any amount, once or monthly. It needs one server-side setting, `HABESHA_STRIPE_SECRET_KEY`, in `.env.local` or the Vercel environment variables. Redeploy after changing it.

- Without a key, gifts go by email to `donation@habeshaimpact.org`.
- A practice key (`sk_test_`, `rk_test_`) takes no real money, and the site ignores it on the public Vercel deployment.
- Each gift carries its project (or the General Fund), who the donor wants to help, the donor’s name or “Anonymous”, and how to send reports. Stripe shows them under Metadata.
- Each project page lists its 10 newest online gifts, and asks Stripe again every 5 minutes. To hide or fix a name, edit `name` under Metadata in Stripe. A restricted key (`rk_`) also needs read access to payments and subscriptions.
- `src/app/api/donate/route.ts` checks the gift and `src/lib/donations/stripe.ts` talks to Stripe.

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
