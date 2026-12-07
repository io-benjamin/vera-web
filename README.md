# Vera website (tryvera.dev)

Marketing site for Vera: organic local SEO and practical AI for small businesses. Next.js 14 App Router, Tailwind, Supabase.

## Develop

```bash
npm install
npm run dev
```

## Where things live

- `lib/site.ts`: business facts, navigation, prices, FAQs and case studies. Edit prices and contact details here.
- `app/globals.css`: brand colors (Forest & Cream) as CSS variables.
- `app/(site)/`: the marketing pages, each its own route. `app/(site)/site.css` holds the site's styles.
- `components/`: header, footer, the animated pieces (`MapClimb`, `ProfileMeter`, `MissedCallDemo`) and forms.
- `app/api/check`: the free website check (uses `lib/auditor.ts`). `app/api/contact`: the contact form.
- `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, `lib/schema.ts`: search setup and structured data.

## Supabase

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then run `supabase-migration.sql` and `supabase/site-migration.sql` in the SQL editor. Without them, the contact form shows the email address instead and the website check still works.

The previous one-page design is kept on the `archive/original-site` branch.
