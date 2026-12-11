import { useEffect, useState } from 'react';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon } from './icons.jsx';
import BrandLogo from './BrandLogo.jsx';
import LanguageDropdown from './LanguageDropdown.jsx';

export const routes = [
  { id: 'home', hash: '#/' },
  { id: 'menu', hash: '#/menu' },
  { id: 'about', hash: '#/about' },
  { id: 'order', hash: '#/order' },
  { id: 'visit', hash: '#/visit' },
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
        <a className="brand" href="#/" aria-label={t.brand}>
          <BrandLogo size={46} />
          <span className="brand-text">
            <span className="brand-name">{t.brand}</span>
            <span className="brand-tag">{t.tagline}</span>
          </span>
        </a>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          {routes.map((r) => (
            <a
              key={r.id}
              href={r.hash}
              className={route === r.id ? 'is-active' : ''}
              aria-current={route === r.id ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {t.nav[r.id]}
            </a>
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
