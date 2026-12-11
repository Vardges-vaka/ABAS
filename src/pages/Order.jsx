import PageHero from '../components/PageHero.jsx';
import { usePageMeta } from '../seo.js';
import SafeImage from '../components/SafeImage.jsx';
import AggregatorLogo from '../components/AggregatorLogo.jsx';
import { PhoneIcon, ExternalIcon, ClockIcon, WhatsAppIcon } from '../components/icons.jsx';
import { aggregators, aggregatorHref, links } from '../i18n.js';
import { siteImages } from '../data/images.js';

export default function Order({ t, lang, isOpen }) {
  usePageMeta(t.titles.order, t.orderPage.sub);
  const bodies = {
    careem: t.orderPage.careemBody,
    talabat: t.orderPage.talabatBody,
    eateasy: t.orderPage.eateasyBody,
  };

  return (
    <>
      <PageHero eyebrow={t.orderPage.eyebrow} title={t.orderPage.title} sub={t.orderPage.sub} />
      <section className="section section-tight">
        <div className="container">
          <div className="order-top-grid">
            <article className="order-call-card reveal">
              <SafeImage
                src={siteImages.shawarma.src}
                alt={t.aboutPage.galleryAlts.shawarma}
                className="order-call-photo"
              />
              <div className="order-call-body">
                <span className={`status-pill ${isOpen ? 'is-open' : 'is-closed'}`}>
                  <span className="status-dot" aria-hidden="true" />
                  {isOpen ? t.common.openNow : t.common.closedNow}
                </span>
                <h2>{t.orderPage.callTitle}</h2>
                <p>{t.orderPage.callBody}</p>
                <a className="btn btn-primary btn-large" href={links.phoneHref}>
                  <PhoneIcon /> {t.orderPage.callNow} ·{' '}
                  <span dir="ltr">{links.phoneDisplay}</span>
                </a>
                <p className="hours-note">
                  <ClockIcon /> {t.orderPage.hoursNote}
                </p>
              </div>
            </article>

            <article className="order-whatsapp-card reveal">
              <span className="order-whatsapp-icon" aria-hidden="true">
                <WhatsAppIcon size={34} />
              </span>
              <h2>{t.orderPage.whatsappTitle}</h2>
              <p>{t.orderPage.whatsappBody}</p>
              <a
                className="btn btn-whatsapp btn-large"
                href={links.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={20} /> {t.orderPage.whatsappCta}
              </a>
              <p className="hours-note">
                <ClockIcon /> {t.orderPage.hoursNote}
              </p>
            </article>
          </div>

          <div className="order-grid">
            {aggregators.map((agg) => (
              <article className={`order-card accent-${agg.id} reveal`} key={agg.id}>
                <AggregatorLogo id={agg.id} size="lg" />
                <p>{bodies[agg.id]}</p>
                <a
                  className="btn btn-secondary order-card-btn"
                  href={aggregatorHref(agg.id, lang)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <AggregatorLogo id={agg.id} size="sm" plain />
                  <span>
                    {t.orderPage.orderOn} {agg.name}
                  </span>
                  <ExternalIcon />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
