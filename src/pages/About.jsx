import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { pathFor } from '../routing.js';
import { usePageMeta } from '../seo.js';
import SafeImage from '../components/SafeImage.jsx';
import { OrderOptions } from '../components/AggregatorLogo.jsx';
import { FlameIcon, StarIcon, ArrowIcon } from '../components/icons.jsx';
import { siteImages, dishImages } from '../data/images.js';

export default function About({ t, lang }) {
  usePageMeta(t.titles.about, t.aboutPage.intro);
  const gallery = [
    { image: siteImages.grillSmoke, alt: t.aboutPage.galleryAlts.grill },
    { image: siteImages.shawarma, alt: t.aboutPage.galleryAlts.shawarma },
    { image: siteImages.interior, alt: t.aboutPage.galleryAlts.interior },
    { image: dishImages['kunafa-cheese'], alt: t.aboutPage.galleryAlts.kunafa },
    { image: siteImages.feast, alt: t.aboutPage.galleryAlts.feast },
  ];

  return (
    <>
      <PageHero eyebrow={t.aboutPage.eyebrow} title={t.aboutPage.title} />
      <section className="section section-tight">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{t.aboutPage.storyEyebrow}</p>
            <p className="lead">{t.aboutPage.intro}</p>
            <p>{t.aboutPage.body1}</p>
            <p>{t.aboutPage.body2}</p>
            <p className="rating-line">
              <StarIcon /> {t.common.rating}
            </p>
            <Link className="btn btn-primary" to={pathFor(lang, 'menu')}>
              {t.common.menuCta} <ArrowIcon />
            </Link>
          </div>
          <div className="collage reveal">
            <SafeImage
              src={siteImages.interior.src}
              alt={t.aboutPage.galleryAlts.interior}
              className="collage-main"
            />
            <SafeImage
              src={siteImages.feast.src}
              alt={t.aboutPage.galleryAlts.feast}
              className="collage-small collage-small-a"
            />
            <SafeImage
              src={siteImages.shawarma.src}
              alt={t.aboutPage.galleryAlts.shawarma}
              className="collage-small collage-small-b"
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">{t.aboutPage.valuesEyebrow}</p>
          <h2>{t.aboutPage.valuesTitle}</h2>
          <div className="points points-wide">
            {t.points.map((p) => (
              <div className="point-card reveal" key={p.title}>
                <h3>
                  <FlameIcon size={16} /> {p.title}
                </h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>

          <div className="counters-card reveal">
            <h2 className="counters-heading">{t.aboutPage.countersTitle}</h2>
            <p className="section-sub">{t.aboutPage.countersBody}</p>
            <div className="chips">
              {t.aboutPage.counters.map((counter) => (
                <span className="chip" key={counter}>
                  {counter}
                </span>
              ))}
            </div>
            <p className="photo-note">{t.aboutPage.countersNote}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">{t.aboutPage.galleryEyebrow}</p>
          <h2>{t.aboutPage.galleryTitle}</h2>
          <div className="gallery-grid">
            {gallery.map((g) => (
              <figure className="gallery-item reveal" key={g.alt}>
                <SafeImage src={g.image.src} alt={g.alt} className="gallery-photo" />
                <figcaption>
                  <span>{g.alt}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="order-strip reveal">
            <h2>{t.aboutPage.orderTitle}</h2>
            <p className="section-sub">{t.aboutPage.orderBody}</p>
            <OrderOptions t={t} lang={lang} />
          </div>
        </div>
      </section>
    </>
  );
}
