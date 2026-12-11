import { links } from '../i18n.js';
import { ClockIcon, ExternalIcon, FlameIcon, PhoneIcon, PinIcon } from './icons.jsx';

export default function VisitSection({ t, isOpen }) {
  return (
    <section className="section visit" id="visit">
      <div className="section-inner reveal">
        <p className="eyebrow">
          <FlameIcon size={16} /> {t.visit.eyebrow}
        </p>
        <h2>{t.visit.title}</h2>

        <div className="visit-grid">
          <div className="visit-info">
            <dl>
              <div>
                <dt>
                  <PinIcon size={16} /> {t.visit.addressLabel}
                </dt>
                <dd>
                  {t.visit.address}
                  <br />
                  <span dir="ltr">{t.visit.plusCode}</span>
                </dd>
              </div>
              <div>
                <dt>
                  <ClockIcon size={16} /> {t.visit.hoursLabel}
                </dt>
                <dd>
                  {t.visit.hours}
                  <br />
                  <span className={`status-line ${isOpen ? 'is-open' : 'is-closed'}`}>
                    <span className="status-dot" aria-hidden="true" />
                    {isOpen ? t.hero.openNow : t.hero.closedNow}
                  </span>
                </dd>
              </div>
              <div>
                <dt>
                  <PhoneIcon size={16} /> {t.visit.phoneLabel}
                </dt>
                <dd>
                  <a href={links.phoneHref} dir="ltr">
                    {links.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="access-note">♿ {t.visit.access}</p>
            <a
              className="btn btn-primary"
              href={links.directions}
              target="_blank"
              rel="noreferrer"
            >
              <PinIcon /> {t.visit.directions} <ExternalIcon />
            </a>
          </div>

          <div className="map-frame">
            <iframe
              title={t.visit.mapTitle}
              src={links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="map-fallback"
              href={links.directions}
              target="_blank"
              rel="noreferrer"
            >
              {t.visit.mapFallback} <ExternalIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
