import { useEffect } from 'react';
import { menuById } from '../data/menu.js';
import { links } from '../i18n.js';
import { ExternalIcon, PhoneIcon } from './icons.jsx';

export default function CartDrawer({
  t,
  lang,
  open,
  cart,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}) {
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const total = entries.reduce((sum, [id, qty]) => sum + menuById[id].price * qty, 0);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open, onClose]);

  const aggregators = [
    { name: 'Careem', href: links.careem[lang], className: 'agg-careem' },
    { name: 'Talabat', href: links.talabat[lang], className: 'agg-talabat' },
    { name: 'EatEasy', href: links.eateasy, className: 'agg-eateasy' },
  ];

  return (
    <div className={`cart-root ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <button
        type="button"
        className="cart-backdrop"
        onClick={onClose}
        aria-label={t.cart.close}
        tabIndex={open ? 0 : -1}
      />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
      >
        <div className="cart-header">
          <h2>{t.cart.title}</h2>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label={t.cart.close}
            tabIndex={open ? 0 : -1}
          >
            ×
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="cart-empty">
            <p>{t.cart.empty}</p>
            <a className="btn btn-primary" href="#menu" onClick={onClose} tabIndex={open ? 0 : -1}>
              {t.cart.browse}
            </a>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {entries.map(([id, qty]) => {
                const item = menuById[id];
                const copy = item[lang];
                return (
                  <li className="cart-item" key={id}>
                    <div className="cart-item-info">
                      <span className="cart-item-name">{copy.name}</span>
                      <span className="cart-item-price">
                        {item.price * qty} {t.menu.currency}
                      </span>
                    </div>
                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => onDecrement(id)}
                        aria-label={`${t.cart.decrease}: ${copy.name}`}
                        tabIndex={open ? 0 : -1}
                      >
                        −
                      </button>
                      <span aria-live="polite">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onIncrement(id)}
                        aria-label={`${t.cart.increase}: ${copy.name}`}
                        tabIndex={open ? 0 : -1}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => onRemove(id)}
                      aria-label={`${t.cart.remove}: ${copy.name}`}
                      tabIndex={open ? 0 : -1}
                    >
                      {t.cart.remove}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="cart-total">
              <span>{t.cart.total}</span>
              <strong>
                {total} {t.menu.currency}
              </strong>
            </div>
            <button
              type="button"
              className="cart-clear"
              onClick={onClear}
              tabIndex={open ? 0 : -1}
            >
              {t.cart.clear}
            </button>
          </>
        )}

        <div className="cart-checkout">
          <h3>{t.cart.checkoutTitle}</h3>
          <a className="btn btn-primary btn-block" href={links.phoneHref} tabIndex={open ? 0 : -1}>
            <PhoneIcon /> {t.cart.call} · <span dir="ltr">{links.phoneDisplay}</span>
          </a>
          <div className="aggregator-row">
            {aggregators.map((agg) => (
              <a
                key={agg.name}
                className={`btn btn-aggregator ${agg.className}`}
                href={agg.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={open ? 0 : -1}
              >
                {agg.name} <ExternalIcon />
              </a>
            ))}
          </div>
          <p className="fine-print">{t.cart.note}</p>
        </div>
      </aside>
    </div>
  );
}
