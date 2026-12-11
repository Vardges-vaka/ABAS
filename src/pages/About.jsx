import PageHero from '../components/PageHero.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { FlameIcon, StarIcon, ArrowIcon } from '../components/icons.jsx';
import { siteImages, dishImages } from '../data/images.js';

export default function About({ t }) {
  const gallery = [
    { image: siteImages.grillSmoke, alt: t.aboutPage.galleryAlts.grill },
    { image: siteImages.shawarma, alt: t.aboutPage.galleryAlts.shawarma },
    { image: siteImages.interior, alt: t.aboutPage.galleryAlts.interior },
    { image: dishImages['kunafa-cheese'], alt: t.aboutPage.galleryAlts.kunafa },
  ];

  return (
    <>
      <PageHero eyebrow={t.aboutPage.eyebrow} title={t.aboutPage.title} />
      <section className="section section-tight">
        <div className="container split">
          <div className="reveal">
            <p className="lead">{t.aboutPage.intro}</p>
            <p>{t.aboutPage.body1}</p>
            <p>{t.aboutPage.body2}</p>
            <p className="rating-line">
              <StarIcon /> {t.common.rating}
            </p>
            <a className="btn btn-primary" href="#/menu">
              {t.common.menuCta} <ArrowIcon />
            </a>
          </div>
          <SafeImage
            src={siteImages.interior.src}
            alt={t.aboutPage.galleryAlts.interior}
            className="split-photo reveal"
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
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
      </section>

      <section className="section">
        <div className="container">
          <h2>{t.aboutPage.galleryTitle}</h2>
          <div className="gallery-grid">
            {gallery.map((g) => (
              <figure className="gallery-item reveal" key={g.alt}>
                <SafeImage src={g.image.src} alt={g.alt} className="gallery-photo" />
                <figcaption>{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
