import SafeImage from './SafeImage.jsx';
import { FlameIcon } from './icons.jsx';
import { dishImages } from '../data/images.js';

export default function DishCard({ item, lang, t }) {
  const copy = item[lang];
  const image = dishImages[item.id];
  return (
    <article className="dish-card reveal">
      <SafeImage src={image?.src} alt={copy.name} className="dish-photo" />
      <div className="dish-body">
        <div className="dish-head">
          <h3>{copy.name}</h3>
          <span className="dish-price">
            {t.common.currency} {item.price}
          </span>
        </div>
        {item.tag === 'signature' && (
          <span className="dish-tag">
            <FlameIcon size={13} /> {t.common.signature}
          </span>
        )}
        <p>{copy.desc}</p>
      </div>
    </article>
  );
}
