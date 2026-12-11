import SafeImage from './SafeImage.jsx';
import { FlameIcon } from './icons.jsx';
import { dishImages } from '../data/images.js';

export default function DishCard({ item, lang, t, onOrder, onDetails }) {
  const copy = item[lang];
  const image = dishImages[item.id];
  const openDetails = () => {
    if (onDetails) onDetails(item);
  };
  return (
    <article className="dish-card reveal">
      <button
        type="button"
        className="dish-photo-btn"
        onClick={openDetails}
        aria-label={`${t.detail.details}: ${copy.name}`}
      >
        <SafeImage src={image?.src} alt={copy.name} className="dish-photo" />
      </button>
      <div className="dish-body">
        <div className="dish-head">
          <h3>
            <button type="button" className="dish-name-btn" onClick={openDetails}>
              {copy.name}
            </button>
          </h3>
          <span className="dish-price">
            {item.price != null ? `${t.common.currency} ${item.price}` : t.common.priceBySize}
          </span>
        </div>
        {item.tag === 'signature' && (
          <span className="dish-tag">
            <FlameIcon size={13} /> {t.common.signature}
          </span>
        )}
        <p>{copy.desc}</p>
        <div className="dish-actions">
          <button
            type="button"
            className="btn btn-outline dish-details-btn"
            onClick={openDetails}
            aria-label={`${t.detail.details}: ${copy.name}`}
          >
            {t.detail.details}
          </button>
          <button
            type="button"
            className="btn btn-primary dish-order-btn"
            onClick={() => onOrder(item)}
            aria-label={`${t.common.order}: ${copy.name}`}
          >
            <FlameIcon size={15} /> {t.common.order}
          </button>
        </div>
      </div>
    </article>
  );
}
