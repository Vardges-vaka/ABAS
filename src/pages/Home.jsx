import SafeImage from '../components/SafeImage.jsx';
import DishCard from '../components/DishCard.jsx';
import { StarIcon, ClockIcon, PinIcon, ArrowIcon, FlameIcon } from '../components/icons.jsx';
import { menuItems } from '../data/menu.js';
import { siteImages } from '../data/images.js';

export default function Home({ t, lang, isOpen }) {
  const signature = menuItems.filter((i) => i.tag === 'signature');
  const extra = menuItems.find((i) => i.id === 'arayes-plate');
  const featured = [...signature, extra].filter(Boolean);

  return (
    <>
      <section className="hero">
        <SafeImage src={siteImages.hero.src} alt={t.home.heroAlt} className="hero-photo" eager />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container hero-content">
          <p className="eyebrow hero-eyebrow">
            <FlameIcon size={15} /> {t.home.heroEyebrow}
          </p>
          <h1>
            {t.home.heroTitleA}
            <br />
            <span className="hero-title-accent">{t.home.heroTitleB}</span>
          </h1>
          <p className="hero-sub">{t.home.heroSub}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#/order">
              {t.common.orderCta} <ArrowIcon />
            </a>
            <a className="btn btn-ghost-light" href="#/menu">
              {t.common.menuCta}
            </a>
          </div>
          <div className="hero-meta">
            <span className={`status-pill ${isOpen ? 'is-open' : 'is-closed'}`}>
              <span className="status-dot" aria-hidden="true" />
              {isOpen ? t.common.openNow : t.common.closedNow}
            </span>
            <span>
              <StarIcon /> {t.common.rating}
            </span>
            <span>
              <ClockIcon /> {t.common.hoursShort}
            </span>
            <span>
              <PinIcon /> {t.common.location}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">{t.home.signatureEyebrow}</p>
          <div className="section-head">
            <h2>{t.home.signatureTitle}</h2>
            <a className="text-link" href="#/menu">
              {t.common.menuCta} <ArrowIcon />
            </a>
          </div>
          <p className="section-sub">{t.home.signatureSub}</p>
          <div className="dish-grid">
            {featured.map((item) => (
              <DishCard key={item.id} item={item} lang={lang} t={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <SafeImage
            src={siteImages.grillSmoke.src}
            alt={t.aboutPage.galleryAlts.grill}
            className="split-photo reveal"
          />
          <div className="reveal">
            <p className="eyebrow">{t.home.aboutEyebrow}</p>
            <h2>{t.home.aboutTitle}</h2>
            <p>{t.home.aboutBody}</p>
            <div className="points">
              {t.points.map((p) => (
                <div className="point" key={p.title}>
                  <h3>
                    <FlameIcon size={15} /> {p.title}
                  </h3>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
            <a className="btn btn-secondary" href="#/about">
              {t.common.aboutCta} <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reviews-card reveal">
            <div className="reviews-stars" aria-label={t.common.rating}>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} size={22} />
              ))}
            </div>
            <h2>{t.home.reviewsTitle}</h2>
            <p>{t.home.reviewsBody}</p>
            <div className="chips">
              {t.home.reviewsThemes.map((theme) => (
                <span className="chip" key={theme}>
                  {theme}
                </span>
              ))}
            </div>
          </div>

          <div className="teaser-grid">
            <div className="teaser-card reveal">
              <h3>{t.home.orderTitle}</h3>
              <p>{t.home.orderBody}</p>
              <a className="btn btn-primary" href="#/order">
                {t.common.orderCta} <ArrowIcon />
              </a>
            </div>
            <div className="teaser-card reveal">
              <h3>{t.home.visitTitle}</h3>
              <p>{t.home.visitBody}</p>
              <a className="btn btn-secondary" href="#/visit">
                {t.common.visitCta} <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
