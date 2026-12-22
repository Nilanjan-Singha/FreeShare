import { HERO_GROUPS, HERO_STRIP_IMAGES } from '../../data/landingContent';

export function LandingHero() {
  return (
    <>
      <section id="top" className="landing-hero">
        <div className="landing-hero__pill">Give → Discover → Pass it on</div>
        <h1 className="landing-hero__title">
          Someone’s unused,
          <br />
          someone else’s useful.
        </h1>
        <p className="landing-hero__subtitle">
          Give what you don’t need and find what you do, with neighbours, classmates and colleagues nearby.
        </p>
        <a className="fs-btn landing-hero__cta" href="#join">
          Start sharing <span aria-hidden="true">→</span>
        </a>
        <p className="landing-hero__note">Good things deserve another home.</p>
      </section>

      <div className="fs-row landing-hero__groups">
        {HERO_GROUPS.map((group) => (
          <span key={group}>{group}</span>
        ))}
      </div>

      <div className="landing-hero__strip">
        {HERO_STRIP_IMAGES.map((item) => (
          <img
            key={item.alt}
            src={item.src}
            alt={item.alt}
            style={{ height: `${item.height}px` }}
          />
        ))}
      </div>
    </>
  );
}
