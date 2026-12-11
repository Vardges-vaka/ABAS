import { links } from '../i18n.js';
import { LogoMark } from './icons.jsx';

export default function Footer({ t, lang }) {
  return (
    <footer className="site-footer">
      <div className="section-inner footer-inner">
        <div className="footer-brand">
          <LogoMark size={48} />
          <div>
            <p className="footer-name">{t.brand}</p>
            <p className="footer-blurb">{t.footer.blurb}</p>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <a href="#story">{t.nav.story}</a>
          <a href="#menu">{t.nav.menu}</a>
          <a href="#order">{t.nav.order}</a>
          <a href="#visit">{t.nav.visit}</a>
        </nav>

        <div className="footer-links">
          <a href={links.phoneHref} dir="ltr">
            {links.phoneDisplay}
          </a>
          <a href={links.careem[lang]} target="_blank" rel="noreferrer">
            Careem
          </a>
          <a href={links.talabat[lang]} target="_blank" rel="noreferrer">
            Talabat
          </a>
          <a href={links.eateasy} target="_blank" rel="noreferrer">
            EatEasy
          </a>
          <a href={links.directions} target="_blank" rel="noreferrer">
            Google Maps
          </a>
        </div>
      </div>
      <div className="section-inner footer-legal">
        <p>{t.footer.demo}</p>
        <p>© {new Date().getFullYear()} {t.footer.rights}</p>
      </div>
    </footer>
  );
}
