import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { pathFor } from '../routing.js';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from './icons.jsx';
import BrandLogo from './BrandLogo.jsx';
import LanguageDropdown from './LanguageDropdown.jsx';

// Nav pages. The path is the part after the language prefix, so the
// menu link is /en/menu in English and /ar/menu in Arabic.
export const routes = [
  { id: 'home', path: '' },
  { id: 'menu', path: 'menu' },
  { id: 'about', path: 'about' },
  { id: 'order', path: 'order' },
  { id: 'visit', path: 'visit' },
];

export default function Header({ t, lang, route, theme, onToggleTheme, onLangChange }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    return () => document.body.classList.remove('no-scroll');
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to={pathFor(lang)} aria-label={t.brand}>
          <BrandLogo size={46} />
          <span className="brand-text">
            <span className="brand-name">{t.brand}</span>
            <span className="brand-tag">{t.tagline}</span>
          </span>
        </Link>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          {routes.map((r) => (
            <Link
              key={r.id}
              to={pathFor(lang, r.path)}
              className={route === r.id ? 'is-active' : ''}
              aria-current={route === r.id ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {t.nav[r.id]}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
            title={theme === 'dark' ? t.themeToLight : t.themeToDark}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <LanguageDropdown t={t} lang={lang} onLangChange={onLangChange} />
          <button
            type="button"
            className="icon-btn nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
