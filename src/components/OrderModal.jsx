import { useEffect, useRef } from 'react';
import SafeImage from './SafeImage.jsx';
import { OrderOptions } from './AggregatorLogo.jsx';
import { CloseIcon, FlameIcon } from './icons.jsx';
import { dishImages } from '../data/images.js';

// Accessible order dialog for a single dish: photo, name, description,
// price, then the aggregator, call and WhatsApp options.
export default function OrderModal({ item, t, lang, onClose }) {
  const closeRef = useRef(null);
  const copy = item[lang];
  const image = dishImages[item.id];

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

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-label={copy.name}>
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
          <h3 className="modal-choose">{t.modal.choose}</h3>
          <OrderOptions t={t} lang={lang} dishName={copy.name} />
          <p className="modal-note">{t.modal.priceNote}</p>
        </div>
      </div>
    </div>
  );
}
