import { IMPACT_STEPS } from '../../data/landingContent';

function ImpactFallbackArt({ id }: { id: string }) {
  if (id === 'items') {
    return (
      <svg width="92" height="92" viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <rect x="20" y="48" width="56" height="32" rx="6" fill="#244B3A" />
        <rect x="16" y="42" width="64" height="10" rx="4" fill="#3B6D56" />
        <rect x="28" y="24" width="16" height="20" rx="3" fill="#D5DFCB" />
        <path d="M58 42V28" stroke="#5A3B10" strokeWidth="4" strokeLinecap="round" />
        <path d="M48 28c0-7 5-12 10-12s10 5 10 12H48z" fill="#E8C98D" />
        <circle cx="36" cy="64" r="4" fill="#E4ECDD" />
        <rect x="44" y="61" width="22" height="6" rx="3" fill="#E4ECDD" />
      </svg>
    );
  }

  return (
    <svg width="92" height="92" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <circle cx="28" cy="30" r="10" fill="#5A3B10" />
      <path d="M12 68c0-10 7-18 16-18s16 8 16 18" fill="#B87449" />
      <circle cx="68" cy="30" r="10" fill="#244B3A" />
      <path d="M52 68c0-10 7-18 16-18s16 8 16 18" fill="#3B6D56" />
      <rect x="37" y="45" width="22" height="18" rx="4" fill="#E8C98D" />
      <rect x="46" y="45" width="4" height="18" fill="#244B3A" />
      <rect x="37" y="52" width="22" height="4" fill="#244B3A" />
    </svg>
  );
}

export function LandingImpact() {
  return (
    <section id="impact" className="landing-section--sage">
      <h2>Every item passed on makes a difference.</h2>
      <p className="landing-impact__subtitle">
        One chair passed on is one less in the bin, and one less to buy. Together, those small handovers add up.
      </p>
      <div className="landing-path">
        {IMPACT_STEPS.map((step) => (
          <div key={step.id}>
            <div
              className={`fs-il ${step.image ? 'fs-il--circle-media' : ''} ${step.tone === 'warm' ? 'fs-il--warm' : step.tone === 'blue' ? 'fs-il--blue' : ''}`}
              data-picture-slot=""
            >
              {step.image ? (
                <img
                  src={step.image}
                  alt={step.imageAlt || step.title}
                  className="fs-il__circle-img"
                />
              ) : (
                <ImpactFallbackArt id={step.id} />
              )}
            </div>
            <b>{step.value}</b>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
      <p className="landing-impact__note">Counting starts when FreeShare launches.</p>
      <div className="fs-row" style={{ justifyContent: 'center' }}>
        <a className="fs-btn" href="#join">
          See what sharing can achieve
        </a>
      </div>
    </section>
  );
}
