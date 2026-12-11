# Al Bait Al Soory — Website Demo

A bilingual (English / Arabic) demo website concept for **Al Bait Al Soory**
(مطعم البيت السوري), a Syrian family restaurant in Arjan, Al Barsha South,
Dubai — charcoal grills, shawarma, arayes, mezze and family combos, open
daily from 1:00 PM to 1:00 AM.

Built with **React + Vite** (plain JavaScript, no TypeScript).

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Features

- **Full English / Arabic toggle** — Arabic flips the whole site to
  right-to-left (`dir="rtl"`), including navigation, menu, cart, ordering,
  hours and footer. English is the default.
- **Interactive demo ordering** — browse the menu by category, add dishes to
  a basket, adjust quantities, see the running total in AED, then hand off
  to phone ordering or a delivery aggregator.
- **Aggregator links** — Careem, Talabat and EatEasy buttons that switch to
  the Arabic listing when the site is in Arabic (where available).
- **Live open/closed indicator** — based on the current time in Dubai
  (`Asia/Dubai`) against the restaurant's 1:00 PM – 1:00 AM hours.
- **Embedded map** of the Arjan location with a Get Directions link.
- **Mobile-first responsive design** — charcoal, gold and ember-red palette,
  sticky mobile Call / Order / Directions bar, accessible labels and focus
  states, no binary image assets (CSS gradients and inline SVG only).

## Project structure

```
src/
  main.jsx              App entry point
  App.jsx               Page composition, language + cart state
  styles.css            All styling (design tokens, layout, RTL rules)
  i18n.js               English/Arabic UI strings and external links
  data/
    menu.js             Menu categories and dishes (EN + AR, prices in AED)
  components/
    Header.jsx          Sticky header, nav, language toggle, basket button
    Hero.jsx            Hero with rating, hours, open-now status, CTAs
    Signature.jsx       About strip, butchery/counters concept, reviews
    MenuSection.jsx     Category tabs and dish cards with add-to-cart
    CartDrawer.jsx      Basket drawer with quantities, total, checkout links
    OrderSection.jsx    Aggregator ordering section
    VisitSection.jsx    Map, address, hours, contact
    Footer.jsx          Footer with demo disclaimer
    icons.jsx           Inline SVG logo and icons
```

## Important notes

- **This is a demo concept**, not the restaurant's official website. It was
  designed from the business's public Google Business Profile.
- **Menu prices** were taken from the restaurant's Careem (Al Barsha South)
  listing and **may vary by platform** and over time.
- **Aggregator links** (Careem, Talabat, EatEasy) were verified on
  **2026-12-11**. The Talabat link is the chain page and asks you to select
  your area. Deliveroo / noon Food links are intentionally omitted because
  no listing for this branch could be verified.
- The in-site basket is a **demo ordering flow** — it does not place a real
  order. Final ordering happens by phone (050 872 9057) or through an
  aggregator.
- Review figures (4.6 stars, 101 reviews) are the aggregate shown on the
  Google profile at design time; no individual testimonials are quoted.
