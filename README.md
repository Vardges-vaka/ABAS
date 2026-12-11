# Al Bait Al Soory: Website

Four language (English, Arabic, Russian and Hindi) multi-page website for
**Al Bait Al Soory** (مطعم البيت السوري), a Syrian family restaurant in
Arjan, Al Barsha South, Dubai. Built with React + Vite and react-router-dom, no UI
dependencies. Arabic switches the whole layout to RTL; the other three
languages are LTR.

## Run it

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Pages (language-prefixed routing)

Real paths with react-router-dom (BrowserRouter). The language is the
first part of every URL: `/en`, `/ar`, `/ru`, `/hi`. The root path `/`
redirects to the saved language, otherwise `/en`. Switching language
keeps the same page, dish pages included. Unknown URLs show a friendly
404 page in the current language. `vercel.json` rewrites every path to
`index.html` so direct links and refreshes work on Vercel. Each page
sets its document title and meta description in the current language;
the site stays noindex until launch.

- `/<lang>` Home: hero with badge pill and live open-now status, stats
  strip, signature dishes with Order buttons, story split with photo
  collage, reviews card, order section with aggregator logo buttons
  plus Call and WhatsApp, visit teaser with photo
- `/<lang>/menu` Full menu grouped into category sections with headings
  and counts, search across all four languages including ingredients,
  category filter chips, sort by featured, price or name, result count,
  clear filters, an empty state and a Download PDF menu button; every
  dish card links to its dish page and has an Order button
- `/<lang>/menu/<dish-id>` A page for every dish: large photo, name,
  price or price by size, description, ingredients, allergens,
  nutrition (TBC), Signature tag where present, order options, a back
  to menu link and other dishes from the same category
- `/<lang>/about` Restaurant story with photo collage, values cards,
  counters concept chips, gallery grid with hover zoom and caption
  overlays, and a closing order strip with aggregator logos
- `/<lang>/order` Call card and WhatsApp card, plus one card per
  aggregator (Careem, Talabat, EatEasy) showing its logo badge, a short
  description and an order button with the logo
- `/<lang>/visit` Map, address, hours with live open-now status
  (Asia/Dubai), phone, directions, wheelchair-accessible entrance
  note, and an order section with the aggregator logo buttons
- `/<lang>/privacy` Privacy policy prose with an updated line and ten
  sections
- `/<lang>/faq` Frequently asked questions in an accessible accordion

## Features

- **Order modal**: tapping Order on any dish opens an accessible dialog
  (backdrop click and Escape close it, focus starts on the close button)
  with the dish photo, name, description and price, then buttons for
  Careem, Talabat and EatEasy, plus Call and WhatsApp. The WhatsApp link
  carries a prefilled message naming the dish.
- **Aggregator logos**: Careem, Talabat and EatEasy are drawn as inline
  styled wordmark badges (text plus small SVG marks, brand colors), so
  they render crisply in both themes with no hotlinked logo files. They
  appear in the order modal, on the Home, About, Order and Visit pages,
  and in the footer.
- **Menu search and filters**: search matches dish names, descriptions
  and ingredients in English, Arabic, Russian and Hindi at the same
  time, combined with category chips and sorting, with a live result
  count. Dishes are grouped under category headings, and empty sections
  hide while searching.
- **Dish pages**: tapping a dish photo, its name or the Details button
  opens the dish page at `/<lang>/menu/<dish-id>` with the photo,
  description, price, a nutrition grid (calories, protein, fat, carbs,
  currently TBC), the ingredient list, allergen chips, the order
  options and other dishes from the same category.
- **Download PDF menu**: the Menu page and footer link to a PDF menu.
  The href is a `#` placeholder in `src/i18n.js` until the real PDF file
  is provided.
- **Brand logo**: the restaurant group logo is shown in the header and
  footer in a rounded cream chip, and used as the favicon. Source:
  https://www.albaitalsoorygrp.com/storage/logo/1786860521_53114.png
  If the image fails to load, the drawn house mark is shown instead.
- **Floating WhatsApp button**: a green circular button on every page,
  sitting above the mobile action bar on small screens, with a subtle
  pulse that respects reduced motion settings.
- **Mobile action bar**: Call, Order and Directions shortcuts pinned to
  the bottom on small screens.
- **Footer socials**: Instagram, Facebook, TikTok, LinkedIn, YouTube
  and WhatsApp icon buttons, explore links, contact details, aggregator
  logo links, and a legal column linking to the Privacy and FAQ pages
  and the PDF menu.

## Themes and languages

- **Dark theme** (default): charcoal + warm gold + ember.
- **Light theme**: warm ivory/cream, charcoal text, gold/ember accents.
  Toggle in the header (sun/moon); the choice persists in `localStorage`.
- **Language dropdown**: a custom dropdown in the header. The button
  shows the current rectangular flag image, and the panel lists each
  language with its flag image and name in its own script: English (UK
  flag), Arabic (Saudi Arabia flag), Russian (Russia flag) and Hindi
  (India flag). Flag images come from flagcdn.com, since flag emoji do
  not render on Windows. The panel closes on outside click, Escape and
  selection, and supports arrow keys. The choice persists in
  `localStorage`, sets the document language and direction, and updates
  the page title. Arabic is RTL; Russian headings use Playfair Display
  for Cyrillic, and Hindi uses Noto Sans Devanagari with Noto Serif
  Devanagari headings.

## Facts and links

- Phone: 050 872 9057. Open daily 1:00 PM to 1:00 AM. Rated 4.6 stars
  from 101 Google reviews. Plus code 369M+3P Dubai.
- Menu names and AED prices come from the restaurant's Careem (Al Barsha
  South) listing; prices may vary by platform, which the order modal
  notes.
- Aggregator links: Careem and Talabat open their Arabic pages when the
  site language is Arabic and their English pages otherwise; EatEasy
  links to the Arjan listing.
- WhatsApp links use the restaurant phone number (wa.me/971508729057).
- Instagram and TikTok are linked as @albit.alsoory. The Facebook,
  LinkedIn and YouTube footer icons are placeholders: their hrefs are
  `#` in `src/i18n.js` until the real profile URLs are confirmed, then
  only those values need replacing. The PDF menu link is also a `#`
  placeholder until the file is provided.
- Ingredients, nutrition and allergens are placeholder estimates in
  `src/data/menu.js` (see the `dishDetails` map), pending the exact
  menu details from the restaurant.
- The butchery/counters section on the About page is a design concept,
  labeled as such, to be confirmed with the restaurant.

## Images

Menu and page photography is real food photography referenced by remote URL
from `src/data/images.js` (the project itself stays text-only), with lazy
loading and a styled fallback if a URL ever fails. Photos are
representative of each dish; replace them with the restaurant's own
photography when originals are available. Source pages:

- `mixed-grill-plate` source page: https://www.bayut.com/mybayut/ar/%D9%85%D8%B7%D8%A7%D8%B9%D9%85-%D9%85%D8%B4%D8%A7%D9%88%D9%8A-%D8%AF%D8%A8%D9%8A/
- `meat-grill-plate` source page: https://www.mosaicrestaurant.com/produit/mixed-mahshi-plate/
- `al-bait-syria-grills` source page: https://tamkeen360.com/r/al-farooj-al-shami?lang=ar
- `meat-kebab-plate` source page: https://www.talabat.com/oman/mrshawarma
- `shish-tawook-plate` source page: https://www.talabat.com/ar/qatar/loris
- `khashkhash-kebab` source page: https://byblos.tilda.ws/kitchenen/tproduct/781682249-109131457731-khash-khash-kebab
- `arayes-plate` source page: https://www.luvele.com.au/blogs/recipe-blog/arayes-middle-eastern-ground-meat-stuffed-pita
- `toshka-arayes` source page: https://www.talabat.com/uae/restaurant/761638/ahal-hartna-restaurant-al-khan?aid=1533
- `lamb-chops` source page: https://www.ristorantealpezzo.it/
- `boneless-charcoal-chicken` source page: https://www.egmenus.com/restaurant/kababgy-el-sharkawy
- `tikka-meat-sandwich` source page: https://www.tikkaboti.com/
- `meat-kebab-sandwich` source page: https://order.mashawi.com/categories/1710/sandwiches
- `shish-tawook-sandwich` source page: https://beirutpasha.com/menu/
- `arabic-salad` source page: https://www.nonguiltypleasures.com/arabic-chopped-salad/
- `tabbouleh` source page: https://jessicainthekitchen.com/tabbouleh/
- `fattoush` source page: https://plenoa.app/recipes/salads
- `hummus` source page: https://corgeat.com/fr/meal/hummus
- `garlic-cream` source page: https://www.bulkfork.com/toum-lebanese-garlic-sauce-recipe/
- `fried-kibbeh` source page: https://falasteenifoodie.com/lebanese-fried-kibbeh-recipe/
- `kunafa-cheese` source page: https://tabkh.3arabhub.com/
- `kunafa-qushta` source page: https://icona.almasryalyoum.com/
- `orange-juice` source page: https://www.wise-geek.com/
- `pomegranate-juice` source page: https://www.harfieldtableware.co.uk/product/large-american-tumbler-400ml/
- `family-combo-4` source page: https://www.talabat.com/uae/tikka-and-kabab-restaurant-rak-branch
- `family-combo-6` source page: https://www.talabat.com/ar/oman/old-turkish
- `hero` source page: https://deliveroo.ae/menu/al-ain/al-wutah/sizzle-grill-al-ain
- `feast` source page: https://www.orangeroom-lebanesemile.co.uk/
- `grillSmoke` source page: https://nativedelightplus.ng/
- `shawarma` source page: https://atlas.skipthedishes.com/bashas-shawarma
- `interior` source page: http://damascushouse.cz

## Project structure

```
src/
  App.jsx            routing, theme, language, open-now status, modals
  routing.js         language-prefixed path helpers
  seo.js             per-page title and meta description hook
  i18n.js            EN/AR/RU/HI strings + external links
  styles.css         both themes via CSS variables
  data/menu.js       categories, dishes, AED prices, placeholder
                     ingredients, nutrition and allergens (EN/AR/RU/HI)
  data/images.js     photo URLs + source-page credits
  components/        Header, Footer, DishCard, SafeImage, PageHero,
                     AggregatorLogo (with OrderOptions), OrderModal,
                     LanguageDropdown, BrandLogo, icons
  pages/             Home, Menu, Dish, About, Order, Visit, Privacy,
                     Faq, NotFound
```
