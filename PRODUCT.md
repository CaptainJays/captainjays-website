# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Hungry local customers** in Metro Detroit and Grand Rapids, mostly on phones, often deciding what to eat right now. Job: pick something, find the nearest store, and order pickup or delivery fast.
- **Fresh Market shoppers** buying raw seafood, poultry and essentials, many paying with EBT. Job: confirm the market near them carries what they want and accepts EBT, and learn how "You Buy, We Fry" works.
- **Catering and group buyers** (offices, churches, family events, game days). Job: see what trays and bulk packs exist and reach a store.
- **Marketing team** (non-developers) editing hero campaigns, menu items and photos, announcements and blog posts in Sanity Studio at `/admin` with no deploy.

## Product Purpose

captainjays.net is the marketing site for Captain Jay's Fish & Chicken. It exists to send customers to ordering (Paytronix, `https://captainjays.orderexperience.net`), to help them find a store, and to show both menus as real crawlable HTML. Success = order clicks, store-page visits, and ranking for local "fish and chicken near me" / "EBT seafood market" searches, including in AI answer engines.

## Positioning

A Detroit-born fish and chicken chain with two formats under one name: the fried restaurant (wings, wing dings, tenders, fish, shrimp, combos) and the Fresh Market, where you buy fresh seafood or poultry and they fry it for you ("You Buy, We Fry"), with EBT accepted at participating markets. No other chain in the market pairs a fry kitchen with a fresh seafood counter.

## Operating Context

- Ordering, prices, carts, accounts and rewards balances live in Paytronix (web + Captain Jay's app on App Store / Google Play). The marketing site never shows prices; it says "Prices vary by location" and deep-links to order.
- Seasonings, breadings and merch are sold on the Shopify store (external link).
- Catering is ordered by phone or an inquiry form (Sanity form document), not online checkout.
- Content is edited in Sanity (project `s27s286x`, dataset `production`); pages are built from modules.

## Capabilities and Constraints

- Stack: Next.js 16 App Router + Sanity 6 (SanityPress TypeGen base), Tailwind 4, Bun. Install with bun only.
- One homepage. Two menus: `/menu/fried`, `/menu/fresh` with per-category URLs. No item detail pages, no prices.
- One indexable page per location with Restaurant JSON-LD; FAQPage on locations and blog.
- Undecided: final per-store Paytronix URL pattern, exact EBT flags per store, app store URLs (to confirm from live site/research).

## Brand Commitments

- Name: "Captain Jay's Fish & Chicken". Slogan "You Buy, We Fry®".
- Locked in the September 2026 plan (`docs/research/captainjays-website-research.html` §14): Honolulu Blue #0076B6 (Detroit Lions blue) primary with Navy, logo gold #FCC917 CTAs, Red rationed to promos, Cream and Seafoam for the Fresh Market; Bebas Neue + Inter; CAVA-style floating pill header; CAVA homepage structure.
- Tone: bold, not childish. Real food photography, no mascots or cartoon illustration, no bouncy motion.

## Evidence on Hand

- Real food photography supplied by the owner (menu items, hero shots, desserts, app store screens, retail bottles), loaded into Sanity. Plus images on the current captainjays.net.
- Store list, menus and story from the live site (scraped to `docs/research/captainjays-live/`, git-ignored).
- No testimonials, review counts, awards or sales figures are on hand. Do not invent them.

## Product Principles

1. Order is always one tap away. Every screen has a path to Paytronix.
2. Menus and stores are real HTML pages. They are the SEO and AEO surface.
3. Marketing can change it without a developer. Anything that changes per campaign lives in Sanity.
4. EBT and the Fresh Market are visible without a toggle. Plain words, no stigma.
5. Fast on a mid-range phone on 4G. Photo-heavy, but the first image is the LCP and nothing blocks it.

## Accessibility & Inclusion

WCAG 2.2 AA. Respect reduced motion (carousel and marquee stop). Lighthouse targets before launch: Accessibility 100, SEO 100, mobile Performance ≥ 90.
