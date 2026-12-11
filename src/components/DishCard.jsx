import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import { FlameIcon } from './icons.jsx';
import { dishImages } from '../data/images.js';
import { pathFor } from '../routing.js';

// Dish card. The photo, name and Details button link to the dish page
// at /<lang>/menu/<dish-id>. The Order button opens the order popup
// without navigating.
export default function DishCard({ item, lang, t, onOrder }) {
  const copy = item[lang];
  const image = dishImages[item.id];
  const dishPath = pathFor(lang, `menu/${item.id}`);
  return (
    <article className="dish-card reveal">
      <Link
        className="dish-photo-btn"
        to={dishPath}
        aria-label={`${t.detail.details}: ${copy.name}`}
      >
        <SafeImage src={image?.src} alt={copy.name} className="dish-photo" />
      </Link>
      <div className="dish-body">
        <div className="dish-head">
          <h3>
            <Link className="dish-name-btn" to={dishPath}>
              {copy.name}
            </Link>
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
          <Link
            className="btn btn-outline dish-details-btn"
            to={dishPath}
            aria-label={`${t.detail.details}: ${copy.name}`}
          >
            {t.detail.details}
          </Link>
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
