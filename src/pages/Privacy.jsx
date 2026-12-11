import PageHero from '../components/PageHero.jsx';

export default function Privacy({ t }) {
  return (
    <>
      <PageHero
        eyebrow={t.privacyPage.eyebrow}
        title={t.privacyPage.title}
        sub={t.privacyPage.sub}
      />
      <section className="section section-tight">
        <div className="container">
          <article className="prose-card reveal">
            <p className="prose-updated">{t.privacyPage.updated}</p>
            {t.privacyPage.sections.map((section) => (
              <section className="prose-section" key={section.h}>
                <h2>{section.h}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
