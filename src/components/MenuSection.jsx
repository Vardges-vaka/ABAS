import { useState } from 'react';
import { categories, menuItems } from '../data/menu.js';
import { CheckIcon, FlameIcon, PlusIcon } from './icons.jsx';

export default function MenuSection({ t, lang, onAdd }) {
  const [activeCategory, setActiveCategory] = useState('grills');
  const [justAdded, setJustAdded] = useState(null);

  const visibleItems = menuItems.filter((item) => item.category === activeCategory);

  const handleAdd = (item) => {
    onAdd(item.id);
    setJustAdded(item.id);
    window.setTimeout(() => setJustAdded((current) => (current === item.id ? null : current)), 1200);
  };

  return (
    <section className="section menu" id="menu">
      <div className="section-inner">
        <div className="reveal">
          <p className="eyebrow">
            <FlameIcon size={16} /> {t.menu.eyebrow}
          </p>
          <h2>{t.menu.title}</h2>
          <p className="lead">{t.menu.sub}</p>
        </div>

        <div className="category-tabs" role="tablist" aria-label={t.menu.title}>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`category-tab ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category[lang]}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {visibleItems.map((item) => {
            const copy = item[lang];
            const added = justAdded === item.id;
            return (
              <article className="dish-card" key={item.id}>
                <div className="dish-art" aria-hidden="true">
                  <span className="dish-art-flame">
                    <FlameIcon size={30} />
                  </span>
                  {item.tag === 'signature' && (
                    <span className="dish-tag">{t.menu.signature}</span>
                  )}
                </div>
                <div className="dish-body">
                  <h3>{copy.name}</h3>
                  <p>{copy.desc}</p>
                  <div className="dish-footer">
                    <span className="dish-price">
                      {item.price} <small>{t.menu.currency}</small>
                    </span>
                    <button
                      type="button"
                      className={`btn btn-add ${added ? 'is-added' : ''}`}
                      onClick={() => handleAdd(item)}
                      aria-label={`${t.menu.add}: ${copy.name}`}
                    >
                      {added ? <CheckIcon /> : <PlusIcon />}
                      {added ? t.menu.added : t.menu.add}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
