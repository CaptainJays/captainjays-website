---
name: Captain Jay's Fish & Chicken
description: Detroit-born fish and chicken, fried to order or bought fresh from the market counter. You Buy, We Fry.
colors:
  honolulu-blue: "#0076b6"
  honolulu-blue-deep: "#005a8c"
  deep-navy: "#0b2545"
  navy-ink: "#071a33"
  logo-gold: "#fcc917"
  logo-gold-deep: "#e8b200"
  hot-red: "#e4002b"
  market-cream: "#fff6e5"
  seafoam: "#7fc8c2"
  seafoam-deep: "#1d5f59"
  mist: "#eef4f9"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Bebas Neue, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 2rem + 6.5vw, 8.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Bebas Neue, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 1.9rem + 3.6vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.01em"
  headline-sm:
    fontFamily: "Bebas Neue, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 1.7rem + 2.4vw, 4rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.01em"
  title:
    fontFamily: "Bebas Neue, Arial Narrow, sans-serif"
    fontSize: "clamp(1.6rem, 1.35rem + 1vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.01em"
  title-sm:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
  lede:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label-button:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.06em"
  label-nav:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 800
    letterSpacing: "0.06em"
  label-badge:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 800
    letterSpacing: "0.1em"
  label-technical:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  ticker:
    fontFamily: "Bebas Neue, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  pill: "999px"
  lg: "12px"
  card: "16px"
  panel: "24px"
spacing:
  hairline: "4px"
  tight: "8px"
  snug: "12px"
  base: "16px"
  card-gap: "20px"
  card-pad: "20px"
  gutter: "16px"
  gutter-md: "32px"
  panel-pad: "36px"
  section-y: "64px"
  section-y-md: "96px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.logo-gold}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "0.7em 1.6em"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.logo-gold-deep}"
    textColor: "{colors.deep-navy}"
  button-navy:
    backgroundColor: "{colors.deep-navy}"
    textColor: "{colors.white}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "0.7em 1.6em"
    height: "48px"
  button-navy-hover:
    backgroundColor: "{colors.navy-ink}"
    textColor: "{colors.white}"
  button-outline:
    textColor: "{colors.deep-navy}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "0.7em 1.6em"
    height: "48px"
  button-ghost:
    textColor: "{colors.deep-navy}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
    height: "40px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0.6em 1.1em"
    height: "48px"
  header-pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.label-nav}"
    rounded: "{rounded.pill}"
    height: "68px"
  announcement-bar:
    backgroundColor: "{colors.honolulu-blue}"
    textColor: "{colors.white}"
    padding: "10px 16px"
  order-dock:
    backgroundColor: "{colors.deep-navy}"
    textColor: "{colors.white}"
    padding: "24px 32px"
  ticker:
    backgroundColor: "{colors.logo-gold}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.ticker}"
    padding: "14px 0"
  menu-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  location-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  promo-card:
    backgroundColor: "{colors.deep-navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  badge-new:
    backgroundColor: "{colors.hot-red}"
    textColor: "{colors.white}"
    typography: "{typography.label-badge}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  badge-best-seller:
    backgroundColor: "{colors.logo-gold}"
    textColor: "{colors.deep-navy}"
    typography: "{typography.label-badge}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  badge-limited:
    backgroundColor: "{colors.deep-navy}"
    textColor: "{colors.white}"
    typography: "{typography.label-badge}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  chip-market:
    backgroundColor: "{colors.seafoam-deep}"
    textColor: "{colors.white}"
    typography: "{typography.label-badge}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
---

# Design System: Captain Jay's Fish & Chicken

## Overview

**Creative North Star: "The Detroit Fry Counter"**

The site behaves like the counter at a busy Captain Jay's: loud color, big hand-painted-style caps, the food right in front of you, and somebody ready to take your order. Honolulu Blue and Deep Navy are the walls and the uniform; logo gold is the register light that says "order here"; the food, shot on white in the navy branded boats, is always the brightest thing in view. It borrows CAVA's structure on purpose: a floating white pill header over a full-bleed campaign, then a stack of full-width, color-blocked bands, each band owning exactly one job (order, best sellers, the Fresh Market, find a store, rewards, catering and shop, news).

Density is generous and confident, never cramped: one heading, one short lede, one or two pill actions and the content per band. Type does the shouting (Bebas Neue condensed caps at poster scale) so the rest of the interface can stay plain Inter. Two formats live under one name, and color tells them apart: blue and gold for the fried restaurant, cream and seafoam for the Fresh Market.

Bold, not childish. Real food photography only; no mascots, no cartoon illustration, no bouncy motion. Movement is fast-out, soft-landing (exponential ease-out), and all of it stops under reduced motion.

**Key Characteristics:**
- Full-width color-blocked bands, one job each, alternating blue / navy / cream / mist / gold.
- Floating white pill header with the gold Order Now always at its right end.
- Bebas Neue uppercase for every heading from hero down to card title; Inter for everything else.
- Gold pill = order. Every primary action, everywhere.
- White-ground studio food shots sitting on colored fields or white card tops.
- Pills for everything tappable; 16px and 24px rounded containers for everything that holds content.
- Navy-tinted, long, soft shadows only on things that float above a band.

## Colors

A saturated sports-town palette: Detroit Lions blue and deep navy as the field, logo gold as the action, with a warm cream and seafoam pair reserved for the Fresh Market.

### Primary
- **Honolulu Blue** (#0076B6): The brand field. Announcement bar, the best-sellers band, the Fried menu header, the "Fried" location chip tint, links (`text-primary`), the default focus ring. White text on it passes AA (4.9:1).
- **Honolulu Blue Deep** (#005A8C): Small blue text on white where 4.9:1 is not enough margin: the menu card "Order" link, location-type chip text.
- **Deep Navy** (#0B2545): The ink. All body and heading text on light grounds, the order-pills dock under the hero, the rewards band, the footer, navy promo cards, secondary buttons, the mobile menu sheet, `theme-color`.
- **Navy Ink** (#071A33): Navy pressed one step darker: navy button hover, app-store badges in the footer, hero scrims (`navy-ink` at 80–85% fading to transparent), and the tint inside every shadow.

### Secondary
- **Logo Gold** (#FCC917): The action color, matched to the logo. Every primary CTA, the default ticker band, the footer follow/newsletter strip, the "Best seller" badge, the shop promo card, text selection, the focus ring on dark grounds, and gold display text on navy (footer slogan, footer column labels).
- **Logo Gold Deep** (#E8B200): Gold button hover only.

### Tertiary
- **Hot Red** (#E4002B): Urgency. The "New" and "Spicy" menu badges and the campaign badge on a hero slide. Nothing else at rest.
- **Market Cream** (#FFF6E5): The Fresh Market ground: the You Buy, We Fry band and the Fresh Market menu header.
- **Seafoam** (#7FC8C2): Fresh Market accent: numbered step discs on the cream band, the EBT chip tint (at 35%).
- **Seafoam Deep** (#1D5F59): Fresh Market ink: "Fresh Market" / "EBT accepted" chips (white text), EBT chip text.

### Neutral
- **Mist** (#EEF4F9): The quiet band. Store finder, catering and shop cards, news, menu image wells, dropdown item hover.
- **White** (#FFFFFF): Page ground, header pill, card bodies, studio hero slide, and the photo ground for every food shot.
- **Navy alphas**: borders and secondary text are Deep Navy at reduced opacity, never a gray: hairline stroke at 14%, card border at 12%, input border at 20% (40% on focus-within), secondary text at 70–75%, chip outline at 15%.

### Named Rules
**The Gold Means Order Rule.** Logo gold is the primary-action color: every Order, Order Pickup, Order Here and the header's Order Now is a gold pill with navy text. When the ground is itself gold (ticker, footer strip, shop card), the action on it switches to a navy pill; never gold on gold.

**The Rationed Red Rule.** Hot Red appears only as a small pill badge (New, Spicy, a hero campaign badge). It is never a band, a button or text on white. The red tone on the ticker and promo cards exists for a single limited-time promotion, not as a standing section color.

**The Two Formats Rule.** Cream and seafoam belong to the Fresh Market and say "market" wherever they appear (band, menu header, EBT and Fresh Market chips). The fried restaurant stays in blue, navy and gold. Don't spend cream or seafoam on fried-menu content.

**The Navy Ink Rule.** There is no gray in the system. Every border, divider and muted label is Deep Navy at an opacity, so neutral text stays warm-blue on every band.

## Typography

**Display Font:** Bebas Neue (with Arial Narrow, sans-serif)
**Body Font:** Inter (with ui-sans-serif, system-ui, sans-serif)

**Character:** Bebas is the menu board: tall, condensed, always uppercase, set tight so a two-line headline reads as one block. Inter is the person at the register: plain, legible, heavy (800) and tracked when it has to act as a button or label.

### Hierarchy
- **Display** (400, clamp(3.5rem → 8.5rem), 0.86): Hero slide headlines and menu/location page H1s only. Balanced wrap, bottom-left in the hero.
- **Headline** (400, clamp(2.75rem → 5.25rem), 0.92): The one heading that opens each band (Try Our Best Sellers, You Buy. We Fry., Find Your Captain Jay's). Max about 14ch in split bands.
- **Headline Small** (400, clamp(2.25rem → 4rem), 0.92): Promo card titles, footer strip heading, mobile menu links.
- **Title** (400, clamp(1.6rem → 2.25rem), 0.92): Menu card, location card and post titles; the order dock tagline; the footer slogan. This is the smallest size Bebas is ever set.
- **Title Small** (Inter 700, 1.25rem, 1.25): Step titles (Pick it / We season it / We fry it) and any heading below Title.
- **Lede** (Inter 400, 1.125rem → 1.25rem at md, 1.625): One-sentence band intro under a Headline. Max 46ch, pretty wrap.
- **Body** (Inter 400, 1rem, 1.5) and **Body Small** (Inter 400, 0.875rem, 1.625): Paragraphs, card descriptions (navy at 75%, clamped to 3 lines on menu cards), addresses.
- **Label** (Inter 800, uppercase, tracked): buttons 0.875rem / 0.06em; header nav 0.8rem / 0.06em; badges 0.7rem / 0.1em; technical column labels 0.75rem 600 / 0.08em.

### Named Rules
**The Caps Are Bebas Rule.** Every heading from hero to card title is Bebas Neue, uppercase, weight 400, letter-spacing 0.01em. Never bold it, never set it in sentence case, never use it for body copy or below Title size; anything smaller switches to Inter Bold.

**The Tracked Label Rule.** Uppercase Inter is for things you tap or scan (buttons, nav, badges, footer column labels) and is always weight 600–800 with 0.06–0.12em tracking. Running text is never uppercase.

## Layout

The page is a vertical stack of full-bleed bands. Each band's content sits in a centered container (1280px max) with a 16px side gutter (32px from 768px) and 64px vertical padding (96px from 768px). Bands meet edge to edge with no gap and no divider; the color change is the divider.

- **Hero:** the campaign carousel pulls up under the floating header (negative margin of the measured header height) and fills `min(100svh − announcement, 54rem)` on mobile, 50rem on desktop. Headline block sits bottom-left at max 42rem wide; controls (segmented progress + prev/pause/next) sit in the container along the bottom edge. The navy order dock is attached directly beneath.
- **Split bands** (Fresh Market, rewards): two equal columns from 768px, photo edge-to-edge on one side (min height 38rem), text column inset so its outer edge lands on the container grid. Stacks photo-first on mobile.
- **Card rows:** best sellers is a horizontal scroll-snap row (4 across at desktop with 20px gaps, about 80vw per card on mobile, bleeding to the screen edge); promo cards are a 2-up grid; news is 3-up on desktop and a snap-scroll row on mobile; the store finder is a 22rem intro column beside a results grid from 1024px.
- **Rhythm:** 8px and 12px gaps inside clusters (chips, button groups), 20px between cards, 24–40px between a band's header and its content.
- **Breakpoints:** Tailwind defaults (640 / 768 / 1024 / 1280px). The desktop nav appears at 1024px; below it the header keeps logo + gold Order Now + menu toggle.

**The One Band, One Job Rule.** Each band has one heading, one purpose and at most two actions. If a section needs a second idea, it gets its own band and its own color.

## Elevation & Depth

Mostly flat color fields; depth comes from color blocking, not from shadow. Shadows are reserved for objects that float over a band, and every shadow is long, soft, offset downward, pulled in with a negative spread, and tinted with Navy Ink rather than black.

### Shadow Vocabulary
- **Header float** (`box-shadow: 0 10px 30px -12px rgb(7 26 51 / 0.35)`): The floating pill header, plus a 1px navy-at-5% ring.
- **Dropdown** (`box-shadow: 0 18px 40px -16px rgb(7 26 51 / 0.45)`): Desktop nav dropdown panel.
- **Card on band** (`box-shadow: 0 18px 40px -24px rgb(7 26 51 / 0.55)`): Menu cards sitting on the blue best-sellers band.
- **Gold lift** (`box-shadow: 0 1px 0 rgb(0 0 0 / 0.08), 0 6px 18px -8px rgb(11 37 69 / 0.45)`): Built into every gold primary button.
- **Framed image** (`box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.6)`): A contained product image (the app screenshot) inside a split band.

### Named Rules
**The Float-Only Shadow Rule.** A surface gets a shadow only if it floats over another color (header, dropdown, cards on blue, the gold button). Cards on white or mist are flat and use a 2px navy-at-12% border instead.

## Shapes

Two shape families, no exceptions. Anything you can tap is a full pill (999px): buttons, inputs, nav items, chips, badges, carousel controls, social icons, progress segments. Anything that holds content is a rounded rectangle: 16px for cards and post thumbnails, 24px for promo cards and framed product images, 12px for small inner items (dropdown rows, app-store badges). Full-bleed band photography (hero, Fresh Market split) is never rounded; it runs to the band edge.

**The Tap-Is-A-Pill Rule.** If it responds to a tap it is fully rounded; if it holds content it is not. Never a square-cornered button, never a pill-shaped card.

## Components

### Buttons
Chunky, tactile and loud enough to find with a thumb.
- **Shape:** full pill (999px), minimum height 48px (40px for in-card actions), padding 0.7em × 1.6em, Inter 800 uppercase at 0.875rem with 0.06em tracking, icon gap 0.5em.
- **Primary (gold):** Logo Gold ground, Deep Navy text, Gold lift shadow. Hover deepens to Logo Gold Deep.
- **Navy:** Deep Navy ground, white text; hover to Navy Ink. Used where the ground is gold or cream (footer strip Join, shop card, Fresh Market Menu).
- **Outline:** transparent with a 2px border in the current text color; hover fills with current color at 10%. The secondary action beside a gold primary (Menu, Order Delivery, See All 32 Locations). On navy/blue grounds the border drops to white at 60%.
- **Ghost:** current color at 5% fill, 10% on hover. Directions and Call on location cards.
- **Press / Focus:** all buttons scale to 97% on press. Focus is a 3px solid Honolulu Blue outline at 3px offset; on dark grounds the ring turns Logo Gold.

### Chips and Badges
- **Menu badges:** pill, Inter 800 uppercase 0.7rem / 0.1em, pinned 12px from the image's top-left. New and Spicy are Hot Red with white text; Best Seller is gold with navy; Limited Time is navy with white.
- **Option chips:** pill, 1px navy-at-15% outline, 0.75rem semibold navy at 80% (3 pc, 10 pc, Classic, Boneless). Informational, not interactive.
- **Store chips:** pill, 0.75rem bold. Format chip is blue at 10% with Blue Deep text; EBT is seafoam at 35% with Seafoam Deep text; open status sits first.
- **Market chips:** on the cream band, Seafoam Deep with white, uppercase tracked (Fresh Market, EBT Accepted).

### Cards / Containers
- **Menu card:** white, 16px radius, clipped. A 5:4 image well in Mist holds the white-ground food shot (hover zooms the photo to 105% over 700ms); body padding 20px with Title name, 3-line description, option chips, then a footer row of "Prices vary by location" and a blue-deep ORDER link that makes the whole card clickable. Never shows a price.
- **Location card:** white, 16px radius, 2px navy-at-12% border (turns Honolulu Blue when its map pin is active), 20px padding. Title store name, address, chips, then gold Order Here + ghost Directions / Call and a Store Details link.
- **Promo card:** 24px radius, solid tone ground (navy, blue, gold, cream), 2:1 photo on white across the top, 28–36px padding, Headline Small title and one action; the whole card is the link. Photo zooms to 104% on hover.
- **Post preview:** 16:9 thumbnail at 16px radius with a 1px navy-at-10% ring, Title below, date in navy at 75%.

### Inputs / Fields
- **Style:** pill, 48px tall, white ground, 2px navy-at-20% border, Inter body in navy, padding 0.6em × 1.1em.
- **Focus:** border turns Honolulu Blue with a 3px Honolulu Blue ring at 20%; no outline.
- The store-finder search pairs a pill input with a navy "Use my location" pill.

### Navigation
- **Header:** a floating white pill (95% white, backdrop blur, 64px tall, 68px from 768px) inset 12–20px from the viewport edges, sticky at top. Logo left, nav centered (Inter 800 uppercase 0.8rem, pill-shaped 6% navy hover), gold Order Now right. Dropdowns open as a white 16px-radius panel with 12px-radius rows that hover to Mist.
- **Mobile:** below 1024px the nav collapses to a round toggle; the menu opens as a full-screen Deep Navy sheet with Headline Small links that hover to gold, white-at-15% dividers, and a full-width gold Order button at the bottom.
- **Announcement bar:** a thin Honolulu Blue strip above everything, centered 0.75–0.875rem semibold white text with an underlined inline action.
- **Footer:** a gold follow/newsletter strip, then Deep Navy with the light logo, the slogan in gold Title, five link columns headed by gold tracked labels, app-store badges, and a white-at-15% rule above the legal line.

### Hero Carousel (signature)
Full-bleed campaign slides (photo slides with a navy-ink scrim from bottom on mobile and from left on desktop; or a white "studio" slide with the food on white beside the headline). Slides crossfade over 900ms; the headline, lede and actions rise 20px into place on a 120 / 220 / 320ms stagger; the photo settles from 106% to 100% over 7s. Progress is a row of 4px pill segments that fill left-to-right over the slide interval (6s default) and pause on hover, focus or the pause button. Controls are 44px round glass buttons (white at 14%, 28% on hover, 8px blur; navy at 8% on studio slides). Reduced motion stops autoplay and every transition.

### Order Dock
A Deep Navy strip attached under the hero: a Title tagline on the left (hidden on mobile), then gold Order Pickup, outline Order Delivery and a text-style Find a Store, each with a bold 20px icon. On mobile the buttons grow to fill the row.

### Ticker
A full-width band (gold by default, navy or blue available) with a Bebas uppercase marquee of short brand lines separated by a small four-point star. It scrolls at a steady 38s loop, pauses on hover, and under reduced motion becomes a static wrapped, centered list.

## Do's and Don'ts

### Do:
- **Do** make every primary action a gold pill with navy text (#FCC917 on #0B2545), and switch to a navy pill when the ground is gold or cream.
- **Do** open each band with one Bebas Headline and at most one Lede line, then the content, then no more than two actions.
- **Do** shoot food on white and let it sit on a color field or a white card top; keep the image well Mist (#EEF4F9) while it loads.
- **Do** separate sections with a change of band color, edge to edge, rather than rules or gaps.
- **Do** keep Order reachable on every screen: the header's gold Order Now, the order dock, and an Order link on every menu and location card.
- **Do** use Navy Ink-tinted, negative-spread shadows and only on floating surfaces.
- **Do** use exponential ease-out (cubic-bezier(0.16, 1, 0.3, 1)) at 250ms for state changes, and turn every animation off under reduced motion.
- **Do** say "Prices vary by location" where a price would sit.

### Don't:
- **Don't** put Hot Red (#E4002B) anywhere but a small badge or a single limited-time promo; never as a standing band, button or body text.
- **Don't** set gold text on white or mist; gold text appears only on navy.
- **Don't** set Bebas Neue in sentence case, in bold, below Title size, or for running text.
- **Don't** stack a small uppercase eyebrow above a band heading; the Bebas heading opens the band on its own. Tracked caps are for buttons, nav, badges and footer column labels.
- **Don't** introduce grays; muted text and borders are Deep Navy at an opacity.
- **Don't** use mascots, cartoon illustration, or springy / overshooting motion.
- **Don't** spend cream or seafoam on fried-menu content; they mean Fresh Market.
- **Don't** round full-bleed band photography or square off a button.
