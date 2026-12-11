import { FlameIcon, StarIcon } from './icons.jsx';

export default function Signature({ t }) {
  const s = t.signature;
  return (
    <>
      <section className="section story" id="story">
        <div className="section-inner reveal">
          <p className="eyebrow">
            <FlameIcon size={16} /> {s.eyebrow}
          </p>
          <h2>{s.title}</h2>
          <p className="lead">{s.body}</p>
          <div className="points-grid">
            {s.points.map((point) => (
              <article className="point-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section counters">
        <div className="section-inner reveal">
          <h2>{s.countersTitle}</h2>
          <p className="lead">{s.countersBody}</p>
          <ul className="counter-chips">
            {s.counters.map((counter) => (
              <li key={counter}>{counter}</li>
            ))}
          </ul>
          <p className="fine-print">{s.countersNote}</p>
        </div>
      </section>

      <section className="section reviews">
        <div className="section-inner reveal">
          <div className="rating-badge" aria-label={t.hero.rating}>
            <span className="rating-number">4.6</span>
            <span className="stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} size={18} />
              ))}
            </span>
            <span className="rating-count">101</span>
          </div>
          <h2>{s.reviewsTitle}</h2>
          <p className="lead">{s.reviewsBody}</p>
          <ul className="counter-chips">
            {s.reviewsThemes.map((theme) => (
              <li key={theme}>{theme}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
