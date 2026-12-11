import { aggregators, aggregatorHref, links } from '../i18n.js';
import { PhoneIcon, WhatsAppIcon } from './icons.jsx';

// Brand badge wordmarks drawn with inline styled text and small SVG marks.
// No hotlinked logo files, so the badges always render in both themes.
export default function AggregatorLogo({ id, size = 'md', plain = false }) {
  const className = `agg-logo agg-logo-${id} agg-logo-${size}${plain ? ' agg-logo-plain' : ''}`;

  if (id === 'careem') {
    return (
      <span className={className} dir="ltr">
        <svg className="agg-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="11" fill="#2f9e44" />
          <path
            d="M6.5 13.2c1.6 2.5 3.5 3.7 5.5 3.7s3.9-1.2 5.5-3.7"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="8.6" cy="9" r="1.5" fill="#ffffff" />
          <circle cx="15.4" cy="9" r="1.5" fill="#ffffff" />
        </svg>
        <span className="agg-word">careem</span>
      </span>
    );
  }

  if (id === 'talabat') {
    return (
      <span className={className} dir="ltr">
        <svg className="agg-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#ff5a00" />
          <path
            d="M9.2 6.2v2.6H6.8v2.8h2.4v4.2c0 1.6 1 2.6 2.7 2.6.7 0 1.5-.2 1.9-.4l-.5-2.6c-.2.1-.5.2-.8.2-.5 0-.7-.3-.7-.9v-3.1h2.4V8.8h-2.4V6.2H9.2Z"
            fill="#ffffff"
          />
        </svg>
        <span className="agg-word">talabat</span>
      </span>
    );
  }

  return (
    <span className={className} dir="ltr">
      <svg className="agg-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="11" fill="#0e9594" />
        <path
          d="M15.8 7.2c-2.9.2-5.4 1.1-7 2.8-1.4 1.5-2 3.6-1.7 6.2 2.6.3 4.7-.3 6.2-1.7 1.7-1.6 2.6-4.1 2.8-7.3h-.3Z"
          fill="#ffffff"
        />
        <path
          d="M7.4 16.6c1.6-3.4 3.8-5.9 6.7-7.7"
          fill="none"
          stroke="#0e9594"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="agg-word">
        Eat<span className="agg-word-alt">Easy</span>
      </span>
    </span>
  );
}

// The three aggregator logo buttons plus Call and WhatsApp.
// When dishName is given, the WhatsApp link carries a prefilled message.
export function OrderOptions({ t, lang, dishName }) {
  const whatsappHref = dishName
    ? `${links.whatsapp}?text=${encodeURIComponent(
        t.modal.whatsappMessage.replace('{dish}', dishName),
      )}`
    : links.whatsapp;

  return (
    <div className="order-options">
      {aggregators.map((agg) => (
        <a
          key={agg.id}
          className="order-option order-option-agg"
          href={aggregatorHref(agg.id, lang)}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.common.order}: ${agg.name}`}
        >
          <AggregatorLogo id={agg.id} size="lg" plain />
        </a>
      ))}
      <a className="order-option order-option-call" href={links.phoneHref}>
        <PhoneIcon size={19} />
        <span>{t.common.call}</span>
      </a>
      <a
        className="order-option order-option-whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
      >
        <WhatsAppIcon size={20} />
        <span>{t.common.whatsapp}</span>
      </a>
    </div>
  );
}
