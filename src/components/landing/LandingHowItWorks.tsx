import { HOW_IT_WORKS_STEPS } from '../../data/landingContent';

export function LandingHowItWorks() {
  return (
    <section id="how">
      <h2>A simple idea. A meaningful difference.</h2>
      <div className="fs-grid">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <div key={step.id}>
            <div
              className={`fs-ph ${step.image ? 'fs-ph--media' : ''}`}
              data-picture-slot=""
            >
              {step.image ? (
                <img
                  src={step.image}
                  alt={step.imageAlt || step.title}
                  className="fs-ph__img"
                />
              ) : (
                step.photoLabel
              )}
            </div>
            <h3 style={{ marginTop: 20 }}>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
      <div className="fs-row" style={{ marginTop: 40, justifyContent: 'center' }}>
        <a className="fs-btn" href="#join">
          Explore FreeShare
        </a>
      </div>
    </section>
  );
}
