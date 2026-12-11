import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { ArrowIcon } from '../components/icons.jsx';
import { pathFor } from '../routing.js';
import { usePageMeta } from '../seo.js';

// Friendly 404 for unknown URLs and unknown dish ids, in the current
// language, with a link back to the menu.
export default function NotFound({ t, lang }) {
  usePageMeta(t.titles.notFound, t.notFound.body);

  return (
    <>
      <PageHero eyebrow={t.notFound.eyebrow} title={t.notFound.title} sub={t.notFound.body} />
      <section className="section section-tight">
        <div className="container">
          <Link className="btn btn-primary" to={pathFor(lang, 'menu')}>
            {t.notFound.cta} <ArrowIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
