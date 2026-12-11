import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import { usePageMeta } from '../seo.js';
import { ChevronDownIcon } from '../components/icons.jsx';

export default function Faq({ t }) {
  usePageMeta(t.titles.faq, t.faqPage.sub);
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <PageHero eyebrow={t.faqPage.eyebrow} title={t.faqPage.title} sub={t.faqPage.sub} />
      <section className="section section-tight">
        <div className="container">
          <div className="faq-list reveal">
            {t.faqPage.items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
                  <h2 className="faq-question">
                    <button
                      type="button"
                      className="faq-toggle"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    >
                      <span>{item.q}</span>
                      <ChevronDownIcon size={18} />
                    </button>
                  </h2>
                  {isOpen && (
                    <div
                      className="faq-panel"
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                    >
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
