// Logo variants, derived from public/images/logo.svg (the redrawn logo).
import fs from 'fs';
const src = fs.readFileSync(new URL('../../public/images/logo.svg', import.meta.url), 'utf8');
const part = (re) => { const m = src.match(re); if (!m) throw new Error('logo part not found ' + re); return m[0]; };
const defs = part(/<defs>[\s\S]*?<\/defs>/);
const rings = part(/<circle class="ring"[\s\S]*?<circle class="ring r2"[^>]*\/>/);
const house = part(/<path class="house"[^>]*\/>/);
const swoosh = part(/<g class="swoosh">[\s\S]*?<\/g>/);
const cup = part(/<g class="cup">[\s\S]*?<\/g>/);
const letter = part(/<g class="s">[\s\S]*?<\/g>/);
const dots = src.match(/<circle class="dot[^>]*\/>/g).join('');
const hearts = src.match(/<path class="heart[^>]*\/>/g).join('');

// One colour: every shape gets the same fill, and a thin gap keeps the cup apart from the letter.
const flat = (s, c) => s.replace(/(fill|stroke)="(?!none)[^"]*"/g, `$1="${c}"`);
function body({ mono, withRings }) {
  const f = (s) => (mono ? flat(s, mono) : s);
  const cupShape = cup.match(/<path d="([^"]+)"/)[1];
  const mask = mono ? `<mask id="gap" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="1200"><rect width="1200" height="1200" fill="#fff"/><path d="${cupShape}" fill="#000" stroke="#000" stroke-width="30"/></mask>` : '';
  const mCup = mono ? `<path d="${cupShape}" fill="${mono}"/>` : cup;
  const mLetter = f(letter).replace(/ stroke="[^"]*" stroke-width="6"/, mono ? '' : '$&');
  return mask + (withRings ? f(rings) : '') + f(house) + f(swoosh) + mCup + (mono ? `<g mask="url(#gap)">${mLetter}</g>` : mLetter) + f(dots) + (withRings ? f(hearts) : '');
}
const wrap = (viewBox, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Al Bait Al Soory logo"><title>Al Bait Al Soory</title>${defs}${inner}</svg>`;
export const logoSvg = ({ bg, mono }) => wrap('0 0 1200 1200', (bg ? '<circle cx="600" cy="600" r="600" fill="#000"/>' : '') + body({ mono, withRings: true }));
export const symbolSvg = ({ mono }) => wrap('82 28 972 972', body({ mono, withRings: false }));
