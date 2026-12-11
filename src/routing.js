// Language-prefixed routing helpers. Every URL starts with the language:
// /en, /ar/menu, /ru/order, /hi/menu/<dish-id> and so on.

export const LANGS = ['en', 'ar', 'ru', 'hi'];

export function isLang(value) {
  return LANGS.includes(value);
}

// The language saved by the site (same storage key as before), else English.
export function savedLang() {
  try {
    const saved = window.localStorage.getItem('abas-lang');
    if (isLang(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

// Build a path in a language. rest is '' for home or 'menu', 'menu/<id>'...
export function pathFor(lang, rest = '') {
  return rest ? `/${lang}/${rest}` : `/${lang}`;
}

// The same page in another language, preserving the rest of the path
// (including dish ids). Paths without a valid language prefix, such as a
// 404 URL, go to the home page of the new language.
export function switchLangPath(pathname, newLang) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isLang(segments[0])) {
    return pathFor(newLang, segments.slice(1).join('/'));
  }
  return pathFor(newLang);
}

// Language implied by a URL: its first segment when valid, otherwise the
// saved language. Used for the 404 page and the site shell.
export function langFromPath(pathname) {
  const first = pathname.split('/').filter(Boolean)[0];
  return isLang(first) ? first : savedLang();
}
