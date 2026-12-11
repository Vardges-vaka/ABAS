# Al Bait Al Soory — Website

Bilingual (English / Arabic, with full RTL) multi-page website for
**Al Bait Al Soory** (مطعم البيت السوري), a Syrian family restaurant in
Arjan, Al Barsha South, Dubai. Built with React + Vite, no router or UI
dependencies.

## Run it

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Pages (hash routing)

Hash-based routing, so it works on any static host and from a file preview,
with working browser back/forward:

- `#/` — Home: hero, signature dishes, story teaser, reviews, order/visit teasers
- `#/menu` — Full menu with category filter, photos and AED prices
- `#/about` — Restaurant story, values, counters concept, photo gallery
- `#/order` — Call the restaurant, or order via Careem, Talabat or EatEasy
- `#/visit` — Map, address, hours with live open-now status (Asia/Dubai),
  phone, directions, wheelchair-accessible entrance note

## Themes & language

- **Dark theme** (default): charcoal + warm gold + ember.
- **Light theme**: warm ivory/cream, charcoal text, gold/ember accents.
  Toggle in the header (sun/moon); the choice persists in `localStorage`.
- **English / Arabic** toggle in the header; Arabic switches the whole
  layout to RTL. The choice also persists.

## Facts & links

- Phone: 050 872 9057 · Open daily 1:00 PM – 1:00 AM · 4.6★ from 101
  Google reviews · Plus code 369M+3P Dubai.
- Menu names and AED prices from the restaurant's Careem (Al Barsha South)
  listing; prices may vary by platform.
- Aggregator links (verified 2026-12-11): Careem and Talabat switch
  between English/Arabic with the site language; EatEasy links to the
  Arjan listing.
- The butchery/counters section on the About page is a design concept,
  labeled as such, to be confirmed with the restaurant.

## Images

Menu and page photography is real food photography referenced by remote URL
from `src/data/images.js` (the project itself stays text-only), with lazy
loading and a styled fallback if a URL ever fails. Photos are
representative of each dish — replace them with the restaurant's own
photography when originals are available. Source pages:

- `mixed-grill-plate` — source page: https://www.bayut.com/mybayut/ar/%D9%85%D8%B7%D8%A7%D8%B9%D9%85-%D9%85%D8%B4%D8%A7%D9%88%D9%8A-%D8%AF%D8%A8%D9%8A/
- `meat-grill-plate` — source page: https://www.mosaicrestaurant.com/produit/mixed-mahshi-plate/
- `al-bait-syria-grills` — source page: https://tamkeen360.com/r/al-farooj-al-shami?lang=ar
- `meat-kebab-plate` — source page: https://www.talabat.com/oman/mrshawarma
- `shish-tawook-plate` — source page: https://www.talabat.com/ar/qatar/loris
- `khashkhash-kebab` — source page: https://byblos.tilda.ws/kitchenen/tproduct/781682249-109131457731-khash-khash-kebab
- `arayes-plate` — source page: https://www.luvele.com.au/blogs/recipe-blog/arayes-middle-eastern-ground-meat-stuffed-pita
- `toshka-arayes` — source page: https://www.talabat.com/uae/restaurant/761638/ahal-hartna-restaurant-al-khan?aid=1533
- `lamb-chops` — source page: https://www.ristorantealpezzo.it/
- `boneless-charcoal-chicken` — source page: https://www.egmenus.com/restaurant/kababgy-el-sharkawy
- `tikka-meat-sandwich` — source page: https://www.tikkaboti.com/
- `meat-kebab-sandwich` — source page: https://order.mashawi.com/categories/1710/sandwiches
- `shish-tawook-sandwich` — source page: https://beirutpasha.com/menu/
- `arabic-salad` — source page: https://www.nonguiltypleasures.com/arabic-chopped-salad/
- `tabbouleh` — source page: https://jessicainthekitchen.com/tabbouleh/
- `fattoush` — source page: https://plenoa.app/recipes/salads
- `hummus` — source page: https://corgeat.com/fr/meal/hummus
- `garlic-cream` — source page: https://www.bulkfork.com/toum-lebanese-garlic-sauce-recipe/
- `fried-kibbeh` — source page: https://falasteenifoodie.com/lebanese-fried-kibbeh-recipe/
- `kunafa-cheese` — source page: https://tabkh.3arabhub.com/
- `kunafa-qushta` — source page: https://icona.almasryalyoum.com/
- `orange-juice` — source page: https://www.wise-geek.com/
- `pomegranate-juice` — source page: https://www.harfieldtableware.co.uk/product/large-american-tumbler-400ml/
- `family-combo-4` — source page: https://www.talabat.com/uae/tikka-and-kabab-restaurant-rak-branch
- `family-combo-6` — source page: https://www.talabat.com/ar/oman/old-turkish
- `hero` — source page: https://sararestaurang.se/menu
- `grillSmoke` — source page: https://nativedelightplus.ng/
- `shawarma` — source page: https://atlas.skipthedishes.com/bashas-shawarma
- `interior` — source page: http://damascushouse.cz

## Project structure

```
src/
  App.jsx            routing, theme, language, open-now status
  i18n.js            EN/AR strings + verified external links
  styles.css         both themes via CSS variables
  data/menu.js       categories, dishes, AED prices (EN/AR)
  data/images.js     photo URLs + source-page credits
  components/        Header, Footer, DishCard, SafeImage, PageHero, icons
  pages/             Home, Menu, About, Order, Visit
```
