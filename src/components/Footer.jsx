import {
  PhoneIcon,
  PinIcon,
  InstagramIcon,
  FacebookIcon,
  TikTokIcon,
  LinkedInIcon,
  YouTubeIcon,
  WhatsAppIcon,
  DownloadIcon,
} from './icons.jsx';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo.jsx';
import { pathFor } from '../routing.js';
import AggregatorLogo from './AggregatorLogo.jsx';
import { routes } from './Header.jsx';
import { aggregators, aggregatorHref, links } from '../i18n.js';

export default function Footer({ t, lang }) {
  const socials = [
    { id: 'instagram', label: 'Instagram', href: links.instagram, Icon: InstagramIcon },
    { id: 'facebook', label: 'Facebook', href: links.facebook, Icon: FacebookIcon },
    { id: 'tiktok', label: 'TikTok', href: links.tiktok, Icon: TikTokIcon },
    { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, Icon: LinkedInIcon },
    { id: 'youtube', label: 'YouTube', href: links.youtube, Icon: YouTubeIcon },
    { id: 'whatsapp', label: 'WhatsApp', href: links.whatsapp, Icon: WhatsAppIcon },
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand" to={pathFor(lang)} aria-label={t.brand}>
            <BrandLogo size={48} />
            <span className="brand-text">
              <span className="brand-name">{t.brand}</span>
              <span className="brand-tag">{t.brandAr}</span>
            </span>
          </Link>
          <p>{t.footer.blurb}</p>
          <h3 className="footer-follow">{t.common.followUs}</h3>
          <div className="footer-socials">
            {socials.map(({ id, label, href, Icon }) => (
              <a
                key={id}
                className="social-btn"
                href={href}
                aria-label={label}
                {...(href.startsWith('http')
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {})}
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-col" aria-label={t.footer.explore}>
          <h3>{t.footer.explore}</h3>
          {routes.map((r) => (
            <Link key={r.id} to={pathFor(lang, r.path)}>
              {t.nav[r.id]}
            </Link>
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

        <div className="footer-col footer-order-col">
          <h3>{t.footer.orderTitle}</h3>
          {aggregators.map((agg) => (
            <a
              key={agg.id}
              className="footer-agg-link"
              href={aggregatorHref(agg.id, lang)}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.common.order}: ${agg.name}`}
            >
              <AggregatorLogo id={agg.id} size="sm" />
            </a>
          ))}
        </div>

        <nav className="footer-col" aria-label={t.footer.legalTitle}>
          <h3>{t.footer.legalTitle}</h3>
          <Link to={pathFor(lang, 'privacy')}>{t.nav.privacy}</Link>
          <Link to={pathFor(lang, 'faq')}>{t.nav.faq}</Link>
          {/* TODO: point to the real PDF menu file when provided. */}
          <a href={links.pdfMenu}>
            <DownloadIcon size={15} /> {t.detail.downloadPdf}
          </a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>{t.footer.note}</p>
        <p>
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
