export function LandingPhilosophy() {
  return (
    <section id="about" className="landing-section--center">
      <h2 className="landing-philosophy__heading">Our philosophy</h2>
      <figure className="landing-philosophy__card">
        <blockquote className="landing-philosophy__quote">
          “We don’t need more things. We need to make better use of the things we already have.”
        </blockquote>
        <p className="landing-philosophy__text">
          Sharing can make communities more resourceful, consumption more thoughtful and everyday life a little more sustainable.
        </p>
        <figcaption className="landing-philosophy__author">
          <div className="landing-philosophy__avatar" aria-hidden="true">
            <svg
              width="42"
              height="42"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="8.5" r="4" fill="#1B3A2D" />
              <path
                d="M4.5 19.5c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6"
                fill="#1B3A2D"
              />
            </svg>
          </div>
          <div>
            <strong style={{ fontWeight: 600 }}>[Founder name]</strong>
            <br />
            <span className="landing-philosophy__role">Founder, FreeShare</span>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
