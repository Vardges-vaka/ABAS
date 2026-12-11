import { ClockIcon, FlameIcon, StarIcon } from './icons.jsx';

export default function Hero({ t, isOpen }) {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-embers" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`ember ember-${i + 1}`} />
        ))}
      </div>

      <div className="hero-inner reveal">
        <p className="eyebrow">
          <FlameIcon size={16} /> {t.hero.eyebrow}
        </p>
        <h1 className="hero-title">
          {t.hero.titleA}
          <br />
          <span className="hero-title-accent">{t.hero.titleB}</span>
        </h1>
        <p className="hero-sub">{t.hero.sub}</p>

        <div className="hero-ctas">
          <a className="btn btn-primary" href="#menu">
            {t.hero.orderCta}
          </a>
          <a className="btn btn-ghost" href="#story">
            {t.hero.menuCta}
          </a>
        </div>

        <ul className="hero-meta">
          <li>
            <span className="stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} size={15} />
              ))}
            </span>
            {t.hero.rating}
          </li>
          <li>
            <ClockIcon /> {t.hero.hours}
          </li>
          <li>
            <span className={`status-dot ${isOpen ? 'is-open' : 'is-closed'}`} aria-hidden="true" />
            {isOpen ? t.hero.openNow : t.hero.closedNow}
          </li>
        </ul>
      </div>

      <a className="hero-scroll" href="#story" aria-label={t.hero.scroll}>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
