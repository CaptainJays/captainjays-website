# captainjays.net

Marketing site for Captain Jay's Fish & Chicken — Next.js 16 (App Router, Cache Components) + Sanity Studio at `/admin`, Tailwind 4, Bun.

## Run it

```bash
bun install        # bun only — npm breaks the Studio (see AGENTS.md)
bun run dev        # http://localhost:3000, Studio at /admin
bun run build && bun run start
bun run typegen    # after any schema or GROQ change
```

Copy `.env.example` to `.env.local` and fill in the Sanity project id, dataset and a Viewer token.

## What marketing edits in Sanity (`/admin`)

| Where | What |
| --- | --- |
| **Site** | Logo, Order Now URL, phone/email, app store links, Shopify URL, newsletter strip (set an email-provider form URL to turn the signup form on) |
| **Pages → Home** | Homepage sections in order: hero carousel (up to 3 slides, optional video, start/end dates), ticker, best sellers, The Market band, store finder, rewards band, promo cards, news |
| **Fried Menu / Fresh Market Menu** | Categories (photo, blurb, order) and their items (photo, description, size options, badge). Tick **Best seller (homepage)** to put an item in the homepage row. No prices — they live in online ordering. |
| **Locations** | One document per store: address, phone, map coordinates, hours, Fresh Market / EBT flags, online-ordering link, FAQs |
| **Blog → Posts** | News and answer-first articles |
| **Announcements** | The blue bar above the header |

Routes built from that content: `/menu/fried`, `/menu/fresh`, `/menu/<menu>/<category>`, `/locations`, `/locations/<store>`, plus any Sanity page (`/rewards`, `/catering`, `/about`, `/contact`, …).

## Seeding

`scripts/seed/` loads the launch content (stores, curated menus, homepage, pages, blog). It overwrites seeded documents, so only re-run it before editors start working in Studio.

```bash
SEED_IMAGES=<folder with manifest.json> SEED_CONTENT=<content.json> \
  bunx sanity exec scripts/seed/seed.ts --with-user-token
```

## SEO / AEO

Per-page metadata and canonicals; JSON-LD for Organization, WebSite, Restaurant (+ GroceryStore for Fresh Markets), Menu, FAQPage, BreadcrumbList; `sitemap.xml` covers menus, categories and every store; `/llms.txt` lists pages, menus and all stores for AI answer engines.
