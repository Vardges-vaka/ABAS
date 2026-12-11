import { Link, useParams } from 'react-router-dom';
import SafeImage from '../components/SafeImage.jsx';
import DishCard from '../components/DishCard.jsx';
import NotFound from './NotFound.jsx';
import { OrderOptions } from '../components/AggregatorLogo.jsx';
import { ArrowIcon, FlameIcon } from '../components/icons.jsx';
import { dishImages } from '../data/images.js';
import {
  allergenLabels,
  categories,
  ingredientLabels,
  menuItems,
} from '../data/menu.js';
import { pathFor } from '../routing.js';
import { usePageMeta } from '../seo.js';

// A page for every dish at /<lang>/menu/<dish-id>. It shows the same
// details the old popup did (photo, price, description, ingredients,
// allergens, nutrition, order options), plus other dishes from the
// same category.
export default function Dish({ t, lang, onOrder }) {
  const { dishId } = useParams();
  const item = menuItems.find((dish) => dish.id === dishId);

  usePageMeta(
    item ? `${item[lang].name} | ${t.brand}` : t.titles.notFound,
    item ? item[lang].desc : t.notFound.body,
  );

  if (!item) {
    return <NotFound t={t} lang={lang} />;
  }

  const copy = item[lang];
  const image = dishImages[item.id];
  const category = categories.find((cat) => cat.id === item.category);
  const nutrition = item.nutrition;
  const more = menuItems
    .filter((dish) => dish.category === item.category && dish.id !== item.id)
    .slice(0, 4);

  const n = (v, unit) => (v == null ? t.common.tbc : `${v} ${unit}`);
  const nutritionCells = nutrition
    ? [
        { label: t.detail.calories, value: n(nutrition.calories, t.detail.kcal) },
        { label: t.detail.protein, value: n(nutrition.protein, t.detail.grams) },
        { label: t.detail.fat, value: n(nutrition.fat, t.detail.grams) },
        { label: t.detail.carbs, value: n(nutrition.carbs, t.detail.grams) },
      ]
    : [];

  return (
    <>
      <section className="section dish-page">
        <div className="container">
          <Link className="text-link dish-back-link" to={pathFor(lang, 'menu')}>
            <ArrowIcon /> {t.dishPage.backToMenu}
          </Link>

          <div className="dish-page-grid">
            <SafeImage
              src={image?.src}
              alt={copy.name}
              className="dish-page-photo reveal"
              eager
            />

            <div className="dish-page-body reveal">
              {category && <p className="eyebrow">{category[lang]}</p>}
              <div className="dish-head dish-page-head">
                <h1>{copy.name}</h1>
                <span className="dish-price dish-page-price">
                  {item.price != null
                    ? `${t.common.currency} ${item.price}`
                    : t.common.priceBySize}
                </span>
              </div>
              {item.tag === 'signature' && (
                <span className="dish-tag">
                  <FlameIcon size={13} /> {t.common.signature}
                </span>
              )}
              <p className="lead dish-page-desc">{copy.desc}</p>

              {nutrition && (
                <section className="detail-section" aria-label={t.detail.nutrition}>
                  <h3>
                    {t.detail.nutrition}
                    <span className="detail-section-note">{t.detail.perPortion}</span>
                  </h3>
                  <div className="nutrition-grid">
                    {nutritionCells.map((cell) => (
                      <div key={cell.label} className="nutrition-cell">
                        <span className="nutrition-value">{cell.value}</span>
                        <span className="nutrition-label">{cell.label}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {item.ingredients?.length > 0 && (
                <section className="detail-section" aria-label={t.detail.ingredients}>
                  <h3>{t.detail.ingredients}</h3>
                  <p className="ingredients-list">
                    {item.ingredients
                      .map((key) => ingredientLabels[key]?.[lang] || key)
                      .join(', ')}
                  </p>
                </section>
              )}

              <section className="detail-section" aria-label={t.detail.allergens}>
                <h3>{t.detail.allergens}</h3>
                {item.allergens?.length > 0 ? (
                  <div className="allergen-chips">
                    {item.allergens.map((key) => (
                      <span key={key} className="allergen-chip">
                        {allergenLabels[key]?.[lang] || key}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="ingredients-list">{t.detail.noAllergens}</p>
                )}
                <p className="modal-note">{t.detail.allergenNote}</p>
              </section>

              <h3 className="modal-choose">{t.modal.choose}</h3>
              <div className="dish-page-order">
                <OrderOptions t={t} lang={lang} dishName={copy.name} />
              </div>
              <p className="modal-note">{t.modal.priceNote}</p>
            </div>
          </div>

          {more.length > 0 && (
            <section className="dish-more" aria-label={t.dishPage.moreTitle}>
              <h2>{t.dishPage.moreTitle}</h2>
              <div className="dish-grid">
                {more.map((dish) => (
                  <DishCard
                    key={dish.id}
                    item={dish}
                    lang={lang}
                    t={t}
                    onOrder={onOrder}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </>
  );
}
