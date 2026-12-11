// The brand book: A4 landscape pages. All paths are relative to brand/.
import { FONT_LINK } from './art.mjs';

const L = (n) => `kit/logo/${n}.svg`;
const P = (n) => `assets/photos/${n}.jpg`;
const T = (n) => `assets/preview/${n}.jpg`;
const S = T;

export function book(colors) {
  let n = 0;
  const page = (title, body, cls = '') => {
    n++;
    return `<section class="page ${cls}">${title ? `<header><h2>${title}</h2><span>Al Bait Al Soory · Brand book · ${n}</span></header>` : ''}<div class="body">${body}</div></section>`;
  };
  const sw = (c) => `<div class="sw"><i style="background:${c.hex}"></i><p><b>${c.name}</b><br>${c.use}<br>HEX ${c.hex}<br>RGB ${c.rgb.join(' ')}<br>CMYK ${c.cmykApprox.join(' ')}</p></div>`;
  const tile = (src, label, light = false, extra = '') => `<figure><div class="tile ${light ? 'light' : ''}" ${extra}><img src="${src}"></div><figcaption>${label}</figcaption></figure>`;
  const cap = (ar, en) => `<div class="cap"><p class="ar" dir="rtl">${ar}</p><p>${en}</p></div>`;

  const pages = [
    page('', `<img class="logo" src="${L('logo-primary-black-circle')}"><h1>Al Bait Al Soory</h1><div class="ar big" dir="rtl">مطعم البيت السوري</div><p class="eyebrow">Brand book</p><p>Syrian charcoal grill and generous family plates · Arjan, Dubai</p>`, 'cover'),

    page('The restaurant', `<div class="cols c2">
<div><p class="lead">A Syrian family restaurant in Arjan, Dubai, built around the charcoal grill and plates made for sharing.</p>
<ul>
<li><b>Food:</b> charcoal grills by the plate and by the kilo, family and value combos, mezze, salads, Nabulsi kunafa</li>
<li><b>Where:</b> Arjan, Al Barsha South, Dubai</li>
<li><b>Hours:</b> open daily, 1:00 PM to 1:00 AM</li>
<li><b>Guests say:</b> 4.6 from 101 Google reviews (checked 11 December 2026)</li>
<li><b>Order:</b> WhatsApp or phone 050 872 9057, Careem, Talabat, EatEasy</li>
</ul>
<p class="note">One idea to carry into every post: a Syrian grill table, ready for the family.</p></div>
<div class="photo" style="background-image:url('${P('family4')}')"></div></div>`),

    page('One name, one spelling', `<div class="cols c2">
<div><p class="eyebrow">Always write</p><p class="name gold">Al Bait Al Soory</p><p class="name ar" dir="rtl">مطعم البيت السوري</p>
<p>In profile names and listings add what and where: <b>Al Bait Al Soory Restaurant, Arjan</b>.</p>
<p class="eyebrow">Do not write</p><p class="no">Al Bait Al Suri · Al Bait Syria · Albait Alsoory · Al bait al soory</p></div>
<div><p class="eyebrow">Why this spelling</p><ul>
<li>It is the spelling on the Google listing, the website and the ordering links in this book.</li>
<li>Other spellings are live today (noon Food: "Al Bait Al Suri", Deliveroo: "Al Bait Syria"). Several names make the restaurant harder to find.</li>
<li>An unrelated grocery company uses a very similar name, with a different logo. Writing "Restaurant, Arjan" and always showing this logo keeps guests from calling or following the wrong business.</li>
<li>Arabic starts with "مطعم" (restaurant) for the same reason.</li>
</ul><p class="note">Dish names such as "Al Bait Syria Grill" are menu items and stay as the menu lists them until the owner decides.</p></div></div>`),

    page('The logo', `<div class="cols c2">
<div class="tile tall"><img src="${L('logo-primary-black-circle')}"></div>
<div><p class="lead">A house with a chimney, a yellow letter with dots inside it, a red road beneath, two warm rings and two hearts.</p>
<p>The primary logo is the full colour mark on its black circle. Use it wherever you can: profile pictures, covers, packaging, signs.</p>
<p>On the website the same mark builds itself in an animation (<b>public/images/logo-animated.svg</b>). Use the animation for screens and video openings, never a different animation.</p></div></div>`),

    page('Logo versions', `<div class="grid4">
${tile(L('logo-primary-black-circle'), 'Primary: full colour on black circle')}
${tile(L('logo-full-colour-transparent'), 'Full colour, transparent: dark backgrounds only')}
${tile(L('logo-mono-light'), 'One colour, light: on photos and dark')}
${tile(L('logo-mono-dark'), 'One colour, dark: on ivory and white', true)}
${tile(L('icon-full-colour'), 'Icon: small spaces, dark')}
${tile(L('icon-mono-light'), 'Icon, light')}
${tile(L('icon-mono-dark'), 'Icon, dark', true)}
${tile(L('lockup-horizontal-transparent-for-dark'), 'Horizontal lockup with both names')}
</div><p class="note">Every version is in kit/logo as SVG (sharp at any size) and PNG.</p>`),

    page('Space and size', `<div class="cols c2">
<div><div class="clear"><div class="zone"><img src="${L('logo-primary-black-circle')}"></div></div><p class="center">Clear space on all sides: <b>one eighth of the logo width</b>. Nothing enters it: no text, no edge, no other logo.</p></div>
<div><p class="eyebrow">Smallest sizes</p>
<table><tr><th>Version</th><th>Screen</th><th>Print</th></tr>
<tr><td>Round logo</td><td>64 px</td><td>18 mm</td></tr>
<tr><td>Icon (no rings)</td><td>32 px</td><td>10 mm</td></tr>
<tr><td>Horizontal lockup, width</td><td>240 px</td><td>55 mm</td></tr></table>
<div class="sizes"><img src="${L('logo-primary-black-circle')}" style="width:64px"><img src="${L('icon-full-colour')}" style="width:32px"><img src="${L('lockup-horizontal-transparent-for-dark')}" style="width:240px"></div>
<p>Below 64 px the rings turn into blur: switch to the icon.</p></div></div>`),

    page('Do and do not', `<div class="grid4 dd">
${tile(L('logo-primary-black-circle'), '<b class="ok">Do</b> use the black circle on photos')}
${tile(L('logo-mono-dark'), '<b class="ok">Do</b> use one dark colour on light paper', true)}
${tile(L('lockup-horizontal-transparent-for-dark'), '<b class="ok">Do</b> keep the supplied lockup')}
${tile(L('icon-mono-light'), '<b class="ok">Do</b> use the icon when space is tight')}
<figure><div class="tile"><img src="${L('logo-primary-black-circle')}" style="transform:scale(1.5,.6)"></div><figcaption><b class="bad">Do not</b> stretch or squash</figcaption></figure>
<figure><div class="tile"><img src="${L('logo-primary-black-circle')}" style="filter:hue-rotate(190deg)"></div><figcaption><b class="bad">Do not</b> change the colours</figcaption></figure>
<figure><div class="tile"><img src="${L('logo-primary-black-circle')}" style="transform:rotate(-24deg)"></div><figcaption><b class="bad">Do not</b> rotate or tilt</figcaption></figure>
<figure><div class="tile light"><img src="${L('logo-full-colour-transparent')}"></div><figcaption><b class="bad">Do not</b> put the colour version without its circle on light</figcaption></figure>
</div><p class="note">Also: no shadows, outlines or new effects, and never retype the name next to the logo in another font.</p>`),

    page('Colours', `<div class="grid5">${colors.map(sw).join('')}</div>
<p class="note">Balance in a design: about 70% charcoal, 20% ivory and photo, 7% gold, 3% ember red. Red is for one thing per design: the button or the label. Logo colours stay inside the logo. CMYK is approximate: print a proof first.</p>`),

    page('Typography', `<div class="cols c2">
<div class="type"><p class="eyebrow">English and Russian</p><p style="font:700 40px Fraunces">Charcoal grill, family plates</p><p style="font:700 32px Fraunces">Мангал на углях, блюда на семью</p><p>Headings: <b>Fraunces</b> Bold. Text: <b>Inter</b> Regular and SemiBold.<br>Меню и тексты на русском: Fraunces и Inter.</p></div>
<div class="type"><p class="eyebrow">Arabic and Hindi</p><p class="ar" dir="rtl" style="font-size:34px;font-weight:700">مشاوي على الفحم وأطباق للعائلة</p><p>Arabic headings and text: <b>Noto Kufi Arabic</b>. Right to left, no letter spacing, no capitals effects.</p><p style="font:700 30px 'Noto Serif Devanagari'">चारकोल ग्रिल और पारिवारिक प्लेटें</p><p style="font-family:'Noto Sans Devanagari'">Hindi headings: <b>Noto Serif Devanagari</b>. Text: <b>Noto Sans Devanagari</b>.</p></div></div>
<p class="note">All fonts are free Google Fonts (links in kit/fonts.md). Sizes on a 1080 px wide post: headline 56 to 72, name or dish 40 to 50, details 27 to 32. Nothing smaller than 24.</p>`),

    page('Photo style', `<div class="photos">
<figure><div class="ph" style="background-image:url('${P('five')}')"></div><figcaption>The feast from above on a dark table: the hero style</figcaption></figure>
<figure><div class="ph" style="background-image:url('${P('chops')}')"></div><figcaption>Wood, copper and warm light around the grill</figcaption></figure>
<figure><div class="ph" style="background-image:url('${P('khash')}')"></div><figcaption>One dish, deep background, red sauce as the accent</figcaption></figure>
<figure><div class="ph" style="background-image:url('${P('grill')}')"></div><figcaption>Grill platter with bread, dips and vegetables in frame</figcaption></figure></div>
<div class="cols c2"><ul><li>Only real food from this kitchen. No stock photos and no AI pictures.</li><li>Prefer dark, calm surfaces so gold and ivory text stays readable.</li><li>Shoot from above for tables, at 45 degrees for single plates.</li></ul>
<ul><li>Soft light from one side. No direct phone flash.</li><li>Do not oversaturate: meat stays brown, greens stay natural.</li><li>New shots to add: the charcoal fire, skewers on the grill, the team, the dining room and front.</li></ul></div>`),

    page('Voice and tone', `<div class="cols c2">
<div><p class="lead">Like a host at a family table: warm, short, generous, plain.</p><ul>
<li>Talk about the food and who it feeds.</li><li>Arabic first for Arabic speakers, English beside or below it.</li><li>One call to action per post.</li><li>Facts only: no "best in Dubai", no promises we cannot show, no invented reviews.</li><li>Prices only when checked that day: they differ between apps.</li><li>One or two emojis at most.</li></ul></div>
<div>${cap('من الفحم إلى سفرتكم: كباب خشخاش على صلصة البيت. اطلبوه عبر واتساب.', 'From the charcoal to your table: khashkhash kebab on the house sauce. Order on WhatsApp.')}
${cap('جمعة العيلة؟ مشاوي كومبو لستة أشخاص، مع التبولة والفتوش والكبة المقلية.', 'Family gathering? The grill combo for six, with tabbouleh, fattoush and fried kibbeh.')}
${cap('كنافة نابلسية بالجبنة والفستق الحلبي، آخر لقمة تستاهل.', 'Nabulsi kunafa with cheese and Aleppo pistachio: a last bite worth waiting for.')}
${cap('مفتوحين كل يوم من الواحدة ظهراً حتى الواحدة بعد منتصف الليل، في أرجان.', 'Open every day from 1 PM to 1 AM, in Arjan.')}</div></div>`),

    page('Social media layout', `<div class="cols c3">
<div><p class="eyebrow">Every design</p><ul><li>Logo and name at the top</li><li>One photo, as large as possible</li><li>One headline, one label in red</li><li>Footer: Arjan, hours, WhatsApp</li><li>Side margins 56 px on 1080 px</li></ul></div>
<div><p class="eyebrow">Sizes</p><ul><li>Feed post: 1080 x 1350</li><li>Story and reel cover: 1080 x 1920</li><li>Stories: keep text out of the top 220 px and bottom 300 px</li><li>Profile picture: 1080 x 1080, shown as a circle</li><li>Covers: text stays in the centre safe area</li></ul></div>
<div><p class="eyebrow">Profile</p><ul><li>Name: Al Bait Al Soory Restaurant, Arjan</li><li>Bio: مشاوي سورية على الفحم · Syrian charcoal grill · Arjan, Dubai · 1 PM to 1 AM</li><li>Link: the website or WhatsApp, never an advert page</li><li>Highlights: Menu, Grills, Combos, Sweets, Order, Location</li></ul></div></div>
<div class="hl">${['menu', 'grills', 'combos', 'sweets', 'order', 'location'].map((k) => `<div style="background-image:url('assets/preview/highlight-${k}-1080x1920.jpg')"></div>`).join('')}</div>`),

    page('Covers and profile', `<div class="covers">
<figure class="pr"><img class="round" src="${S('profile-1080x1080')}"><figcaption>Profile picture</figcaption></figure>
<figure><img src="${S('cover-facebook-1640x924')}"><figcaption>Facebook cover, 1640 x 924</figcaption></figure>
<figure><img src="${S('banner-youtube-2560x1440')}"><figcaption>YouTube banner, 2560 x 1440</figcaption></figure>
<figure class="wide"><img src="${S('cover-linkedin-1584x396')}"><figcaption>LinkedIn cover, 1584 x 396</figcaption></figure></div>`),

    page('Post templates: feed', `<div class="posts">${['dish-spotlight', 'family-combo', 'order-now', 'review-quote'].map((k) => `<figure><img src="${T(k + '-1080x1350')}"><figcaption>${k.replace(/-/g, ' ')}</figcaption></figure>`).join('')}</div>
<p class="note">Editable files: kit/templates/html. Change the lines marked EDIT, then export again. The review template holds placeholders only: use real reviews, word for word.</p>`),

    page('Post templates: stories', `<div class="posts">${['dish-spotlight', 'family-combo', 'order-now', 'review-quote'].map((k) => `<figure><img src="${T(k + '-1080x1920')}"><figcaption>${k.replace(/-/g, ' ')}</figcaption></figure>`).join('')}</div>
<p class="note">Buttons drawn in a picture cannot be tapped: add a link sticker for WhatsApp or the ordering app on top of the story.</p>`),
  ];

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Al Bait Al Soory brand book</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="${FONT_LINK}" rel="stylesheet"><style>
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{background:#000;color:#f5ecdc;font:13px/1.55 Inter,sans-serif}
.page{width:297mm;height:210mm;background:#12100d;padding:12mm 14mm;overflow:hidden;position:relative;display:flex;flex-direction:column;break-after:page;margin:0 auto}
.page:last-child{break-after:auto}
@media screen{.page{margin:16px auto}}
header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid rgba(232,196,118,.3);padding-bottom:3mm;margin-bottom:6mm}
header span{color:#b3a68c;font-size:10px}
h2{font:700 30px Fraunces,serif;color:#d9ab4e}
.body{flex:1;min-height:0;display:flex;flex-direction:column;gap:5mm}
.ar{font-family:'Noto Kufi Arabic',sans-serif}
.gold{color:#d9ab4e}
b{color:#f5ecdc}
p,li{color:#cfc2a8}
ul{padding-left:18px}li{margin-bottom:2.2mm}
.lead{font:600 22px/1.4 Fraunces,serif;color:#f5ecdc;margin-bottom:5mm}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:11px;font-weight:700;color:#e0523d;margin:3mm 0 2mm}
.note{border-left:3px solid #c93b2a;background:#1e1a15;padding:3mm 4mm;margin-top:3mm}
.cols{display:grid;gap:10mm;min-height:0}.c2{grid-template-columns:1fr 1fr}.c3{grid-template-columns:1fr 1fr 1fr}
.body>.cols:only-child{flex:1}
.photo{border-radius:5mm;background:center/cover;min-height:120mm}
.cover{align-items:center;justify-content:center;text-align:center;background:radial-gradient(circle at 50% 36%,#2b1d12,#12100d 62%)}
.cover .body{flex:none;align-items:center;gap:3mm}
.cover .logo{width:82mm;height:82mm}
h1{font:700 52px Fraunces,serif;color:#d9ab4e;line-height:1.2}
.big{font-size:30px;font-weight:700}
.cover .eyebrow{font-size:14px}
.name{font:700 40px Fraunces,serif;color:#f5ecdc;line-height:1.4}.name.ar{font-family:'Noto Kufi Arabic';font-size:32px;text-align:left}.name.gold{color:#d9ab4e}
.no{font-size:16px;text-decoration:line-through;text-decoration-color:#e0523d}
.tile{background:#262019;border-radius:4mm;height:48mm;display:flex;align-items:center;justify-content:center;padding:4mm;overflow:hidden}
.tile img{width:100%;height:100%;object-fit:contain}
.tile.light{background:#f5ecdc}
.tile.tall{height:150mm;background:#1e1a15;padding:14mm}
.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}
.dd .tile{height:55mm}
figcaption{font-size:11px;color:#cfc2a8;margin-top:1.5mm;text-align:center;text-transform:none}
.ok{color:#6fce90}.bad{color:#ff6b55}
.clear{display:flex;justify-content:center;margin-bottom:5mm}
.zone{border:2px dashed #e0523d;padding:10mm;background:#1e1a15}
.zone img{width:80mm;height:80mm;display:block;outline:1px dashed #e8c476}
.center{text-align:center}
table{width:100%;border-collapse:collapse;margin-bottom:6mm}td,th{border-bottom:1px solid rgba(232,196,118,.2);padding:3mm 2mm;text-align:left}th{color:#d9ab4e}
.sizes{display:flex;align-items:center;gap:10mm;background:#1e1a15;padding:6mm;border-radius:3mm;margin-bottom:4mm}
.grid5{display:grid;grid-template-columns:repeat(5,1fr);gap:4mm}
.sw{background:#1e1a15;border-radius:4mm;overflow:hidden;border:1px solid rgba(232,196,118,.2)}.sw i{display:block;height:34mm}.sw p{padding:3mm;font-size:11px}
.type p{margin-bottom:4mm}
.photos{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.ph{height:78mm;border-radius:4mm;background:center/cover}
.cap{background:#1e1a15;border-radius:3mm;padding:3mm 4mm;margin-bottom:3mm}.cap .ar{font-size:15px;color:#f5ecdc;line-height:1.9}
.hl{display:flex;justify-content:space-between;margin-top:6mm}.hl div{width:36mm;height:36mm;border-radius:50%;background:center/cover}
.covers{display:grid;grid-template-columns:50mm 1fr 1fr;gap:6mm;align-items:end}.covers img{width:100%;display:block;border-radius:3mm}.covers .round{border-radius:50%}
.covers .wide{grid-column:1/-1;width:210mm;justify-self:center}
.posts{display:grid;grid-template-columns:repeat(4,1fr);gap:5mm}.posts img{width:100%;display:block;border-radius:3mm;border:1px solid rgba(232,196,118,.3)}
.posts figcaption{text-transform:capitalize}
</style></head><body>${pages.join('\n')}</body></html>`;
}
