import { Link } from 'react-router-dom';
import SafeImage from '../components/SafeImage.jsx';
import { pathFor } from '../routing.js';
import { usePageMeta } from '../seo.js';
import DishCard from '../components/DishCard.jsx';
import { OrderOptions } from '../components/AggregatorLogo.jsx';
import {
  StarIcon,
  ClockIcon,
  PinIcon,
  ArrowIcon,
  FlameIcon,
} from '../components/icons.jsx';
import { menuItems } from '../data/menu.js';
import { dishImages, siteImages } from '../data/images.js';
import { links } from '../i18n.js';

export default function Home({ t, lang, isOpen, onOrder }) {
  usePageMeta(t.titles.home, t.home.heroSub);
  const signature = menuItems.filter((i) => i.tag === 'signature');
  const extra = menuItems.find((i) => i.id === 'arayes-plate');
  const featured = [...signature, extra].filter((i, idx, arr) => i && arr.indexOf(i) === idx);

  return (
    <>
      <section className="hero">
        <SafeImage src={siteImages.hero.src} alt={t.home.heroAlt} className="hero-photo" eager />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-vignette" aria-hidden="true" />
        <div className="container hero-content">
          <p className="hero-badge">
            <StarIcon size={14} /> {t.home.heroBadge}
          </p>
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
            <Link className="btn btn-primary" to={pathFor(lang, 'order')}>
              {t.common.orderCta} <ArrowIcon />
            </Link>
            <Link className="btn btn-ghost-light" to={pathFor(lang, 'menu')}>
              {t.common.menuCta}
            </Link>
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

      <div className="container stats-wrap">
        <div className="stats-card reveal">
          {t.home.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="section section-after-stats">
        <div className="container">
          <p className="eyebrow">{t.home.signatureEyebrow}</p>
          <div className="section-head">
            <h2>{t.home.signatureTitle}</h2>
            <Link className="text-link" to={pathFor(lang, 'menu')}>
              {t.common.menuCta} <ArrowIcon />
            </Link>
          </div>
          <p className="section-sub">{t.home.signatureSub}</p>
          <div className="dish-grid">
            {featured.map((item) => (
              <DishCard key={item.id} item={item} lang={lang} t={t} onOrder={onOrder} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div className="collage reveal">
            <SafeImage
              src={siteImages.feast.src}
              alt={t.aboutPage.galleryAlts.feast}
              className="collage-main"
            />
            <SafeImage
              src={siteImages.grillSmoke.src}
              alt={t.aboutPage.galleryAlts.grill}
              className="collage-small collage-small-a"
            />
            <SafeImage
              src={dishImages['kunafa-cheese'].src}
              alt={t.aboutPage.galleryAlts.kunafa}
              className="collage-small collage-small-b"
            />
          </div>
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
            <Link className="btn btn-secondary" to={pathFor(lang, 'about')}>
              {t.common.aboutCta} <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reviews-card reveal">
            <p className="eyebrow reviews-eyebrow">{t.home.reviewsEyebrow}</p>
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
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="order-strip reveal">
            <p className="eyebrow">{t.home.orderEyebrow}</p>
            <h2>{t.home.orderTitle}</h2>
            <p className="section-sub">{t.home.orderBody}</p>
            <OrderOptions t={t} lang={lang} />
          </div>

          <div className="visit-teaser reveal">
            <SafeImage
              src={siteImages.interior.src}
              alt={t.aboutPage.galleryAlts.interior}
              className="visit-teaser-photo"
            />
            <div className="visit-teaser-body">
              <p className="eyebrow">{t.home.visitEyebrow}</p>
              <h2>{t.home.visitTitle}</h2>
              <p>{t.home.visitBody}</p>
              <div className="visit-teaser-ctas">
                <Link className="btn btn-primary" to={pathFor(lang, 'visit')}>
                  {t.common.visitCta} <ArrowIcon />
                </Link>
                <a
                  className="btn btn-secondary"
                  href={links.directions}
                  target="_blank"
                  rel="noreferrer"
                >
                  <PinIcon size={16} /> {t.common.directions}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
