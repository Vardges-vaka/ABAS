// Builds the whole brand folder. Run from the project root:  node brand/src/build.mjs
// Needs: Node 22+, Python with Pillow and PyMuPDF, Microsoft Edge, internet (Google Fonts).
// Reads public/images only; writes only inside brand/.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn, execFileSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';
import { logoSvg, symbolSvg } from './logo.mjs';
import { templates, social, FONT_LINK } from './art.mjs';
import { book } from './book.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BRAND = path.join(ROOT, 'brand');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'abas-brand-'));
const dir = (...p) => { const d = path.join(BRAND, ...p); fs.mkdirSync(d, { recursive: true }); return d; };
const LOGO = dir('kit', 'logo'), COL = dir('kit', 'colors'), SOC = dir('kit', 'social'), HIGH = dir('kit', 'social', 'highlights');
const THTML = dir('kit', 'templates', 'html'), TPNG = dir('kit', 'templates', 'png'), PHOTOS = dir('assets', 'photos'), PAGES = path.join(TMP, 'pages');
const url = (p) => pathToFileURL(p).href;
const py = (code, ...args) => execFileSync('python', ['-c', code, ...args], { stdio: ['ignore', 'inherit', 'inherit'] });

// ---------- photos: real dish photos, resized copies ----------
export const PHOTO = {
  family4: 'family-grills__combo-grills-for-4-persons', family6: 'family-grills__combo-grills-for-6-persons',
  combo13: 'combos__combo-13-people', five: 'savings-meals__meals-for-5-persons', three: 'savings-meals__value-meals-for-3-persons',
  mixed: 'value-meals-mixed-grills__mixed-grills-value-meal', khash: 'grills-by-kg__khashkhash-kebab',
  chops: 'grills-by-kg__lamb-chops', grill: 'grills-by-kg__al-bait-syria-grill', kebab: 'grills-by-kg__meat-kebab',
  tawook: 'grills-by-kg__shish-tawok', kunafa: 'sweets__nabulsi-kunafa-with-cheese', hummus: 'cold-appetizers__hummus-beiruti',
  rice: 'rice-savings-meals__value-rice-meals-for-3-persons', one: 'savings-meals__meal-for-one-person', fattoush: 'salads__fattoush',
};
py(`
import sys, json
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
for k, v in json.loads(sys.argv[3]).items():
    im = Image.open(f'{src}/{v}.webp').convert('RGB'); im.thumbnail((1200, 1200))
    im.save(f'{dst}/{k}.jpg', quality=84, optimize=True, progressive=True)
`, path.join(ROOT, 'public/images/menu'), PHOTOS, JSON.stringify(PHOTO));

// ---------- browser (Edge over the DevTools protocol) ----------
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile = path.join(TMP, 'profile');
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=2600,2100', '--force-device-scale-factor=1', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let port;
for (let i = 0; i < 100 && !port; i++) { await sleep(150); try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(), events = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); }
  else if (events.has(m.method)) { events.get(m.method)(); events.delete(m.method); }
});
const cdp = (method, params = {}) => new Promise((res, rej) => { pending.set(++id, [res, rej]); ws.send(JSON.stringify({ id, method, params })); });
await cdp('Page.enable');

async function open(file, w, h) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  const loaded = new Promise((r) => events.set('Page.loadEventFired', r));
  await cdp('Page.navigate', { url: url(file) });
  await loaded;
  const r = await cdp('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));await new Promise(r=>setTimeout(r,250));return [...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)})()` });
  if (r.result.value?.length) throw new Error('Missing images in ' + file + ': ' + r.result.value.join(', '));
}
async function shot(file, w, h, out, transparent = false) {
  if (w > 2000) {
    // DevTools screenshots stall on very large pages here, so use Edge's one-shot mode.
    execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--user-data-dir=${path.join(TMP, 'one')}`, `--window-size=${w},${h}`, '--virtual-time-budget=10000', `--screenshot=${out}`, url(file)], { stdio: 'ignore', timeout: 90000 });
    return;
  }
  await open(file, w, h);
  await cdp('Emulation.setDefaultBackgroundColorOverride', transparent ? { color: { r: 0, g: 0, b: 0, a: 0 } } : {});
  const { data } = await cdp('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
}
async function pdf(file, out, opts = {}) {
  await open(file, 1123, 794);
  const { data } = await cdp('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, ...opts });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
}
const page = (name, body) => { fs.mkdirSync(PAGES, { recursive: true }); const f = path.join(PAGES, name + '.html'); fs.writeFileSync(f, body); return f; };

// ---------- text turned into vector paths (so lockup SVGs need no fonts) ----------
async function textPaths(name, text, css, rtl) {
  const f = page('t-' + name, `<!doctype html><meta charset="utf-8"><link href="${FONT_LINK}" rel="stylesheet"><style>@page{size:2400px 300px;margin:0}body{margin:0}div{position:absolute;left:100px;top:40px;white-space:nowrap;font-size:150px;line-height:1.4;${css}}</style><div dir="${rtl ? 'rtl' : 'ltr'}">${text}</div>`);
  const p = path.join(TMP, name + '.pdf'), s = path.join(TMP, name + '.json');
  await pdf(f, p);
  py(`
import sys, json, pymupdf
pg = pymupdf.open(sys.argv[1])[0]
svg = pg.get_svg_image(text_as_path=True)
import xml.etree.ElementTree as ET
X = '{http://www.w3.org/2000/svg}'
root = ET.fromstring(svg)
defs = {e.get('id'): e for e in root.iter() if e.get('id') and e.get('id').startswith('font_')}
body = ''
for u in root.iter(X + 'use'):
    g = defs.get(u.get('{http://www.w3.org/1999/xlink}href', '#')[1:])
    if g is None: continue
    inner = ''.join(f'<path transform="{c.get("transform", "")}" d="{c.get("d")}"/>' for c in g.iter(X + 'path') if c.get('d'))
    if inner: body += f'<g transform="{u.get("transform", "")}">{inner}</g>'
# tight ink box from a render
pix = pg.get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=True)
from PIL import Image
im = Image.frombytes('RGBA', (pix.width, pix.height), pix.samples)
k = pg.rect.width / pix.width
box = [v * k for v in im.getchannel('A').getbbox()]
json.dump({'body': body, 'box': box}, open(sys.argv[2], 'w'))
`, p, s);
  const j = JSON.parse(fs.readFileSync(s, 'utf8'));
  if (!j.body) throw new Error('no glyph paths for ' + name);
  return j;
}
const placeText = (t, x, y, h, fill, anchor = 'start') => {
  const [x0, y0, x1, y1] = t.box, k = h / (y1 - y0), w = (x1 - x0) * k;
  const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  return { w, svg: `<g fill="${fill}" transform="translate(${left} ${y}) scale(${k}) translate(${-x0} ${-y0})">${t.body}</g>` };
};

// ---------- 1. logo variants ----------
const IVORY = '#f5ecdc', CHARCOAL = '#12100d', GOLD = '#d9ab4e';
const en = await textPaths('en', 'Al Bait Al Soory', "font-family:Fraunces;font-weight:700", false);
const ar = await textPaths('ar', 'مطعم البيت السوري', "font-family:'Noto Kufi Arabic';font-weight:700", true);

const variants = {
  'logo-primary-black-circle': [logoSvg({ bg: true }), 1200, 1200],
  'logo-full-colour-transparent': [logoSvg({ bg: false }), 1200, 1200],
  'logo-mono-light': [logoSvg({ bg: false, mono: IVORY }), 1200, 1200],
  'logo-mono-dark': [logoSvg({ bg: false, mono: CHARCOAL }), 1200, 1200],
  'icon-full-colour': [symbolSvg({}), 1200, 1200],
  'icon-mono-light': [symbolSvg({ mono: IVORY }), 1200, 1200],
  'icon-mono-dark': [symbolSvg({ mono: CHARCOAL }), 1200, 1200],
};
function lockup(textFill, arFill, mark, bg) {
  const e = placeText(en, 470, 100, 118, textFill), a = placeText(ar, 470, 266, 104, arFill);
  const W = Math.ceil(470 + Math.max(e.w, a.w) + 60), H = 440;
  return [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Al Bait Al Soory"><title>Al Bait Al Soory - مطعم البيت السوري</title>${bg ? `<rect width="${W}" height="${H}" rx="40" fill="${bg}"/>` : ''}${mark.replace('<svg ', '<svg x="40" y="30" width="380" height="380" ')}${e.svg}${a.svg}</svg>`, W, H];
}
variants['lockup-horizontal-on-dark'] = lockup(GOLD, IVORY, logoSvg({ bg: true }), CHARCOAL);
variants['lockup-horizontal-transparent-for-dark'] = lockup(GOLD, IVORY, logoSvg({ bg: false }), null);
variants['lockup-horizontal-mono-light'] = lockup(IVORY, IVORY, logoSvg({ bg: false, mono: IVORY }), null);
variants['lockup-horizontal-mono-dark'] = lockup(CHARCOAL, CHARCOAL, logoSvg({ bg: false, mono: CHARCOAL }), null);

for (const [name, [svg, w, h]] of Object.entries(variants)) {
  fs.writeFileSync(path.join(LOGO, name + '.svg'), svg);
  const W = w === h ? 1200 : 1800, H = Math.round(W * h / w);
  await shot(page(name, `<!doctype html><style>html,body{margin:0;background:transparent}img{display:block;width:${W}px;height:${H}px}</style><img src="${url(path.join(LOGO, name + '.svg'))}">`), W, H, path.join(LOGO, name + '.png'), true);
}

// ---------- 2. colours ----------
const COLORS = [
  ['Charcoal', '#12100d', 'Main background'], ['Smoke', '#1e1a15', 'Cards and panels'],
  ['Ivory', '#f5ecdc', 'Text on dark'], ['Gold', '#d9ab4e', 'Headings, lines, name'],
  ['Light gold', '#e8c476', 'Highlights'], ['Ember red', '#c93b2a', 'Buttons and labels'],
  ['Ember bright', '#e0523d', 'Small accents on dark'], ['Logo red', '#e8231a', 'Logo only'],
  ['Logo orange', '#f26a12', 'Logo only'], ['Logo yellow', '#f5d417', 'Logo only'],
];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cmyk = (h) => { const [r, g, b] = rgb(h).map((v) => v / 255), k = 1 - Math.max(r, g, b); return [...[r, g, b].map((v) => (k === 1 ? 0 : (1 - v - k) / (1 - k))), k].map((v) => Math.round(v * 100)); };
const colors = COLORS.map(([name, hex, use]) => ({ name, use, hex: hex.toUpperCase(), rgb: rgb(hex), cmykApprox: cmyk(hex) }));
fs.writeFileSync(path.join(COL, 'colors.json'), JSON.stringify({ note: 'CMYK values are a mathematical approximation. Ask the printer for a proof before a large print run.', colors }, null, 2));
await shot(page('swatches', `<!doctype html><meta charset="utf-8"><link href="${FONT_LINK}" rel="stylesheet"><style>body{margin:0;background:#fff;font-family:Inter;display:grid;grid-template-columns:repeat(5,1fr);gap:20px;padding:30px;box-sizing:border-box;width:1600px;height:900px}div{border-radius:18px;border:1px solid #ddd;display:flex;flex-direction:column;overflow:hidden}i{flex:1}p{margin:0;padding:16px;font-size:17px;line-height:1.55;color:#222}b{font-family:Fraunces;font-size:24px}</style>${colors.map((c) => `<div><i style="background:${c.hex}"></i><p><b>${c.name}</b><br>${c.use}<br>HEX ${c.hex}<br>RGB ${c.rgb.join(', ')}<br>CMYK ${c.cmykApprox.join(', ')}</p></div>`).join('')}`), 1600, 900, path.join(COL, 'swatches.png'));

// ---------- 3. social profile, covers, highlights ----------
for (const s of social) {
  const f = page(s.name, s.html(url(BRAND) + '/'));
  await shot(f, s.w, s.h, path.join(s.highlight ? HIGH : SOC, s.name + '.png'));
}

// ---------- 4. post templates (editable HTML, one file per design, two sizes) ----------
for (const t of templates) {
  const f = path.join(THTML, t.name + '.html');
  fs.writeFileSync(f, t.html('../../../'));
  await shot(f, 1080, 1350, path.join(TPNG, t.name + '-1080x1350.png'));
  await shot(f, 1080, 1920, path.join(TPNG, t.name + '-1080x1920.png'));
}

// ---------- keep PNGs light (256 colours, only for photo designs) ----------
py(`
import sys, pathlib
from PIL import Image
for root in sys.argv[1:]:
    for f in pathlib.Path(root).rglob('*.png'):
        if f.stat().st_size < 350_000: continue
        im = Image.open(f)
        if im.mode == 'RGBA' and im.getextrema()[3][0] < 255: continue
        im.convert('RGB').quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(f, optimize=True)
`, SOC, TPNG);

// ---------- 5. brand book ----------
py(`
import sys, pathlib
from PIL import Image
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
for root in sys.argv[2:]:
    for f in pathlib.Path(root).rglob('*.png'):
        im = Image.open(f).convert('RGB'); im.thumbnail((900, 900)); im.save(out / (f.stem + '.jpg'), quality=80, optimize=True)
`, path.join(BRAND, 'assets', 'preview'), SOC, TPNG);
const bookFile = path.join(BRAND, 'brand-book.html');
fs.writeFileSync(bookFile, book(colors));
execFileSync(EDGE, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${path.join(TMP, 'book')}`, '--virtual-time-budget=20000', `--print-to-pdf=${path.join(BRAND, 'brand-book.pdf')}`, url(bookFile)], { stdio: 'ignore', timeout: 180000 });

ws.close(); edge.kill();
console.log('done', TMP);
