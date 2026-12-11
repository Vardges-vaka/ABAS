// Social profile, covers, highlight covers and post templates. Facts only.
export const FONT_LINK = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@400;500;700&family=Noto+Sans+Devanagari:wght@400;500;700&family=Noto+Serif+Devanagari:wght@600;700&display=block';

const head = (css) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><link href="${FONT_LINK}" rel="stylesheet"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100vw;height:100vh;overflow:hidden;background:#12100d;color:#f5ecdc;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.en{font-family:Fraunces,serif;font-weight:700;line-height:1.08}
.ar{font-family:'Noto Kufi Arabic',sans-serif;font-weight:700;direction:rtl;line-height:1.55}
.gold{color:#d9ab4e}
.rule{height:2px;background:linear-gradient(90deg,transparent,#d9ab4e,transparent)}
${css}</style></head><body>`;
const logo = (base, name = 'logo-primary-black-circle') => `${base}kit/logo/${name}.svg`;
const photo = (base, k) => `${base}assets/photos/${k}.jpg`;

// ----- profile and covers -----
const profile = (base) => head(`body{display:flex;align-items:center;justify-content:center;background:#000}img{width:1000px;height:1000px}`) + `<img src="${logo(base)}">`;

const cover = ({ w, h, boxW, boxH, offX = 0, logoSize, en, ar, sub, photos }) => (base) => {
  const side = (w - boxW) / 2 + 0;
  return head(`
.bg{position:absolute;inset:0;display:flex}
.bg div{flex:1;background-size:cover;background-position:center}
.shade{position:absolute;inset:0;background:radial-gradient(ellipse ${Math.round(boxW * 0.62)}px ${Math.round(boxH * 1.05)}px at ${w / 2 + offX}px 50%,rgba(18,16,13,.97) 0,rgba(18,16,13,.93) 62%,rgba(18,16,13,.35) 100%)}
.box{position:absolute;left:${side + offX}px;top:${(h - boxH) / 2}px;width:${boxW}px;height:${boxH}px;display:flex;align-items:center;justify-content:center;gap:${logoSize * 0.14}px}
.box img{width:${logoSize}px;height:${logoSize}px}
.t{text-align:center;white-space:nowrap}.t .en{font-size:${en}px}.t .ar{font-size:${ar}px}
.t .rule{margin:${sub * 0.35}px 0}.t p{font-size:${sub}px;font-weight:500;line-height:1.6}`) +
    `<div class="bg">${photos.map((p) => `<div style="background-image:url('${photo(base, p)}')"></div>`).join('')}</div><div class="shade"></div>
<div class="box"><img src="${logo(base)}"><div class="t"><div class="en gold">Al Bait Al Soory</div><div class="ar">مطعم البيت السوري</div><div class="rule"></div><p>Syrian charcoal grill · Arjan, Dubai<br>Open daily 1 PM to 1 AM</p></div></div>`;
};

// ----- highlight covers: simple line icons -----
const ICONS = {
  menu: '<path d="M22 20h20a8 8 0 0 1 8 8v52a8 8 0 0 0-8-8H22zM78 20H58a8 8 0 0 0-8 8v52a8 8 0 0 1 8-8h20z"/>',
  grills: '<path d="M18 82 82 18M76 18h6v6"/><rect x="31" y="49" width="18" height="18" rx="4" transform="rotate(-45 40 58)"/><rect x="49" y="31" width="18" height="18" rx="4" transform="rotate(-45 58 40)"/><path d="M62 84c-6-4-6-10 0-17 1 5 4 5 5 3 6 6 5 12-5 14z"/>',
  combos: '<path d="M14 66h72M20 66a30 30 0 0 1 60 0M50 36v-8M44 27h12M18 76h64"/>',
  sweets: '<ellipse cx="50" cy="46" rx="34" ry="16"/><path d="M16 46v14c0 9 15 16 34 16s34-7 34-16V46"/><path d="M38 44l6 4M50 39l6 3M57 50l7-3"/>',
  order: '<path d="M24 34h52l-5 48H29zM38 42V30a12 12 0 0 1 24 0v12"/>',
  location: '<path d="M50 86S24 60 24 40a26 26 0 0 1 52 0c0 20-26 46-26 46z"/><circle cx="50" cy="40" r="9"/>',
};
const highlight = (k, en, ar) => () => head(`body{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 50%,#262019,#12100d 60%)}
.c{width:760px;height:760px;border-radius:50%;border:12px solid #d9ab4e;box-shadow:0 0 0 16px #12100d,0 0 0 21px #c93b2a;display:flex;flex-direction:column;align-items:center;justify-content:center}
svg{width:330px;height:330px;fill:none;stroke:#e8c476;stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round}
.en{font-size:84px;margin-top:6px}.ar{font-size:54px;color:#d9ab4e}`) + `<div class="c"><svg viewBox="0 0 100 100">${ICONS[k]}</svg><div class="en">${en}</div><div class="ar">${ar}</div></div>`;

export const social = [
  { name: 'profile-1080x1080', w: 1080, h: 1080, html: profile },
  { name: 'cover-facebook-1640x924', w: 1640, h: 924, html: cover({ w: 1640, h: 924, boxW: 1400, boxH: 600, logoSize: 400, en: 94, ar: 62, sub: 34, photos: ['family4', 'family6'] }) },
  { name: 'banner-youtube-2560x1440', w: 2560, h: 1440, html: cover({ w: 2560, h: 1440, boxW: 1546, boxH: 423, logoSize: 400, en: 100, ar: 60, sub: 34, photos: ['grill', 'family4', 'kebab'] }) },
  { name: 'cover-linkedin-1584x396', w: 1584, h: 396, html: cover({ w: 1584, h: 396, boxW: 940, boxH: 360, offX: 130, logoSize: 270, en: 62, ar: 40, sub: 23, photos: ['grill', 'family4', 'kebab'] }) },
  ...[['menu', 'Menu', 'القائمة'], ['grills', 'Grills', 'مشاوي'], ['combos', 'Combos', 'كومبو'], ['sweets', 'Sweets', 'حلويات'], ['order', 'Order', 'اطلب'], ['location', 'Location', 'الموقع']]
    .map(([k, en, ar]) => ({ name: `highlight-${k}-1080x1920`, w: 1080, h: 1920, highlight: true, html: highlight(k, en, ar) })),
];

// ----- post templates -----
// Layout: header, flexible middle, footer. On the 1920 story the top 220px and bottom 300px stay clear
// of the app's own buttons.
const frame = (base, css, middle) => head(`
.p{width:100vw;height:100vh;display:flex;flex-direction:column;padding:48px 56px}
.hd{display:flex;align-items:center;justify-content:space-between;gap:24px}
.hd img{width:118px;height:118px}
.hd .n{flex:1}.hd .en{font-size:38px}.hd .ar{font-size:26px}
.tag{background:#c93b2a;color:#fff;border-radius:99px;padding:14px 28px;font-weight:700;font-size:24px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.ft{text-align:center;font-size:27px;line-height:1.5;color:#cfc2a8}.ft .rule{margin-bottom:18px}.ft b{color:#f5ecdc}
.mid{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;padding:30px 0}
.shot{flex:1;min-height:0;border-radius:28px;background-size:cover;background-position:center;border:2px solid rgba(232,196,118,.45)}
@media (min-height:1700px){.p{padding:220px 56px 300px}}
${css}`) + `<div class="p">
<div class="hd"><img src="${logo(base)}"><div class="n"><div class="en gold">Al Bait Al Soory</div><div class="ar" style="text-align:left">مطعم البيت السوري</div></div>__TAG__</div>
<div class="mid">${middle}</div>
<div class="ft"><div class="rule"></div><b>Arjan, Dubai · Open daily 1 PM to 1 AM</b><br>WhatsApp and phone: 050 872 9057</div></div>`;
const tagged = (html, tag) => html.replace('__TAG__', tag ? `<span class="tag">${tag}</span>` : '');
const names = `.names{text-align:center;padding-top:30px}.names .en{font-size:66px}.names .ar{font-size:50px;color:#d9ab4e}.names p{font-size:30px;line-height:1.5;color:#cfc2a8;margin-top:12px}`;

export const templates = [
  { name: 'dish-spotlight', html: (b) => tagged(frame(b, names,
    `<!-- EDIT: photo, English name, Arabic name, one line -->
<div class="shot" style="background-image:url('${photo(b, 'khash')}')"></div>
<div class="names"><div class="en">Khashkhash Kebab</div><div class="ar">كباب خشخاش</div><p>Meat kebab skewers on the house khashkhash sauce</p></div>`), 'From the grill') },
  { name: 'family-combo', html: (b) => tagged(frame(b, names + '.names .en{font-size:58px}',
    `<!-- EDIT: photo, combo name, what is inside (copy from the menu) -->
<div class="shot" style="background-image:url('${photo(b, 'family6')}')"></div>
<div class="names"><div class="en">Combo Grills for 6 Persons</div><div class="ar">مشاوي كومبو 6 اشخاص</div><p>1 kg mixed grill, charcoal chicken, tabbouleh, fattoush,<br>fried kibbeh and mutabal, with dips, potatoes and bread</p></div>`), 'Family table') },
  { name: 'order-now', html: (b) => tagged(frame(b, names + `
.btns{display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px;margin-top:28px}
.btn{border-radius:99px;padding:24px 0;text-align:center;font-weight:700;font-size:34px;background:#f5ecdc;color:#12100d}
.btn.wa{grid-column:1/-1;background:#157f41;color:#fff}`,
    `<!-- EDIT: photo. Buttons are pictures in a post: add the real link as a link sticker or in the bio -->
<div class="shot" style="background-image:url('${photo(b, 'mixed')}')"></div>
<div class="names"><div class="en">Order now</div><div class="ar">اطلب الآن</div></div>
<div class="btns"><div class="btn wa">WhatsApp 050 872 9057</div><div class="btn">Careem</div><div class="btn">Talabat</div><div class="btn">EatEasy</div></div>`), '') },
  { name: 'review-quote', html: (b) => tagged(frame(b, `
.card{flex:1;min-height:0;border:2px solid rgba(232,196,118,.45);border-radius:28px;background:#1e1a15;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:60px;gap:36px}
.stars{font-size:64px;color:#e8c476;letter-spacing:10px}
.q{font-family:Fraunces,serif;font-size:54px;line-height:1.35}
.who{font-size:30px;color:#cfc2a8}
.strip{height:300px;flex:none;border-radius:28px;background-size:cover;background-position:center;margin-top:26px}
.score{text-align:center;font-size:30px;margin-top:22px;color:#d9ab4e;font-weight:600}
@media (min-height:1700px){.strip{height:380px}}`,
    `<!-- EDIT: paste one real Google review word for word, set the stars to match it, add the reviewer's first name. Never write or change a review. -->
<div class="card"><div class="stars">★★★★★</div><div class="q">[ Paste a real Google review here, word for word ]</div><div class="who">[ Reviewer first name ] · Google review</div></div>
<div class="strip" style="background-image:url('${photo(b, 'family4')}')"></div>
<div class="score">Rated 4.6 from 101 Google reviews (11 December 2026)</div>`), 'Guest review') },
];
