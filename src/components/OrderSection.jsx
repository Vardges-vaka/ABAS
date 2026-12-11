import { links } from '../i18n.js';
import { ExternalIcon, FlameIcon, PhoneIcon } from './icons.jsx';

export default function OrderSection({ t, lang }) {
  const options = [
    {
      name: t.order.callTitle,
      body: t.order.callBody,
      href: links.phoneHref,
      cta: links.phoneDisplay,
      className: 'agg-call',
      external: false,
    },
    {
      name: 'Careem',
      body: t.order.careemBody,
      href: links.careem[lang],
      cta: `${t.order.orderOn} Careem`,
      className: 'agg-careem',
      external: true,
    },
    {
      name: 'Talabat',
      body: t.order.talabatBody,
      href: links.talabat[lang],
      cta: `${t.order.orderOn} Talabat`,
      className: 'agg-talabat',
      external: true,
    },
    {
      name: 'EatEasy',
      body: t.order.eateasyBody,
      href: links.eateasy,
      cta: `${t.order.orderOn} EatEasy`,
      className: 'agg-eateasy',
      external: true,
    },
  ];

  return (
    <section className="section order" id="order">
      <div className="section-inner reveal">
        <p className="eyebrow">
          <FlameIcon size={16} /> {t.order.eyebrow}
        </p>
        <h2>{t.order.title}</h2>
        <p className="lead">{t.order.sub}</p>

        <div className="order-grid">
          {options.map((option) => (
            <article className="order-card" key={option.name}>
              <h3>{option.name}</h3>
              <p>{option.body}</p>
              <a
                className={`btn btn-aggregator ${option.className}`}
                href={option.href}
                {...(option.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {option.external ? <ExternalIcon /> : <PhoneIcon />}
                <span dir={option.external ? undefined : 'ltr'}>{option.cta}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
