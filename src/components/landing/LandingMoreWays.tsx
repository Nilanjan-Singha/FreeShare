import { MORE_WAYS_CARDS } from '../../data/landingContent';

export function LandingMoreWays() {
  return (
    <section>
      <h2>More ways to keep things moving.</h2>
      <div className="landing-bento">
        {MORE_WAYS_CARDS.map((card) => (
          <div
            key={card.id}
            className={`fs-card ${card.wide ? 'landing-bento__wide' : ''}`}
          >
            <div
              className={`fs-il ${card.image ? 'fs-il--media' : ''} ${card.tone === 'warm' ? 'fs-il--warm' : card.tone === 'blue' ? 'fs-il--blue' : ''}`}
              style={card.imageBg ? { background: card.imageBg } : undefined}
              data-picture-slot=""
            >
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.imageAlt || card.title}
                  className={`fs-il__img ${card.imageFit === 'contain' ? 'fs-il__img--contain' : ''}`}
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
    </section>
  );
}
