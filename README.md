# mudrovaxis-app

SEO focused Next.js website for **Mudrovaxis App**, an AI trading platform. Dark fintech theme, conversion focused copy, and honest risk disclosure built in.

## Tech Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v4
- lucide-react icons
- No other dependencies

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build` then `npm start`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, what is, 7 features, how it works, get started, live market data, why, security, reviews, FAQ, CTA |
| `/ai-trading-chart-analysis/` | Keyword landing page |
| `/ai-trading-platform/` | Keyword landing page |
| `/automated-trading-system/` | Keyword landing page |
| `/automated-trading-software/` | Keyword landing page |
| `/ai-trading-assistant/` | Keyword landing page |
| `/privacy-policy/` | Legal |
| `/risk-disclaimer/` | Legal |
| `/terms-and-conditions/` | Legal |

## SEO Included

- Unique title, meta description, canonical, and Open Graph tags per page
- `sitemap.xml` and `robots.txt` (generated from `app/sitemap.ts` and `app/robots.ts`)
- JSON-LD: Organization, WebSite, and FAQPage schema on every page with FAQs
- Internal linking silo between the 5 keyword pages and the home page
- Semantic HTML, accessible accordion, skip to content link

## Before You Go Live (Checklist)

1. **Domain:** Set `NEXT_PUBLIC_SITE_URL` to your real domain (defaults to `http://localhost:3000`). Used for canonicals, sitemap, and robots.
2. **Email:** Replace `support@mudrovaxis-app.com` in `lib/site.ts` with a real inbox.
3. **Signup:** `/signup` has a working form that opens an email request to your support inbox. When you have a backend or email list, connect the form in `components/signup-form.tsx` to it.
4. **Live market data:** The ticker fetches real prices from the Binance public API and falls back to clearly labeled demo values when the feed is unreachable.
5. **Reviews:** The testimonials in `components/reviews.tsx` are placeholders. Replace them with real trader feedback before launch. Never publish fake reviews.
6. **Legal review:** Have the Privacy Policy, Terms And Conditions, and Risk Disclaimer reviewed by a qualified lawyer in your jurisdiction before going live. Update the "Last Updated" dates when you do.
7. **Security claims:** Verify the security statements in the Security And Trust section and Privacy Policy match your actual infrastructure.
8. **Pricing:** FAQ answers mention plans generically. Update once you have real pricing.

## Content Rules Followed

- Conversational tone, contractions, simple language
- Title case headings, no em dashes, no AI fluff words
- No guaranteed profit claims, risk disclaimers on every page
- Features explained with what + why it matters
