import { LogoMark, PhoneIcon, PinIcon, ExternalIcon } from './icons.jsx';
import { routes } from './Header.jsx';
import { links } from '../i18n.js';

export default function Footer({ t, lang }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#/" aria-label={t.brand}>
            <LogoMark size={44} />
            <span className="brand-text">
              <span className="brand-name">{t.brand}</span>
              <span className="brand-tag">{t.brandAr}</span>
            </span>
          </a>
          <p>{t.footer.blurb}</p>
        </div>

        <nav className="footer-col" aria-label={t.footer.explore}>
          <h3>{t.footer.explore}</h3>
          {routes.map((r) => (
            <a key={r.id} href={r.hash}>
              {t.nav[r.id]}
            </a>
          ))}
        </nav>

        <div className="footer-col">
          <h3>{t.footer.contact}</h3>
          <a href={links.phoneHref}>
            <PhoneIcon size={15} /> <span dir="ltr">{links.phoneDisplay}</span>
          </a>
          <a href={links.directions} target="_blank" rel="noreferrer">
            <PinIcon size={15} /> {t.common.location}
          </a>
          <span className="footer-hours">{t.common.hoursShort}</span>
        </div>

        <div className="footer-col">
          <h3>{t.footer.orderTitle}</h3>
          <a href={links.careem[lang]} target="_blank" rel="noreferrer">
            Careem <ExternalIcon />
          </a>
          <a href={links.talabat[lang]} target="_blank" rel="noreferrer">
            Talabat <ExternalIcon />
          </a>
          <a href={links.eateasy} target="_blank" rel="noreferrer">
            EatEasy <ExternalIcon />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{t.footer.note}</p>
        <p>© {new Date().getFullYear()} {t.footer.rights}</p>
      </div>
    </footer>
  );
}
