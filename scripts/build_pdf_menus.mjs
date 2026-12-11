// Build the 4 PDF menus (EN, AR, RU, HI) from src/data/menu.js.
// Run: node scripts/build_pdf_menus.mjs
// Output: public/menus/al-bait-al-soory-menu-<lang>.pdf
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { categories, menuItems, allergenLabels } = await import(pathToFileURL(path.join(ROOT, 'src/data/menu.js')));
const { links } = await import(pathToFileURL(path.join(ROOT, 'src/i18n.js')));
const BUILD = path.join(ROOT, 'build', 'pdf');
const THUMBS = path.join(BUILD, 'thumbs');
const OUT = path.join(ROOT, 'public', 'menus');
fs.mkdirSync(THUMBS, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

// Small JPEG thumbnails keep the PDFs light.
execFileSync('python', ['-c', `
import sys, pathlib
from PIL import Image
src, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
for f in src.glob('*.webp'):
    o = dst / (f.stem + '.jpg')
    if o.exists(): continue
    im = Image.open(f).convert('RGB'); im.thumbnail((420, 420)); im.save(o, quality=82)
`, path.join(ROOT, 'public/images/menu'), THUMBS]);

execFileSync('python', ['-c', `
import sys, qrcode
for name, url in zip(sys.argv[2::2], sys.argv[3::2]):
    qrcode.make(url, box_size=10, border=1).save(sys.argv[1] + '/qr-' + name + '.png')
`, BUILD, 'whatsapp', links.whatsapp, 'map', links.directions, 'instagram', links.instagram]);
const qr = (n) => pathToFileURL(path.join(BUILD, `qr-${n}.png`)).href;


const WA_PATH = 'M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.8-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z';
const ICON = {
  careem: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2f9e44"/><path d="M6.5 13.2c1.6 2.5 3.5 3.7 5.5 3.7s3.9-1.2 5.5-3.7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="8.6" cy="9" r="1.5" fill="#fff"/><circle cx="15.4" cy="9" r="1.5" fill="#fff"/></svg>',
  talabat: '<svg class="ic" viewBox="0 0 24 24"><rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#ff5a00"/><path d="M9.2 6.2v2.6H6.8v2.8h2.4v4.2c0 1.6 1 2.6 2.7 2.6.7 0 1.5-.2 1.9-.4l-.5-2.6c-.2.1-.5.2-.8.2-.5 0-.7-.3-.7-.9v-3.1h2.4V8.8h-2.4V6.2H9.2Z" fill="#fff"/></svg>',
  eateasy: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#0e9594"/><path d="M15.8 7.2c-2.9.2-5.4 1.1-7 2.8-1.4 1.5-2 3.6-1.7 6.2 2.6.3 4.7-.3 6.2-1.7 1.7-1.6 2.6-4.1 2.8-7.3h-.3Z" fill="#fff"/><path d="M7.4 16.6c1.6-3.4 3.8-5.9 6.7-7.7" fill="none" stroke="#0e9594" stroke-width="1.5" stroke-linecap="round"/></svg>',
  wa: `<svg class="ic" viewBox="0 0 448 512"><path fill="currentColor" d="${WA_PATH}"/></svg>`,
  phone: '<svg class="ic" viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 3.2c.5-.5 1.3-.5 1.8 0l1.9 2c.5.5.5 1.2 0 1.7L9.1 8.1a13.6 13.6 0 0 0 6.8 6.8l1.2-1.2c.5-.5 1.2-.5 1.7 0l2 1.9c.5.5.5 1.3 0 1.8l-1 1c-.6.6-1.4.9-2.2.7C10.9 17.9 6.1 13.1 4.9 6.4c-.2-.8.1-1.6.7-2.2Z"/></svg>',
  pin: '<svg class="ic" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7Zm0 9.5A2.5 2.5 0 1 0 12 6.5a2.5 2.5 0 0 0 0 5Z"/></svg>',
  insta: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
};

const BROWSER = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);

const T = {
  en: { dir: 'ltr', wa: 'WhatsApp', map: 'Directions', insta: 'Instagram', call: 'Call', scan: 'Scan or tap', find: 'Order and find us', menu: 'Menu', tagline: 'Syrian charcoal grill and generous family plates', hours: 'Open daily, 1:00 PM to 1:00 AM', address: 'Arjan, Al Barsha South, Dubai', order: 'Order by phone or WhatsApp, or on Careem, Talabat and EatEasy', cur: 'AED', bySize: 'Price by size', sig: 'Signature', allergens: 'May contain', note: 'Prices are in AED as listed on our delivery apps and may vary by platform. Ingredients and allergens are a general guide: if you have an allergy, please tell us before ordering.', page: 'Page' },
  ar: { dir: 'rtl', wa: 'واتساب', map: 'الاتجاهات', insta: 'إنستغرام', call: 'اتصال', scan: 'امسح الرمز أو اضغط', find: 'اطلب وتواصل معنا', menu: 'قائمة الطعام', tagline: 'مشاوي سورية على الفحم وأطباق عائلية سخية', hours: 'مفتوح يومياً من 1:00 ظهراً حتى 1:00 بعد منتصف الليل', address: 'أرجان، البرشاء جنوب، دبي', order: 'اطلب عبر الهاتف أو واتساب، أو من كريم وطلبات وإيت إيزي', cur: 'درهم', bySize: 'السعر حسب الحجم', sig: 'طبق مميز', allergens: 'قد يحتوي على', note: 'الأسعار بالدرهم كما هي في تطبيقات التوصيل وقد تختلف حسب المنصة. المكونات ومسببات الحساسية إرشادية: إذا كانت لديك حساسية، يرجى إخبارنا قبل الطلب.', page: 'صفحة' },
  ru: { dir: 'ltr', wa: 'WhatsApp', map: 'Как добраться', insta: 'Instagram', call: 'Позвонить', scan: 'Отсканируйте или нажмите', find: 'Заказ и контакты', menu: 'Меню', tagline: 'Сирийский гриль на углях и щедрые семейные блюда', hours: 'Ежедневно с 13:00 до 01:00', address: 'Arjan, Al Barsha South, Дубай', order: 'Заказ по телефону или WhatsApp, а также в Careem, Talabat и EatEasy', cur: 'AED', bySize: 'Цена по размеру', sig: 'Фирменное', allergens: 'Может содержать', note: 'Цены в AED указаны как в приложениях доставки и могут отличаться на разных платформах. Состав и аллергены указаны ориентировочно: если у вас аллергия, сообщите нам до заказа.', page: 'Стр.' },
  hi: { dir: 'ltr', wa: 'WhatsApp', map: 'दिशा', insta: 'Instagram', call: 'कॉल करें', scan: 'स्कैन करें या टैप करें', find: 'ऑर्डर करें और हमें खोजें', menu: 'मेन्यू', tagline: 'सीरियाई चारकोल ग्रिल और भरपूर पारिवारिक प्लेटें', hours: 'रोज़ाना दोपहर 1:00 बजे से रात 1:00 बजे तक', address: 'अरजन, अल बरशा साउथ, दुबई', order: 'फ़ोन या WhatsApp से, या Careem, Talabat और EatEasy पर ऑर्डर करें', cur: 'AED', bySize: 'आकार के अनुसार कीमत', sig: 'खास', allergens: 'इसमें हो सकता है', note: 'कीमतें AED में हैं, जैसी डिलीवरी ऐप्स पर दी गई हैं, और प्लेटफ़ॉर्म के अनुसार बदल सकती हैं। सामग्री और एलर्जन सामान्य जानकारी हैं: अगर आपको एलर्जी है, तो कृपया ऑर्डर से पहले हमें बताएं।', page: 'पेज' },
};
const FONTS = {
  en: { head: "'Fraunces', serif", body: "'Inter', sans-serif" },
  ru: { head: "'Fraunces', serif", body: "'Inter', sans-serif" },
  ar: { head: "'Noto Kufi Arabic', sans-serif", body: "'Noto Kufi Arabic', sans-serif" },
  hi: { head: "'Noto Serif Devanagari', serif", body: "'Noto Sans Devanagari', sans-serif" },
};
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logo = pathToFileURL(path.join(ROOT, 'public/images/logo.svg')).href;
const PHONE = '050 872 9057';

function html(lang) {
  const t = T[lang], f = FONTS[lang];
  const loc = lang === 'ar' ? 'ar' : 'en';
  const apps = `<a class="chip app" href="${links.careem[loc]}">${ICON.careem}Careem</a><a class="chip app" href="${links.talabat[loc]}">${ICON.talabat}Talabat</a><a class="chip app" href="${links.eateasy}">${ICON.eateasy}EatEasy</a>`;
  const contact = `<a class="chip wa" href="${links.whatsapp}">${ICON.wa}${t.wa}</a><a class="chip" href="${links.phoneHref}">${ICON.phone}<span dir="ltr">${PHONE}</span></a><a class="chip" href="${links.directions}">${ICON.pin}${t.map}</a><a class="chip" href="${links.instagram}">${ICON.insta}${t.insta}</a>`;
  const qrs = [['whatsapp', t.wa, links.whatsapp], ['map', t.map, links.directions], ['instagram', t.insta, links.instagram]]
    .map(([n, label, url]) => `<a class="qr" href="${url}"><img src="${qr(n)}" alt=""><span>${label}</span></a>`).join('');
  const sections = categories.map((c) => {
    const items = menuItems.filter((i) => i.category === c.id);
    if (!items.length) return '';
    const cards = items.map((i) => {
      const al = (i.allergens || []).map((k) => allergenLabels[k]?.[lang] || k).join(', ');
      const price = i.price != null ? `<b>${i.price}</b> <small>${t.cur}</small>` : `<small>${t.bySize}</small>`;
      return `<article class="dish">
        <img src="${pathToFileURL(path.join(THUMBS, path.basename(i.image, '.webp') + '.jpg')).href}" alt="">
        <div class="txt">
          <div class="top"><h3>${esc(i[lang].name)}</h3><span class="price">${price}</span></div>
          ${i.tag === 'signature' ? `<span class="sig">★ ${t.sig}</span>` : ''}
          ${i[lang].desc ? `<p>${esc(i[lang].desc)}</p>` : ''}
          ${al ? `<p class="al">${t.allergens}: ${esc(al)}</p>` : ''}
        </div></article>`;
    }).join('');
    return `<section class="cat"><h2><span>${esc(c[lang])}</span></h2><div class="grid">${cards}</div></section>`;
  }).join('');

  return `<!doctype html><html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@400;500;700&family=Noto+Sans+Devanagari:wght@400;500;700&family=Noto+Serif+Devanagari:wght@600;700&display=block" rel="stylesheet">
<style>
@page { size: A4; margin: 14mm 12mm 16mm; }
@page :first { margin: 0; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: ${f.body}; color: #2a2119; background: #fff; font-size: 9pt; line-height: 1.4; }
.cover { height: 297mm; background: radial-gradient(circle at 50% 38%, #2b1d12 0%, #120d09 62%); color: #f3e6cf; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; page-break-after: always; padding: 20mm; position: relative; }
.cover img { width: 92mm; height: 92mm; }
.cover .name { font-family: 'Fraunces', serif; font-size: 34pt; color: #e9b949; margin: 9mm 0 1mm; letter-spacing: .5px; }
.cover .name-ar { font-family: 'Noto Kufi Arabic', sans-serif; font-size: 22pt; color: #f3e6cf; margin: 0 0 6mm; }
.cover .menu { font-family: ${f.head}; text-transform: uppercase; letter-spacing: ${lang === 'ar' ? '0' : '6px'}; font-size: 13pt; color: #e04a2a; margin-bottom: 4mm; }
.cover .tag { font-size: 12pt; max-width: 130mm; opacity: .9; }
.cover .info { position: absolute; bottom: 14mm; left: 0; right: 0; font-size: 10pt; line-height: 1.8; color: #d8c6a6; }
.cover .info b { color: #e9b949; }
.rule { width: 50mm; height: 1px; background: linear-gradient(90deg, transparent, #e9b949, transparent); margin: 6mm auto; }
.cat { margin-bottom: 6mm; }
.cat h2 { font-family: ${f.head}; font-size: 16pt; color: #b3261e; margin: 0 0 3.5mm; display: flex; align-items: center; gap: 4mm; break-after: avoid; }
.cat h2::after { content: ''; flex: 1; height: 1.5px; background: linear-gradient(${t.dir === 'rtl' ? '270deg' : '90deg'}, #d9a63a, transparent); }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.2mm; }
.dish { display: flex; gap: 3mm; background: #fff; border: 1px solid #ecdcc0; border-radius: 3mm; padding: 2.4mm; break-inside: avoid; }
.dish img { width: 24mm; height: 24mm; object-fit: cover; border-radius: 2mm; flex: none; }
.txt { flex: 1; min-width: 0; }
.top { display: flex; justify-content: space-between; gap: 2mm; align-items: baseline; }
h3 { font-family: ${f.head}; font-size: 10.5pt; margin: 0; color: #1d150f; line-height: 1.25; }
.price { white-space: nowrap; color: #b3261e; font-size: 10.5pt; }
.price small { font-size: 7pt; color: #8a6d48; }
.sig { display: inline-block; font-size: 6.8pt; color: #fff; background: #c8362a; border-radius: 6px; padding: .3mm 1.8mm; margin-top: .8mm; }
p { margin: 1mm 0 0; color: #5a4a3a; font-size: 7.8pt; }
p.al { color: #9a7b55; font-size: 7pt; font-style: ${lang === 'ar' ? 'normal' : 'italic'}; }
.links { display: flex; flex-wrap: wrap; justify-content: center; gap: 2.5mm; margin-top: 4mm; }
.chip .ic { width: 4.2mm; height: 4.2mm; vertical-align: -1mm; margin-inline-end: 1.6mm; }
.chip { display: inline-block; text-decoration: none; font-size: 9.5pt; font-weight: 600; padding: 1.8mm 4.5mm; border-radius: 20mm; border: 1px solid #e9b949; color: #f3e6cf; }
.chip.app { background: #f3e6cf; color: #1d150f; border-color: #f3e6cf; }
.chip.wa { background: #1faa55; border-color: #1faa55; color: #fff; }
.links.dark .chip { color: #2a2119; border-color: #d9a63a; }
.links.dark .chip.app { background: #2a2119; color: #f3e6cf; border-color: #2a2119; }
.links.dark .chip.wa { color: #fff; }
.cover .links { margin-top: 3mm; }
.cover .tag { margin-bottom: 4mm; }
.end { break-inside: avoid; text-align: center; margin-top: 8mm; }
.end h2 { font-family: ${f.head}; font-size: 16pt; color: #b3261e; margin: 0 0 2mm; }
.qrs { display: flex; justify-content: center; gap: 12mm; margin-top: 6mm; }
.qr { text-decoration: none; color: #2a2119; font-size: 8.5pt; font-weight: 600; display: flex; flex-direction: column; align-items: center; gap: 1.5mm; }
.qr img { width: 28mm; height: 28mm; }
.scan { text-align: center; color: #8a6d48; }
.note { margin-top: 6mm; padding: 4mm; border: 1px dashed #d9a63a; border-radius: 3mm; font-size: 8pt; color: #5a4a3a; text-align: center; break-inside: avoid; }
.foot { position: fixed; bottom: -10mm; left: 0; right: 0; text-align: center; font-size: 7.5pt; color: #8a6d48; }
</style></head><body>
<div class="cover">
  <img src="${logo}" alt="">
  <div class="name">Al Bait Al Soory</div>
  <div class="name-ar">مطعم البيت السوري</div>
  <div class="menu">${t.menu}</div>
  <div class="tag">${t.tagline}</div>
  <div class="links">${apps}</div><div class="links">${contact}</div>
  <div class="info"><div class="rule"></div>${t.hours}<br>${t.address}<br><b dir="ltr">☎ ${PHONE}</b> &nbsp; · &nbsp; <span dir="ltr">WhatsApp ${PHONE}</span></div>
</div>
${sections}
<section class="end"><h2><span>${t.find}</span></h2>
  <div class="links dark">${apps}</div><div class="links dark">${contact}</div>
  <div class="qrs">${qrs}</div><p class="scan">${t.scan}</p></section>
<div class="note">${t.order}.<br>${t.note}</div>
</body></html>`;
}


// Small order bar stamped at the bottom of every inner page (clickable).
function stripHtml(lang) {
  const t = T[lang], f = FONTS[lang], loc = lang === 'ar' ? 'ar' : 'en';
  const a = (href, cls, inner) => `<a class="b ${cls}" href="${href}">${inner}</a>`;
  return `<!doctype html><html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@600&family=Noto+Kufi+Arabic:wght@600&family=Noto+Sans+Devanagari:wght@600&display=block" rel="stylesheet">
<style>@page { size: 210mm 10mm; margin: 0; } * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; height: 10mm; display: flex; align-items: center; justify-content: center; gap: 1.6mm; font-family: ${f.body}; font-size: 7pt; border-top: .4pt solid #e6d3ad; background: #fff; }
.b { display: inline-flex; align-items: center; gap: 1.1mm; text-decoration: none; color: #2a2119; border: .5pt solid #d9a63a; border-radius: 8mm; padding: .9mm 2.6mm; font-weight: 600; white-space: nowrap; }
.b.wa { background: #1faa55; border-color: #1faa55; color: #fff; }
.ic { width: 3.4mm; height: 3.4mm; flex: none; }</style></head><body>
${a(links.careem[loc], '', ICON.careem + 'Careem')}${a(links.talabat[loc], '', ICON.talabat + 'Talabat')}${a(links.eateasy, '', ICON.eateasy + 'EatEasy')}${a(links.whatsapp, 'wa', ICON.wa + t.wa)}${a(links.phoneHref, '', ICON.phone + `<span dir="ltr">${PHONE}</span>`)}${a(links.directions, '', ICON.pin + t.map)}
</body></html>`;
}

for (const lang of Object.keys(T)) {
  const h = path.join(BUILD, `menu-${lang}.html`);
  fs.writeFileSync(h, html(lang), 'utf8');
  const pdf = path.join(OUT, `al-bait-al-soory-menu-${lang}.pdf`);
  execFileSync(BROWSER, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=15000', `--print-to-pdf=${pdf}`, pathToFileURL(h).href], { stdio: 'ignore' });
  const sh = path.join(BUILD, `strip-${lang}.html`), sp = path.join(BUILD, `strip-${lang}.pdf`);
  fs.writeFileSync(sh, stripHtml(lang), 'utf8');
  execFileSync(BROWSER, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=15000', `--print-to-pdf=${sp}`, pathToFileURL(sh).href], { stdio: 'ignore' });
  execFileSync('python', ['-c', `
import sys, pymupdf
doc, strip = pymupdf.open(sys.argv[1]), pymupdf.open(sys.argv[2])
sp = strip[0]; h = sp.rect.height
for page in list(doc)[1:]:
    W, H = page.rect.width, page.rect.height
    r = pymupdf.Rect(0, H - h - 4, W, H - 4)
    page.show_pdf_page(r, strip, 0)
    for l in sp.get_links():
        lr = l['from']
        page.insert_link({'kind': pymupdf.LINK_URI, 'uri': l['uri'], 'from': pymupdf.Rect(lr.x0, lr.y0 + r.y0, lr.x1, lr.y1 + r.y0)})
doc.save(sys.argv[1] + '.tmp', garbage=3, deflate=True); doc.close()
import os; os.replace(sys.argv[1] + '.tmp', sys.argv[1])
`, pdf, sp]);
  console.log(lang, (fs.statSync(pdf).size / 1024 / 1024).toFixed(1) + ' MB');
}
