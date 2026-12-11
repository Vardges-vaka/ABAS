import PageHero from '../components/PageHero.jsx';
import { usePageMeta } from '../seo.js';
import { OrderOptions } from '../components/AggregatorLogo.jsx';
import { PinIcon, ClockIcon, PhoneIcon, CheckIcon, ExternalIcon } from '../components/icons.jsx';
import { links } from '../i18n.js';

export default function Visit({ t, lang, isOpen }) {
  usePageMeta(t.titles.visit, `${t.visitPage.address}. ${t.visitPage.hours}.`);
  return (
    <>
      <PageHero eyebrow={t.visitPage.eyebrow} title={t.visitPage.title} />
      <section className="section section-tight">
        <div className="container visit-grid">
          <div className="visit-info reveal">
            <span className={`status-pill ${isOpen ? 'is-open' : 'is-closed'}`}>
              <span className="status-dot" aria-hidden="true" />
              {isOpen ? t.common.openNow : t.common.closedNow}
            </span>

            <div className="info-row">
              <PinIcon />
              <div>
                <h3>{t.visitPage.addressLabel}</h3>
                <p>{t.visitPage.address}</p>
                <p className="info-dim">{t.visitPage.plusCode}</p>
              </div>
            </div>

            <div className="info-row">
              <ClockIcon size={18} />
              <div>
                <h3>{t.visitPage.hoursLabel}</h3>
                <p>{t.visitPage.hours}</p>
              </div>
            </div>

            <div className="info-row">
              <PhoneIcon />
              <div>
                <h3>{t.visitPage.phoneLabel}</h3>
                <p>
                  <a href={links.phoneHref} dir="ltr">
                    {links.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <p className="access-line">
              <CheckIcon /> {t.visitPage.access}
            </p>

            <div className="visit-ctas">
              <a className="btn btn-primary" href={links.directions} target="_blank" rel="noreferrer">
                {t.common.directions} <ExternalIcon />
              </a>
              <a className="btn btn-secondary" href={links.phoneHref}>
                <PhoneIcon size={16} /> {t.common.callUs}
              </a>
            </div>
          </div>

          <div className="map-card reveal">
            <iframe
              title={t.visitPage.mapTitle}
              src={links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p>
              <a href={links.directions} target="_blank" rel="noreferrer">
                {t.visitPage.mapFallback}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="order-strip reveal">
            <p className="eyebrow">{t.visitPage.orderEyebrow}</p>
            <h2>{t.visitPage.orderTitle}</h2>
            <p className="section-sub">{t.visitPage.orderBody}</p>
            <OrderOptions t={t} lang={lang} />
          </div>
        </div>
      </section>
    </>
  );
}
