import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { pathFor } from '../routing.js';
import { usePageMeta } from '../seo.js';
import PageHero from '../components/PageHero.jsx';
import DishCard from '../components/DishCard.jsx';
import { ArrowIcon, ChevronDownIcon, DownloadIcon, SearchIcon } from '../components/icons.jsx';
import { links } from '../i18n.js';
import { categories, ingredientLabels, menuItems } from '../data/menu.js';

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
  const ingredientText = (item.ingredients || [])
    .flatMap((key) => ['en', 'ar', 'ru', 'hi'].map((code) => ingredientLabels[key]?.[code] || ''))
    .join(' ');
  const haystack = ['en', 'ar', 'ru', 'hi']
    .map((code) => `${item[code]?.name || ''} ${item[code]?.desc || ''}`)
    .join(' ')
    .concat(' ', ingredientText);
  return normalize(haystack).includes(query);
}

export default function Menu({ t, lang, onOrder }) {
  usePageMeta(t.titles.menu, t.menuPage.sub);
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

  const sections = categories
    .map((cat) => ({ cat, items: visible.filter((item) => item.category === cat.id) }))
    .filter((section) => section.items.length > 0);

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
              {/* TODO: point to the real PDF menu file when provided. */}
              <a className="btn btn-outline pdf-menu-btn" href={links.pdfMenu}>
                <DownloadIcon size={16} /> {t.detail.downloadPdf}
              </a>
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
            sections.map(({ cat, items }) => (
              <section key={cat.id} className="menu-category" aria-label={cat[lang]}>
                <div className="menu-category-head">
                  <h2>{cat[lang]}</h2>
                  <span className="menu-category-count">
                    {t.menuPage.results.replace('{count}', String(items.length))}
                  </span>
                </div>
                <div className="dish-grid">
                  {items.map((item) => (
                    <DishCard
                      key={item.id}
                      item={item}
                      lang={lang}
                      t={t}
                      onOrder={onOrder}
                    />
                  ))}
                </div>
              </section>
            ))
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
            <Link className="btn btn-primary" to={pathFor(lang, 'order')}>
              {t.common.orderCta} <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
