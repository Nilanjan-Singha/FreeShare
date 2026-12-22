import { useEffect, useRef, useState } from 'react';
import { COMMUNITY_ITEMS } from '../../data/landingContent';

export function LandingCommunities() {
  const wrapperRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!wrapper || !viewport || !track) return;

      const isCompact = window.matchMedia('(max-width: 760px)').matches;
      const wrapperRect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const rawProgress = Math.max(0, Math.min(1, -wrapperRect.top / scrollable));

      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const translateX = -rawProgress * maxTranslate;

      track.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;
      setProgress(rawProgress);

      const viewportCenter = viewport.clientWidth / 2;
      cardRefs.current.forEach((card, index) => {
        const img = imgRefs.current[index];
        if (!card || !img) return;

        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const ratio = Math.max(
          -1,
          Math.min(1, (cardCenter - viewportCenter) / (viewport.clientWidth * 0.7 || 1)),
        );

        const imgX = -ratio * (isCompact ? 26 : 48);
        const imgY = (index % 2 === 0 ? 1 : -1) * (rawProgress - 0.5) * (isCompact ? 14 : 20);
        const cardDrift = (index % 2 === 0 ? 1 : -1) * (rawProgress - 0.5) * (isCompact ? 14 : 28);

        card.style.transform = `translate3d(0, ${cardDrift.toFixed(2)}px, 0)`;
        img.style.transform = `scale(1.24) translate3d(${imgX.toFixed(2)}px, ${imgY.toFixed(2)}px, 0)`;
      });
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const jumpToProgress = (targetProgress: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const clamped = Math.max(0, Math.min(1, targetProgress));
    const scrollable = Math.max(0, wrapper.offsetHeight - window.innerHeight);
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: wrapperTop + clamped * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="communities"
      ref={wrapperRef}
      className="landing-section--soft landing-communities"
    >
      <div className="landing-communities__sticky">
        <div className="landing-communities__header">
          <h2 className="landing-communities__title">
            Sharing is better when it’s closer to home.
          </h2>
          <p className="landing-communities__subtitle">
            Share within networks where people already have something in common.
          </p>
        </div>

        <div className="landing-communities__controls" aria-label="Scroll communities">
          <div className="landing-communities__progress" aria-hidden="true">
            <div
              className="landing-communities__progress-bar"
              style={{ transform: `scaleX(${0.15 + progress * 0.85})` }}
            />
          </div>
          <div className="landing-communities__arrows">
            <button
              type="button"
              className="landing-communities__arrow"
              onClick={() => jumpToProgress(progress - 0.34)}
              disabled={progress <= 0.02}
              aria-label="Previous community"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="landing-communities__arrow"
              onClick={() => jumpToProgress(progress + 0.34)}
              disabled={progress >= 0.98}
              aria-label="Next community"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div ref={viewportRef} className="landing-communities__viewport">
          <div
            ref={trackRef}
            className="landing-communities__track"
            role="region"
            aria-label="Community types"
          >
            {COMMUNITY_ITEMS.map((community, index) => (
              <article
                key={community.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`community-card ${index % 2 === 1 ? 'community-card--offset' : ''}`}
              >
                <div className="community-card__media">
                  <img
                    ref={(el) => {
                      imgRefs.current[index] = el;
                    }}
                    src={community.image}
                    alt={community.alt}
                    className="community-card__img"
                  />
                  <span className="community-card__tag">{community.tag}</span>
                </div>
                <div className="community-card__body">
                  <h3>{community.title}</h3>
                  <p>{community.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="landing-communities__cta">
          <a className="fs-btn" href="#join">
            Find your community
          </a>
        </div>
      </div>
    </section>
  );
}
