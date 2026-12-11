import PageHero from '../components/PageHero.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { PhoneIcon, ExternalIcon, ClockIcon } from '../components/icons.jsx';
import { links } from '../i18n.js';
import { siteImages } from '../data/images.js';

export default function Order({ t, lang, isOpen }) {
  const apps = [
    { name: 'Careem', body: t.orderPage.careemBody, href: links.careem[lang], accent: 'careem' },
    { name: 'Talabat', body: t.orderPage.talabatBody, href: links.talabat[lang], accent: 'talabat' },
    { name: 'EatEasy', body: t.orderPage.eateasyBody, href: links.eateasy, accent: 'eateasy' },
  ];

  return (
    <>
      <PageHero eyebrow={t.orderPage.eyebrow} title={t.orderPage.title} sub={t.orderPage.sub} />
      <section className="section section-tight">
        <div className="container">
          <div className="order-hero reveal">
            <SafeImage
              src={siteImages.shawarma.src}
              alt={t.aboutPage.galleryAlts.shawarma}
              className="order-photo"
            />
            <div className="order-hero-body">
              <span className={`status-pill ${isOpen ? 'is-open' : 'is-closed'}`}>
                <span className="status-dot" aria-hidden="true" />
                {isOpen ? t.common.openNow : t.common.closedNow}
              </span>
              <h2>{t.orderPage.callTitle}</h2>
              <p>{t.orderPage.callBody}</p>
              <a className="btn btn-primary btn-large" href={links.phoneHref}>
                <PhoneIcon /> {t.orderPage.callNow} · <span dir="ltr">{links.phoneDisplay}</span>
              </a>
              <p className="hours-note">
                <ClockIcon /> {t.orderPage.hoursNote}
              </p>
            </div>
          </div>

          <div className="order-grid">
            {apps.map((app) => (
              <article className={`order-card accent-${app.accent} reveal`} key={app.name}>
                <h3>{app.name}</h3>
                <p>{app.body}</p>
                <a className="btn btn-secondary" href={app.href} target="_blank" rel="noreferrer">
                  {t.orderPage.orderOn} {app.name} <ExternalIcon />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
