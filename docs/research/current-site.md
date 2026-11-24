# Current Captain Jay's web presence — research (Nov 24, 2026)

Source crawl of https://www.captainjays.net and the satellite apps it links to. Everything below was read from the live pages on 2026-11-24 unless marked **unverified**.

> **Limits of this crawl.** The cloud sandbox can't reach captainjays.net directly, so pages were read through a text-extraction fetcher. That means: no raw CSS (so **no verified brand hex colors** from the main site), no image downloads, and JS-rendered widgets (store locator, Paytronix picker) came back empty. `scripts/fetch-brand-assets.sh` downloads every asset listed here into `public/brand/` — run it from any normal machine. Per-store ordering links are owned by the separate "Extract store ordering links" thread.

## 1. Brand

| Item | Value |
| --- | --- |
| Legal / display name | Captain Jay's Fish & Chicken |
| Founded | 2003, Detroit, MI (careers app says "Forty years of feeding Detroit", which conflicts) |
| Taglines | "Home of You Buy, We Fry ©" · "YOU BUY, WE FRY®" · "World's Famous Lemon Pepper Chicken" · "The Captain Jay's Difference" · "From Our Family to yours" · "#1 Fish & Chicken Market in Town" |
| Positioning | Not "fast food": a neighborhood **fish & chicken market** + mini-mart. Fresh seafood, shrimp, poultry, grains, dairy, produce. Customers can buy raw and cook at home, or have it fried for a small fee. Cajun / West Coast / East Coast / Midwest influences. Signature items: lemon pepper chicken, Cajun chicken, zesty fries, shrimp, mac & cheese, okra. |
| Footprint | "Over twenty locations across Metro Detroit and Grand Rapids" (story page); careers app says **32 locations**, store numbers #101–#137 |
| HQ | PO Box 7157, Dearborn, MI 48121 (Talk to Us) · 2657 S. Telegraph Rd., Dearborn, MI 48124 (privacy policy) |
| Phone / email | (313) 281-4006 · support@captainjays.net |

### Colors and type
- **#1E22AA** (deep royal blue): `meta theme-color` on the newer ops app (captainjaysops.prime-techai.com). Only verified hex value.
- Main site (WordPress) colors and fonts: **not determined**. Sample them from `public/brand/logo/main-logo.png` once the fetch script has run, and from the Shopify retail theme.
- Retail store reads as black / white with bright accents (**unverified**, no hex exposed).

### Logo and image assets (download with `scripts/fetch-brand-assets.sh`)
| Asset | URL |
| --- | --- |
| Main logo (full size) | https://www.captainjays.net/wp-content/uploads/2021/01/MAINLOGO.png |
| Header logo 200×141 | https://www.captainjays.net/wp-content/uploads/2021/01/new_logo-page-001-removebg-preview-200x141.png |
| Ops app logos | https://captainjaysops.prime-techai.com/login-logo.png · https://captainjaysops.prime-techai.com/logo.png |
| Retail logo | https://captainjaysretail.net/cdn/shop/files/Design_sans_titre_74_150x.png?v=1739074200 |
| "From our family" photo | https://www.captainjays.net/wp-content/uploads/2020/12/8147411P1.jpg |
| Story/history photo | https://www.captainjays.net/wp-content/uploads/2021/01/History_edited.jpg |
| Careers hero / team | https://captainjaysops.prime-techai.com/careers-hero.png · /careers-team.png |
| Lemon pepper hero / product | https://captainjaysretail.net/cdn/shop/files/The_Best_LEMON_PEPPER_in_Town_6.png?v=1739072960 · https://captainjaysretail.net/cdn/shop/files/lemon_pepper.png?v=1773373093 |
| Fried menu boards | .../uploads/2026/03/CaptainJays-_FriedTV-NEWMenu-CHICKEN-1-scaled.jpg · CaptainJays-_FriedTV-NEWMenu-FISH-L.jpg |
| Fresh market menu boards | .../uploads/2026/03/CaptainJays-_FRESH-TV-Menu-CHICKEN-1-1-1-scaled.jpg · CaptainJays-_FRESH-TV-Menu-FISH-L.jpg |

There is **very little food photography** on the current site (two lifestyle photos plus TV menu boards). The redesign needs a fresh photo shoot or new imagery; the menu boards are the only source of item/price data.

## 2. Site map (WordPress 6.1.17)

From `wp-sitemap-posts-page-1.xml`: `/`, `/locations/`, `/captain-jays-fish-chicken-fried-menu/`, `/fresh-market-menu/`, `/captain-jays-fish-chicken-story/`, `/talk-to-us/`, `/talk-to-us-2/`, `/join-our-team/`, `/mobile/`, `/app/`, `/lm/`, `/login/`, `/my-account/`, `/privacy-policy/`.

**Keep these URLs (or 301 them)** when the new site launches, especially the menu, locations, story and privacy pages. The privacy policy is referenced by the mobile app.

### Navigation (header)
Home · Menus (Fried Menu, Fresh Market Menu) · Locations · Retail Store → captainjaysretail.net · Talk to Us → ops app /feedback · Our Story · Join Our Team → ops app /careers · **ORDER NOW → https://captainjays.orderexperience.net/locations**

### Footer
Careers → http://captainjays1.azurewebsites.net/Apply.aspx (legacy, plain HTTP) · Talk to Us · **Admin → http://captainjays1.azurewebsites.net/Login/Login.aspx (public admin login link — remove)** · DFD Order → https://form.jotform.com/243240663846156 (password-protected Jotform) · Privacy Policy · "Copyright 2020"

### Socials
- Facebook https://www.facebook.com/captainjays/
- Instagram https://www.instagram.com/captainjays/ (the /mobile/ page links `captain_jays` instead — confirm which is right)
- TikTok https://www.tiktok.com/@captain.jays
- YouTube https://www.youtube.com/@CaptainJaysChicken
- LinkedIn https://www.linkedin.com/company/captain-jay-s

## 3. Page content

**Home / Mobile**: hero "Home of You Buy, We Fry ©"; sections The Captain Jay's Difference, World's Famous Lemon Pepper Chicken, "Stores Opened Since 2003" counter (**renders 0, broken**), "one stop shop for all your essential items", From Our Family to yours, Our Mission, The Story, Fried / Market Fresh menu CTAs, Order Now.

**Our Story**: founded 2003 in Detroit by "a man with a vision"; one-stop shop for dinner plus staples (milk, eggs); Cajun + regional influences; 20+ stores in Metro Detroit and Grand Rapids. **Our Mission**: fresh fish and chicken for local neighborhoods, YOU BUY WE FRY®, grocery items, fry-your-purchase for a small fee.

**Menus**: both menu pages are image carousels only ("Swipe left or right"). No text items or prices. Bad for SEO and accessibility; the new site should model menu items in Sanity.

**Locations**: driven by a StoreLocatorWidgets embed (storelocatorwidgets.com). No store data in HTML.

**Talk to Us**: "Let's Get In Touch", HQ PO box and phone; the actual form lives on the ops app.

**Privacy policy** (updated 2026-06-16): covers the Captain Jay's mobile app; loyalty/offers/geofencing by **Paytronix Systems, Inc.**; account deletion via app or support@. Contains leftover placeholders: "[confirm exact in-app menu path / button label]" and "[30]" days.

## 4. Store list (from the careers app)

32 stores, #101–#137: #101 Greenfield/Joy Rd · #102 Gratiot/Harper · #104 W. Warren/Southfield Fwy · #105 Warren/Conners · #106 7 Mile/Van Dyke · #107 Gratiot/7 Mile · #108 Harper/Chalmers · #109 Franklin Rd (Grand Rapids) · #110 Greenfield/Fenkell · #111 Livernois/6 Mile · #112 6 Mile/Meyers · #113 6 Mile/Grand River · #114 8 Mile/Southfield Fwy · #115 Middle Belt/Cherry Hill (Inkster) · #116 Telegraph/5 Mile · #117 Joseph Campau (Hamtramck) · #118 Evergreen/10 Mile (Southfield) · #119 7 Mile/Lodge Fwy · #120 Warren/St. Antoine · #124 Southfield Rd/12 Mile (Southfield) · #126 9 Mile/Coolidge (Oak Park) · #127 9 Mile/Kelly (Warren) · #128 Van Dyke/14 Mile (Warren) · #129 Schoenherr/10 Mile (Warren) · #130 Telegraph/Goddard (Taylor) · #131 Wayne/Cherry Hill (Westland) · #132 Hall Rd (Clinton Twp) · #133 Gratiot/13 Mile (Roseville) · #134 Fort/Eureka (Southgate) · #135 Telegraph/M-59 (Pontiac) · #136 Telegraph/Joy Rd · #137 Dix/Southfield Fwy (Lincoln Park).

The legacy Apply.aspx also lists #121 Flint, #122 Burton, #123 Flint, #125 Highland Park, plus "DFD" and "CJ" (both Telegraph Rd, Dearborn), and labels #116 as Redford and #120 as 500 E Warren. Full addresses, phones, hours and Paytronix order URLs still need the store-locator / ordering extraction.

## 5. Ordering

- **ORDER NOW** → `https://captainjays.orderexperience.net/locations`, page title "Paytronix" (Paytronix Online Ordering, JS-rendered). This is the picker the owner wants replaced by our own per-store buttons that deep-link to each store's Paytronix ordering URL.
- Paytronix also runs the mobile app's loyalty, offers and geofenced push (per privacy policy), so **exclusive deals / rewards** on the new site should link into Paytronix loyalty rather than invent a parallel system.
- Careers app footer also references `/order` and `/catering` routes (catering is a possible new page).
- "DFD Order" Jotform is password-protected (likely an internal/wholesale order form): keep it out of the public nav.

## 6. Forms to wrap into the new site

### Feedback — https://captainjaysops.prime-techai.com/feedback
Next.js "Operations Platform" (internal ops app, theme #1E22AA). Fields: First Name*, Last Name*, Inquiry Type* (Store feedback: Question / Complaint / Suggestion / Compliment; Captain Jays App: Delete App Account / App Support), Store Location* (dropdown), Phone*, Email, "Please describe your experience"*. Submit: "Submit Feedback". Embeddability (X-Frame-Options/CSP) **not determined**: test an iframe, otherwise rebuild the form natively and post to the same backend.

### Careers — https://captainjaysops.prime-techai.com/careers
Copy: "Now Hiring · 32 Locations · 6 Open Roles"; responds within 2 business days; no visa sponsorship.
Roles: Front Counter/Cashier (competitive hourly) · Line Cook BOH ($13.73–$15.00/hr) · Shift Manager ($15.00–$16.50/hr) · Assistant Manager ($16.50–$18.00/hr) · General Manager ($50k–$60k; benefits section says $52k) · District Manager (salary + bonus).
Benefits: BCBS health/dental/vision for FT after 90 days, paid ServSafe/food-handler training, monthly manager bonuses, bi-weekly direct deposit, employee meals & discounts.
Application fields: First/Last Name*, Phone*, Email*, Position*, Preferred Store(s)*, 18+?*, felony?* (with non-disqualification note), nights & weekends?*, reliable transport?*, worked here before?*, Resume (PDF ≤5 MB), Cover letter.
This is good structured data for **JobPosting** schema on our careers page.

### Legacy application — http://captainjays1.azurewebsites.net/Apply.aspx
WordPress 3.3.2 on Azure, plain HTTP, collects DOB and driver's licence number. Should be retired and its links removed (security/privacy risk).

## 7. Retail store — https://captainjaysretail.net
Shopify store "Captain Jays' Lemon Pepper Seasoning". Products: Lemon Pepper Seasoning (5.5 oz $10.99, 11 oz $18.99, multi-packs, 5-flavor gift pack $44.99), Shrimp ("Shrimply Irresistible"), Fish ("Fin-Tastic"), Blazin' Cajun, Original Chicken seasonings ($9.99 each), Chicken Breading Mix and Fish Fry Mix 24 oz ($10.99), bundles $17.99–$19.99; Subscribe & Save. Issues: template placeholder product ("Example product title"), footer social icons point to Shopify's own accounts. Worth a "Shop our seasonings" module on the new site.

## 8. Current SEO audit

| Check | Status |
| --- | --- |
| Titles | Generic: "Captain Jay's Fish & Chicken – # 1 Fish & Chicken Market in Town", "LOCATIONS – …", "Fried Menu – …" |
| Meta descriptions | None found on any page |
| Open Graph / Twitter cards | None found |
| JSON-LD (Organization, Restaurant, LocalBusiness, Menu) | None found |
| Canonicals | Present |
| robots.txt | Points at `post-sitemap.xml` / `page-sitemap.xml`, both **return errors**; the working sitemap is `/sitemap.xml` (WP core) |
| Image alt text | Empty on nearly every image |
| Menu content | Images only, not crawlable |
| Locations | JS widget, no crawlable store pages |
| Copyright / freshness | "Copyright 2020"; counter shows 0 |
| Security | Public "Admin" login link; HTTP-only legacy app |

### Biggest SEO wins for the redesign
1. **One static page per store** (`/locations/[store]`) with NAP, hours, map, order button, and `Restaurant` + `LocalBusiness` JSON-LD (`hasMenu`, `servesCuisine`, `acceptsReservations: false`, `potentialAction: OrderAction` to the Paytronix URL). This is how big chains rank for "fish and chicken near me".
2. Text-based menu in Sanity with `Menu` / `MenuItem` schema and per-item photos and alt text.
3. Unique titles + meta descriptions per page, OG images, `Organization` schema with `sameAs` socials, `JobPosting` schema for roles.
4. Fix robots.txt sitemap lines; 301 old WordPress URLs to new ones.
5. Blog/FAQ content around lemon pepper chicken, fish fry, Detroit food: supports both classic search and AI answer engines (clear Q&A blocks, `FAQPage` schema, `llms.txt`).
6. Claim consistency: one founding year, one store count, one HQ address across site, app and Google Business Profiles.

## 9. Inconsistencies to confirm with the owner
- Founded 2003 vs "forty years of feeding Detroit".
- 20+ vs 32 stores; legacy store numbers 121/122/123/125 (Flint, Burton, Highland Park) — closed?
- HQ: PO Box 7157 (48121) vs 2657 S. Telegraph Rd (48124).
- Instagram handle `captainjays` vs `captain_jays`.
- Brand colors and fonts: need the logo file or brand guide to lock exact hex values.
