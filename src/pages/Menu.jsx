import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import DishCard from '../components/DishCard.jsx';
import { ArrowIcon } from '../components/icons.jsx';
import { categories, menuItems } from '../data/menu.js';

export default function Menu({ t, lang }) {
  const [active, setActive] = useState('all');
  const visible =
    active === 'all' ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <>
      <PageHero eyebrow={t.menuPage.eyebrow} title={t.menuPage.title} sub={t.menuPage.sub} />
      <section className="section section-tight">
        <div className="container">
          <div className="category-tabs" role="tablist" aria-label={t.menuPage.eyebrow}>
            <button
              type="button"
              role="tab"
              aria-selected={active === 'all'}
              className={active === 'all' ? 'is-active' : ''}
              onClick={() => setActive('all')}
            >
              {t.menuPage.all}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active === cat.id}
                className={active === cat.id ? 'is-active' : ''}
                onClick={() => setActive(cat.id)}
              >
                {cat[lang]}
              </button>
            ))}
          </div>

          <div className="dish-grid" key={active}>
            {visible.map((item) => (
              <DishCard key={item.id} item={item} lang={lang} t={t} />
            ))}
          </div>

          <p className="photo-note">{t.menuPage.photoNote}</p>
          <div className="center-cta">
            <a className="btn btn-primary" href="#/order">
              {t.common.orderCta} <ArrowIcon />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
