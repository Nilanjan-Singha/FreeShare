export function LandingCta() {
  return (
    <section id="join" className="landing-section--center">
      <h2>Be part of something that keeps giving.</h2>
      <p className="landing-cta__subtitle">
        Whether you have something to share, need something useful or want to bring your community together, there’s a place for you here.
      </p>
      <div className="fs-row" style={{ justifyContent: 'center' }}>
        <a className="fs-btn" href="#join">
          Join FreeShare
        </a>
        <a className="fs-btn fs-btn--outline" href="#join">
          Start a community
        </a>
      </div>
    </section>
  );
}
