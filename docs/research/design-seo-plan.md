# Captain Jay's Fish & Chicken — Design, SEO & Marketing Plan

_Research date: 2026-11-24. Inputs: audit of captainjays.net and its satellite sites, study of competitor sites (Popeyes, Raising Cane's, Wingstop, Church's, Long John Silver's, Chick-fil-A, Bojangles, sweetgreen, Shake Shack), and current (2026) Google / web.dev / BrightLocal guidance._

---

## 0. TL;DR

1. **Kill the ordering middleman.** Every store becomes a Sanity `location` document holding its Paytronix order URL. "Order Now" deep-links straight to the customer's saved store. No more `captainjays.orderexperience.net/locations` chooser.
2. **One crawlable page per store** (`/locations/{city}/{slug}`) with address, phone, hours and `Restaurant` JSON-LD. This is the single biggest SEO win, because today there are zero indexable location pages.
3. **Text menus, not JPGs of TV boards.** Today the menu is invisible to Google and AI assistants.
4. **Design direction: "Detroit market energy, premium restraint."** Bold condensed type, brand-color bands, cut-out food with CSS 3D tilt, native CSS scroll animations. No heavy JS 3D, no auto-rotating carousels.
5. **Lean into what's unique:** "You Buy, We Fry®", World's Famous Lemon Pepper Chicken, fresh market by the pound, Detroit since 2003. Competitors can't claim these.
6. **Reviews are the weak spot** (about 3.7★ average, <1% response rate on Google as of mid-2025). A review-reply and QR review-ask process matters more than any widget.

---

## 1. What we found on the current presence

**Brand facts (for About page, schema, and AI entity clarity)**
- Name: **Captain Jay's Fish & Chicken**. Detroit, MI, founded **2003**. HQ mail: PO Box 7157, Dearborn, MI 48121. Phone (313) 281-4006.
- About **32 Michigan stores** (store numbers #101–#137 with gaps), Metro Detroit plus Grand Rapids.
- Taglines: "Home of You Buy, We Fry®", "World's Famous Lemon Pepper Chicken", "From Our Family to Yours".
- Positioning: fried fish and chicken **plus** a fresh market (raw fish/chicken by the pound, fried free or for a small fee).
- Retail: seasoning shop at captainjaysretail.net (Shopify), which is a cross-sell opportunity.
- Social: facebook.com/captainjays, instagram.com/captainjays (the /mobile page wrongly links `captain_jays`), tiktok.com/@captain.jays, youtube.com/@CaptainJaysChicken, linkedin.com/company/captain-jay-s.

**Problems on the current site (WordPress 6.1)**
- H1 on the homepage reads "Welcome Mobile User". There's a separate `/mobile/` duplicate homepage.
- Menus are **images only** (`/captain-jays-fish-chicken-fried-menu/`, `/fresh-market-menu/`).
- Locator is a JS widget. No crawlable addresses.
- No meta descriptions, no Open Graph, **no JSON-LD**.
- "Talk to Us" links to a **password-protected JotForm**, so customers can't use it.
- Footer exposes a public staff admin login (`captainjays1.azurewebsites.net/Login/Login.aspx`) over plain http. **Remove.**
- Hiring and feedback now live on the custom ops portal `captainjaysops.prime-techai.com/careers` and `/feedback`. Those are native forms that work. Its `/order` and `/catering` links hit a staff login, which is broken for the public.

**Ordering**
- `captainjays.orderexperience.net/locations` is Paytronix. It renders store buttons in the browser, so **the per-store URLs could not be extracted from the cloud sandbox** (the egress proxy blocks both hosts and the page is client-rendered). See §8 for how to get them.
- DoorDash Storefront pages exist too (e.g. `order.online/store/...-store-106-215447`).

**Store list (from the careers page; addresses partially verified)**

| # | Cross streets | City |
|---|---|---|
| 101 | Greenfield / Joy Rd | Detroit |
| 102 | Gratiot / Harper | Detroit |
| 104 | W. Warren / Southfield Fwy | Detroit |
| 105 | Warren / Conners | Detroit |
| 106 | 7 Mile / Van Dyke | Detroit |
| 107 | Gratiot / 7 Mile | Detroit |
| 108 | Harper / Chalmers | Detroit |
| 109 | Franklin Rd | Grand Rapids |
| 110 | Greenfield / Fenkell | Detroit |
| 111 | Livernois / 6 Mile | Detroit |
| 112 | 6 Mile / Meyers | Detroit |
| 113 | 6 Mile / Grand River | Detroit |
| 114 | 8 Mile / Southfield Fwy | Detroit |
| 115 | Middle Belt / Cherry Hill | Inkster |
| 116 | Telegraph / 5 Mile | Detroit |
| 117 | Joseph Campau | Hamtramck |
| 118 | Evergreen / 10 Mile | Southfield |
| 119 | 7 Mile / Lodge Fwy | Detroit |
| 120 | Warren / St Antoine | Detroit |
| 124 | Southfield Rd / 12 Mile | Southfield |
| 126 | 9 Mile / Coolidge | Oak Park |
| 127 | 9 Mile / Kelly | Warren |
| 128 | Van Dyke / 14 Mile | Warren |
| 129 | Schoenherr / 10 Mile | Warren |
| 130 | Telegraph / Goddard | Taylor |
| 131 | Wayne Rd / Cherry Hill | Westland |
| 132 | Hall Rd | Clinton Township |
| 133 | Gratiot / 13 Mile | Roseville |
| 134 | Fort St / Eureka | Southgate |
| 135 | Telegraph / M-59 | Pontiac |
| 136 | Telegraph / Joy Rd | Detroit |
| 137 | Dix / Southfield Fwy | Lincoln Park |

Full street addresses, phones, hours and Paytronix URLs must be confirmed against each Google Business Profile before launch (NAP must match exactly).

**Brand colors:** the only confirmed hex is `#1E22AA` (royal blue, the ops portal theme). The WordPress CSS and logo couldn't be sampled from the sandbox. **We need a high-res logo (SVG or large PNG) from the owner.** The current header logo is only 200×141. Palette tokens below are a proposal to be finalised by sampling that logo.

---

## 2. What the competitors teach us

| Brand | Steal this | Skip this |
|---|---|---|
| Popeyes | Sticky orange "Order Now" pill + "Pickup at…" store chip; category tiles of cut-out food on color | `user-scalable=no` viewport |
| Raising Cane's | Store numbers shown publicly ("#718 Tupelo"), "Coming soon" stores; culture-first careers | |
| Wingstop | Flavor cards with heat meters; dark, high-contrast product photography | App-only feel |
| Church's | Coupons/deals lead the site (title literally "Menu, Coupons & Delivery") | Promo clutter |
| Long John Silver's | Per-item menu URLs (great SEO); sourcing story; rewards band | Plain visuals, which is why we can out-design them |
| Chick-fil-A | Hero slides with 3 CTAs (pickup / delivery / catering); careers path cards + crew testimonials; catering band; grouped fat footer | |
| Bojangles | E-Club signup with a free item as lead magnet; "Nearest store" local promos; biscuit story | Carousel hero |
| sweetgreen / Shake Shack | Restraint: cream canvas, 2 brand colors, pill buttons, 20–24px radii, depth from color bands not shadows | |

**Gap none of them fill:** tasteful motion. They're all carousel-plus-static. Restrained, purposeful animation is where Captain Jay's can look more premium than chains 100× its size.

---

## 3. Design system

**Direction:** Detroit market energy (bold, warm, loud type) × premium restraint (cream canvas, few colors, generous space).

**Color tokens** (Tailwind 4 `@theme`; Sanity "theme" fields pick a token *name*, never a raw hex, so nothing can clash):

| Token | Proposed | Use |
|---|---|---|
| `--color-brand` | `#1E22AA` (confirm from logo) | Primary CTAs, header, links |
| `--color-brand-ink` | darker shade of brand | Footer, dark bands |
| `--color-accent` | warm gold/yellow sampled from logo (likely ~`#FFC627`) | Highlights, price tags, "Order" pill on dark |
| `--color-heat` | red/orange (`#E4572E`-ish) | Cajun/spicy, deal badges, sparingly |
| `--color-cream` | `#FBF6EC` | Page canvas |
| `--color-ink` | `#141414` | Body text |

Every band is one of 4 surfaces (cream, brand, brand-ink, accent), and text color is derived from the surface, so editors can't create unreadable combinations.

**Type:** a condensed display face for headlines (all caps, `clamp()` sizing; e.g. a variable condensed grotesk self-hosted via `next/font/local`) plus one neutral sans for body. Max 2 families, `display: swap`.

**Shapes:** pill buttons, 20–24px card radii, no heavy shadows. Subtle grain or wave texture echoing the nautical "Captain" theme in brand-ink bands.

**Motion budget (all CSS-first, all under `prefers-reduced-motion: no-preference`):**
- Scroll reveals via `animation-timeline: view()` (fade-up, stagger). Zero JS.
- Header shrinks on scroll via `animation-timeline: scroll()`.
- Marquee ticker: "FRESH FISH • LEMON PEPPER • CAJUN • YOU BUY, WE FRY •".
- Cut-out food with pointer-driven CSS 3D tilt (`perspective()` + `rotateX/Y`, `@media (hover:hover)` only). This is the "3D" feel at near-zero cost.
- Parallax layer in the story band.
- View Transitions for menu tile → item page image morph (React 19.2 `<ViewTransition>`; check the exact Next 16 flag in `node_modules/next/dist/docs`).
- Optional: one lazy R3F/Spline object **below the fold only**, behind IntersectionObserver with a poster image. Not in the hero.

**Avoid:** auto-rotating hero carousels, autoplay hero video on mobile, scroll hijacking (Lenis/Locomotive), GSAP on everything, Lottie decoration, third-party widgets on initial load.

---

## 4. Information architecture

```
/                         Home
/menu                     Fried menu (text, by category)
/menu/{category}          Fish, Chicken, Shrimp, Wings, Sides, Family Meals, Desserts
/menu/{category}/{item}   Item page (photo, description, price range, MenuItem schema)
/fresh-market             "You Buy, We Fry" explainer + by-the-pound list
/locations                Hub: search, "use my location", all stores as plain links by city
/locations/{city}/{slug}  Store page (e.g. /locations/detroit/7-mile-van-dyke)
/deals                    Current deals hub; /deals/{slug} per deal
/rewards                  App + loyalty explainer, store badges
/catering                 Party trays, inquiry form
/careers                  Hub (styled wrapper around the ops-portal form or native rebuild)
/feedback                 Styled feedback page (replaces the locked JotForm)
/about                    Story, facts, "since 2003", press
/blog, /blog/{slug}       "Catch of the Day" content hub
/faq                      Real Q&A
/shop → captainjaysretail.net   Seasonings (outbound)
```

Slugs are human-readable and permanent. Store numbers are a field, not the slug.

---

## 5. Homepage, section by section (all Sanity modules)

1. **Announcement bar.** Current deal/promo code, dismissible, scheduled.
2. **Sticky header.** Logo · Menu · Locations · Deals · Rewards · Careers · store chip ("Ordering from #106 7 Mile") · **Order Now** pill.
3. **Hero.** Condensed headline ("DETROIT'S FISH & CHICKEN SINCE 2003"), subline, Order Now + View Menu, cut-out hero food with 3D tilt over a brand band. One LCP image, text headline (not baked into the image).
4. **Marquee ticker.**
5. **Menu category tiles.** 6–8 colored tiles, cut-out food lifts on hover.
6. **Signature spotlight.** World's Famous Lemon Pepper Chicken, split layout, View Transition to the item page.
7. **"You Buy, We Fry" explainer.** 3-step animated band (pick it, we fry it, take it home). This is the unique selling point.
8. **Deals.** Scroll-snap cards with expiry badges, then a link to all deals.
9. **Find your Captain Jay's.** Zip search / use my location, 3 nearest stores with Order / Call / Directions.
10. **Story band.** Parallax photo, "Since 2003 · 32 stores · Family-owned" counters.
11. **Rewards/app band.** Phone mockup with tilt, App Store/Play badges, email/SMS club (free side on signup).
12. **Reviews marquee.** Curated Sanity testimonials, linking out to Google.
13. **Catering CTA.**
14. **Careers teaser.** Crew photo, "Now hiring at 32 stores", Apply.
15. **From the blog.** 3 cards.
16. **FAQ accordion.**
17. **Fat footer.** Grouped links, top cities, socials, app badges, seasoning shop.
18. **Mobile only:** fixed bottom bar (Order · Locations · Deals · Rewards) with safe-area padding.

---

## 6. Sanity content model (new documents & modules)

| Document | Key fields |
|---|---|
| `location` | name, storeNumber, slug, address (street/city/state/zip), geo (lat/lng), phone, hours[] + holidayHours[], **orderUrl (Paytronix)**, doorDashUrl, googlePlaceId, photos[], localBlurb (unique copy), amenities (drive-thru, parking), isComingSoon, isOpen |
| `menuCategory` / `menuItem` | name, slug, image (cut-out), description, priceFrom, spiceLevel, tags, nutrition/allergens, featured |
| `deal` | title, slug, image, price, promoCode, validFrom, validThrough, stores[] (or all), cta (links to the Paytronix URL) |
| `testimonial` | quote, first name, store ref, source (Google/Yelp/in-store), stars, approved |
| `job` | title, store refs, employmentType, pay range, description, validThrough |
| `faq` | question, answer, scope (global/location/menu) |
| `redirect` | from, to, permanent (editor-managed 301s) |

**New modules:** `announcement-bar`, `marquee`, `menu-tiles`, `spotlight`, `steps-animated` (You Buy We Fry), `deals-carousel`, `location-finder`, `rewards-band`, `testimonial-marquee`, `careers-teaser`, `embed-form` (styled frame for the careers/feedback portal), `faq` (reuse `accordion-list`). Existing `hero.*`, `stat-list`, `blog-*` stay and get restyled.

Modules that run their own fetch (deals, locations, testimonials) must follow AGENTS.md: a sibling `'use cache'` function plus registration in `moduleSpecificProps`.

---

## 7. Ordering flow (replacing the Paytronix chooser)

1. Visitor taps **Order Now** anywhere.
2. If a store is saved (cookie), go straight to that store's `orderUrl`.
3. If not, open a bottom sheet: geolocation or zip, nearest 3 stores, each "Order from here" (saves the store, then redirects).
4. Store pages have their own Order button. GBP "Order" links point to the same store URL.
5. Track `order_click` {store_number, cta_location} in GA4. Put the same GTM container on Paytronix (Paytronix added GTM and Meta Pixel ID fields in Q3 2025) and enable GA4 cross-domain for `captainjays.net` + `captainjays.orderexperience.net` so purchases attribute back to source. No UTMs on internal links.

---

## 8. Action needed: get the per-store Paytronix URLs

The locations page is client-rendered and the cloud sandbox can't reach it. Any one of these works:
- **Easiest:** open https://captainjays.orderexperience.net/locations in Chrome, press F12 → Console, paste
  `copy([...document.querySelectorAll('a[href]')].map(a=>a.innerText.trim().replace(/\s+/g,' ')+' | '+a.href).join('\n'))`
  and paste the result to us.
- Allow `captainjays.orderexperience.net` and `www.captainjays.net` in the environment's network settings so we can scrape them.
- Or grant use of the connected Chrome browser.

---

## 9. Local SEO

- **Store pages:** H1 "Captain Jay's Fish & Chicken – {Cross streets}, {City}". NAP in HTML text matching GBP character for character. Hours with holiday overrides, client-side "Open now" badge, Order / Call (`tel:`) / Directions (Maps place-ID link), click-to-load map facade (no iframe at load). 40–60% unique content: landmarks, drive-thru/parking, store photos, manager note, local deals, nearby stores, short local FAQ. No city-swapped boilerplate.
- **Hub:** every store as a plain `<a>` grouped by city, with JS search on top.
- **Google Business Profile (per store):** primary category tested between "Fast food restaurant" / "Seafood restaurant", secondary "Chicken restaurant", "Fish market". Website link points to the **store page**, not home. Order link points to that store's Paytronix URL; switch off unwanted third-party providers (GBP "Show provider to customers" toggle, Oct 2026). Weekly posts (deals), monthly real photos, keep special hours current.
- **Citations:** Apple Business Connect, Bing Places (feeds ChatGPT/Copilot), Yelp, Facebook, Tripadvisor, DoorDash/UberEats, Foursquare, Data Axle, Localeze.
- **Reviews:** QR on bags/receipts and post-order email/SMS linking to `search.google.com/local/writereview?placeid=…`. Reply to every review within a week (80% of consumers prefer businesses that reply; 31% now require 4.5★+, per BrightLocal 2026). Never gate or incentivize reviews.

---

## 10. Structured data (JSON-LD from server components, one `@graph` per page)

- Site-wide: `Organization` (`@id …/#org`, logo, `sameAs` every social), `WebSite`.
- Store page: `Restaurant` with address, geo (5+ decimals), telephone (+1), `openingHoursSpecification`, `servesCuisine` ["Seafood","Fried Chicken","American"], `priceRange` "$", `acceptsReservations: false`, `menu`, images 16:9/4:3/1:1, `parentOrganization`, `potentialAction` → `OrderAction` (urlTemplate = Paytronix URL), plus `BreadcrumbList`.
- `/menu`: `Menu` → `MenuSection` → `MenuItem` (offers, suitableForDiet). No Google rich result, but a strong AI entity signal.
- Careers: one `JobPosting` per role per store (Google Jobs eligible), with `baseSalary` and `validThrough`.
- Blog: `BlogPosting`.
- FAQ: `FAQPage` only where the Q&A is visible. **FAQ rich results stopped showing in May 2026**, so it's for AI and clarity only.
- **Do not** add `AggregateRating`/`Review` to our own Restaurant/Organization markup. Google treats self-hosted reviews (including embedded Google widgets) as ineligible, and abuse risks a manual action. Show testimonials visually without markup.

A sample store JSON-LD is in the appendix.

---

## 11. AI search (GEO)

- Google AI Overviews use normal SEO. No special markup; crawlable text plus schema matching visible content wins.
- **Entity clarity:** always "Captain Jay's Fish & Chicken". An About page with citable facts (founded 2003, Detroit, 32 Michigan stores, signature items, halal status if true). Consider a Wikidata item.
- Real FAQs: "Is Captain Jay's halal?", "What is You Buy We Fry?", "Do you sell raw fish?", "What time does the 7 Mile store close?", "Do you cater?".
- `llms.txt` generated from Sanity (brand summary, stores, menu, deals, careers). It's cheap to add, though its impact is low (most llms.txt files are never requested).
- **robots.txt:** allow everything, including `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Bingbot`, `GPTBot`, `ClaudeBot` and `Google-Extended`. A restaurant wants maximum visibility. Disallow `/admin`, `/api`.

---

## 12. Performance (Core Web Vitals: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1)

- **Next 16 change:** `next/image` `priority` is deprecated. Use `fetchPriority="high"` + `loading="eager"` on the one LCP image. Set `images.qualities` (required) and `formats: ['image/avif','image/webp']`.
- Sanity images via a custom loader (`@sanity/image-url` `.width().quality().auto('format')`) to avoid double optimization. Honour hotspot/crop.
- GROQ fetches `asset->metadata.lqip` for `placeholder="blur"` and `metadata.dimensions` for width/height (no CLS).
- Never put the LCP element behind an entrance animation. Animate only `transform`/`opacity`.
- Motion library only in client islands (`motion/react` with `LazyMotion` + `domAnimation`). Everything else is server components.
- Maps, review widgets, Instagram: facades loaded on click or when in view. Analytics via GTM `lazyOnload`.
- Hero video (if any): desktop only, poster-first, `preload="none"`, ≤1.5 MB, off under reduced motion or Save-Data.

---

## 13. Technical SEO

- `generateMetadata` per route from Sanity: title template `%s | Captain Jay's Fish & Chicken`, description, absolute canonical, OG, Twitter. `metadataBase` in the root layout.
- Per-page OG images via `opengraph-image.tsx` (brand band + logo + title), overridable in Sanity.
- `app/sitemap.ts` split into pages, locations, menu, blog, deals, jobs. `lastModified` from `_updatedAt`.
- **301 map from the old WordPress URLs:**
  - `/captain-jays-fish-chicken-fried-menu/` → `/menu`
  - `/fresh-market-menu/` → `/fresh-market`
  - `/captain-jays-fish-chicken-story/` → `/about`
  - `/talk-to-us/` → `/feedback`
  - `/mobile/` → `/`
  - `/locations/` → `/locations`
  - `/privacy-policy/` → `/privacy`
  - Plus any URLs found in a Search Console export.

  Use editor-managed `redirect` docs or `next.config` `redirects()`. No chains, no blanket-to-home. Watch Search Console 404s for about 8 weeks.
- Remove the public admin-login link and all `http://` links.

---

## 14. Marketing

- **Deals:** Sanity `deal` docs that auto-expire. Each deal gets its own URL. `/deals` hub ranks for "captain jays coupons/specials". Expired deal pages stay live with "This deal ended – see current deals". Location-specific deals show on store pages. Ideas: Fish Friday, Lemon Pepper Tuesday, Family Bucket, Lent specials, game-day trays.
- **Email/SMS club:** "Free side on your first order" + birthday offer + preferred store. Non-blocking slide-in after scroll or 30s (never on load). SMS needs explicit TCPA consent. Sync to Paytronix CRM/loyalty.
- **Rewards app:** `/rewards` page, iOS Smart App Banner meta tag (not a full-screen interstitial), "Join rewards" post-order. App store links need to be found or provided; none are on the current site.
- **Testimonials:** curated, approved `testimonial` docs in a dual-row marquee, "Read more on Google". Also feature awards and press.
- **Careers:** mobile-first. Pay ranges, perks, growth path (crew → GM), crew video and photo testimonials. Wrap the existing ops-portal form in a branded page (embed if it allows framing; otherwise a native form posting to the same backend). One `JobPosting` per role per store. Fix the "Crew Member" position that has no listing.
- **Feedback:** replace the locked JotForm with the working ops-portal feedback form in a branded wrapper. Route compliments to a "leave us a Google review" prompt (not gating: everyone sees the link).
- **Seasoning shop cross-sell:** "Make it at home" band linking to captainjaysretail.net on menu item pages and blog recipes.
- **Blog clusters ("Catch of the Day"):**
  - Seafood guide: whiting vs perch vs catfish, how we fry, shrimp sizes, fish sandwich styles
  - Chicken & flavors: lemon pepper vs Cajun, wings vs tenders, heat guide
  - You Buy, We Fry / fresh market: how to pick fresh fish, cooking at home with our seasonings
  - Occasions: Lent & Fish Friday (publish by January), game-day trays, church/office/graduation catering
  - Local Detroit: store openings, community sponsorships, "best late-night fish in {city}"
  - Diet: halal (if true), allergens, gluten, calories
  - Behind the brand: family story, crew spotlights (also helps hiring)
- **Measurement:** GA4 key events `order_click`, `purchase` (via Paytronix GTM), `call_click`, `directions_click`, `sign_up`, `apply_submit`, `feedback_submit`. Search Console (Domain property), Bing Webmaster Tools, GBP Performance API.

---

## 15. Open questions for the owner

1. High-res logo (SVG) and any brand guide or exact colors.
2. The per-store Paytronix URLs (see §8), and whether DoorDash links should also show.
3. Rewards app store links.
4. Halal? (a big search and AI-answer signal if true)
5. Do the careers/feedback ops-portal pages allow iframing, or should we rebuild the forms natively and post to their API?
6. Professional food photography: is a shoot possible? Cut-out product shots drive the whole design.

---

## Appendix: sample store JSON-LD

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": "https://www.captainjays.net/locations/detroit/7-mile-van-dyke#restaurant",
      "name": "Captain Jay's Fish & Chicken – 7 Mile & Van Dyke",
      "url": "https://www.captainjays.net/locations/detroit/7-mile-van-dyke",
      "parentOrganization": { "@id": "https://www.captainjays.net/#org" },
      "telephone": "+1-313-000-0000",
      "priceRange": "$",
      "servesCuisine": ["Seafood", "Fried Chicken", "American"],
      "acceptsReservations": false,
      "menu": "https://www.captainjays.net/menu",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "19041 Van Dyke Ave",
        "addressLocality": "Detroit",
        "addressRegion": "MI",
        "postalCode": "48234",
        "addressCountry": "US"
      },
      "geo": { "@type": "GeoCoordinates", "latitude": 0, "longitude": 0 },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Sunday"],
          "opens": "10:30", "closes": "23:00" },
        { "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Friday","Saturday"], "opens": "10:30", "closes": "01:00" }
      ],
      "potentialAction": {
        "@type": "OrderAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "PAYTRONIX_STORE_URL",
          "actionPlatform": ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"]
        },
        "deliveryMethod": ["http://purl.org/goodrelations/v1#DeliveryModePickUp"]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Locations", "item": "https://www.captainjays.net/locations" },
        { "@type": "ListItem", "position": 2, "name": "Detroit", "item": "https://www.captainjays.net/locations/detroit" },
        { "@type": "ListItem", "position": 3, "name": "7 Mile & Van Dyke" }
      ]
    }
  ]
}
```
Phone, zip, geo, hours and URL are placeholders. Fill them from Sanity.

---

## Sources
Google LocalBusiness structured data · Google review-snippet guidelines · SEJ "Google drops FAQ rich results" (2026) · Google AI features docs · Ahrefs llms.txt study · llmstxt.org · OpenAI and Anthropic crawler docs · BrightLocal Local Consumer Review Survey 2026 and location-page guide · SEJ on GBP ordering-provider opt-out (Oct 2026) · Paytronix Q3 2025 product wrap-up · Next.js 16 Image docs · web.dev Core Web Vitals · competitor sites (ljsilvers.com, chick-fil-a.com, bojangles.com, raisingcanes.com; Popeyes/Wingstop/Church's from prior knowledge, since they blocked fetches) · shadcn.io design specs for sweetgreen and Shake Shack.
