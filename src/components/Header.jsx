import { BasketIcon, LogoMark } from './icons.jsx';

export default function Header({ t, lang, onToggleLang, cartCount, onOpenCart }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={t.brand}>
        <LogoMark size={42} />
        <span className="brand-text">
          <span className="brand-name">{t.brand}</span>
          <span className="brand-tag">{t.tagline}</span>
        </span>
      </a>

      <nav className="main-nav" aria-label="Primary">
        <a href="#story">{t.nav.story}</a>
        <a href="#menu">{t.nav.menu}</a>
        <a href="#order">{t.nav.order}</a>
        <a href="#visit">{t.nav.visit}</a>
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="lang-toggle"
          onClick={onToggleLang}
          aria-label={t.languageLabel}
          lang={lang === 'en' ? 'ar' : 'en'}
        >
          {t.languageName}
        </button>
        <button
          type="button"
          className="basket-button"
          onClick={onOpenCart}
          aria-label={`${t.basket}${cartCount ? ` (${cartCount})` : ''}`}
        >
          <BasketIcon />
          <span className="basket-label">{t.basket}</span>
          {cartCount > 0 && <span className="basket-count">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}
