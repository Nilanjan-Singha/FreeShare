import { PROBLEM_CARDS } from '../../data/landingContent';

export function LandingProblemSection() {
  return (
    <section className="landing-section--sage">
      <h2 className="landing-problem__title">
        Good things shouldn’t
        <br />
        go to waste.
      </h2>
      <div className="fs-grid">
        {PROBLEM_CARDS.map((card) => (
          <div key={card.id} className="fs-card">
            <div
              className={`fs-il ${card.image ? 'fs-il--media fs-il--problem' : ''} ${card.tone === 'warm' ? 'fs-il--warm' : card.tone === 'blue' ? 'fs-il--blue' : ''}`}
              data-picture-slot=""
            >
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.imageAlt || card.title}
                  className="fs-il__img"
                />
              ) : (
                card.illustrationLabel
              )}
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
      <p className="landing-problem__closing">
        What if passing things on was as easy as getting them?
      </p>
    </section>
  );
}
