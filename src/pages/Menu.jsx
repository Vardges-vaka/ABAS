import { useMemo, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import DishCard from '../components/DishCard.jsx';
import { ArrowIcon, ChevronDownIcon, SearchIcon } from '../components/icons.jsx';
import { categories, menuItems } from '../data/menu.js';

const localeByLang = { en: 'en', ar: 'ar', ru: 'ru', hi: 'hi' };

// Lowercase and strip accents so search feels forgiving in every language.
function normalize(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchesQuery(item, query) {
  if (!query) return true;
  const haystack = ['en', 'ar', 'ru', 'hi']
    .map((code) => `${item[code]?.name || ''} ${item[code]?.desc || ''}`)
    .join(' ');
  return normalize(haystack).includes(query);
}

export default function Menu({ t, lang, onOrder }) {
  const [active, setActive] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');

  const isFiltered = search.trim() !== '' || active !== 'all' || sort !== 'featured';

  const resetFilters = () => {
    setSearch('');
    setActive('all');
    setSort('featured');
  };

  const visible = useMemo(() => {
    const query = normalize(search);
    const filtered = menuItems.filter(
      (item) =>
        (active === 'all' || item.category === active) && matchesQuery(item, query),
    );
    if (sort === 'priceAsc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === 'priceDesc') return [...filtered].sort((a, b) => b.price - a.price);
    if (sort === 'name') {
      return [...filtered].sort((a, b) =>
        a[lang].name.localeCompare(b[lang].name, localeByLang[lang]),
      );
    }
    return filtered;
  }, [active, search, sort, lang]);

  return (
    <>
      <PageHero eyebrow={t.menuPage.eyebrow} title={t.menuPage.title} sub={t.menuPage.sub} />
      <section className="section section-tight">
        <div className="container">
          <div className="menu-toolbar">
            <div className="menu-toolbar-row">
              <label className="search-field">
                <span className="visually-hidden">{t.menuPage.searchLabel}</span>
                <SearchIcon size={18} />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t.menuPage.searchPlaceholder}
                  aria-label={t.menuPage.searchLabel}
                />
              </label>
              <label className="sort-field">
                <span className="sort-label">{t.menuPage.sortLabel}</span>
                <span className="sort-select-wrap">
                  <select
                    className="sort-select"
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    aria-label={t.menuPage.sortLabel}
                  >
                    <option value="featured">{t.menuPage.sortFeatured}</option>
                    <option value="priceAsc">{t.menuPage.sortPriceAsc}</option>
                    <option value="priceDesc">{t.menuPage.sortPriceDesc}</option>
                    <option value="name">{t.menuPage.sortName}</option>
                  </select>
                  <ChevronDownIcon size={15} />
                </span>
              </label>
            </div>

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

            <div className="menu-toolbar-meta">
              <p className="menu-results" aria-live="polite">
                {t.menuPage.results.replace('{count}', String(visible.length))}
              </p>
              {isFiltered && (
                <button type="button" className="clear-filters-btn" onClick={resetFilters}>
                  {t.menuPage.clearFilters}
                </button>
              )}
            </div>
          </div>

          {visible.length > 0 ? (
            <div className="dish-grid">
              {visible.map((item) => (
                <DishCard key={item.id} item={item} lang={lang} t={t} onOrder={onOrder} />
              ))}
            </div>
          ) : (
            <div className="menu-empty">
              <h2>{t.menuPage.emptyTitle}</h2>
              <p>{t.menuPage.emptyBody}</p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                {t.menuPage.reset}
              </button>
            </div>
          )}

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
