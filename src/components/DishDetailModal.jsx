import { useEffect, useRef } from 'react';
import SafeImage from './SafeImage.jsx';
import { OrderOptions } from './AggregatorLogo.jsx';
import { CloseIcon, FlameIcon } from './icons.jsx';
import { dishImages } from '../data/images.js';
import { allergenLabels, ingredientLabels } from '../data/menu.js';

// Dish detail dialog: photo, name, description, price, nutrition grid,
// ingredients, allergen chips, then the order options.
export default function DishDetailModal({ item, t, lang, onClose }) {
  const closeRef = useRef(null);
  const copy = item[lang];
  const image = dishImages[item.id];
  const nutrition = item.nutrition;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('no-scroll');
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
    };
  }, [onClose]);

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
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card modal-card-detail"
        role="dialog"
        aria-modal="true"
        aria-label={copy.name}
      >
        <button
          type="button"
          ref={closeRef}
          className="modal-close"
          onClick={onClose}
          aria-label={t.modal.close}
        >
          <CloseIcon size={20} />
        </button>
        <SafeImage src={image?.src} alt={copy.name} className="modal-photo" eager />
        <div className="modal-body">
          <div className="dish-head">
            <h2>{copy.name}</h2>
            <span className="dish-price modal-price">
              {item.price != null ? `${t.common.currency} ${item.price}` : t.common.priceBySize}
            </span>
          </div>
          {item.tag === 'signature' && (
            <span className="dish-tag">
              <FlameIcon size={13} /> {t.common.signature}
            </span>
          )}
          <p className="modal-desc">{copy.desc}</p>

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
          <OrderOptions t={t} lang={lang} dishName={copy.name} />
          <p className="modal-note">{t.modal.priceNote}</p>
        </div>
      </div>
    </div>
  );
}
