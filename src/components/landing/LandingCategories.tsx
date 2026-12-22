import { useEffect, useRef, useState } from 'react';
import { CATEGORY_ITEMS } from '../../data/landingContent';

export function LandingCategories() {
  const wrapperRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = CATEGORY_ITEMS.length;

  useEffect(() => {
    let rafId = 0;

    const updateActiveTab = () => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
      const nextIndex = Math.floor(progress * total);

      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveTab);
      }
    };

    updateActiveTab();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [total]);

  const handleSelectTab = (index: number) => {
    setActiveIndex(index);

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const scrollable = Math.max(0, wrapper.offsetHeight - window.innerHeight);
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (index + 0.5) / total;

    window.scrollTo({
      top: wrapperTop + targetProgress * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section ref={wrapperRef} className="landing-categories">
      <div className="landing-categories__sticky">
        <h2>Almost anything useful deserves another chance.</h2>
        <div className="landing-two">
          <div className="landing-stack">
            {CATEGORY_ITEMS.map((item, idx) => {
              const distance = (idx - activeIndex + total) % total;
              return (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.alt}
                  style={{
                    transform: `translateY(${-22 * distance}px) scale(${1 - 0.05 * distance})`,
                    zIndex: 10 - distance,
                    opacity: distance < 4 ? 1 : 0,
                  }}
                />
              );
            })}
          </div>

          <div className="landing-categories__tabs">
            {CATEGORY_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectTab(idx)}
                  className={`landing-categories__tab ${isActive ? 'landing-categories__tab--active' : ''}`}
                >
                  <span>{item.name}</span>
                  <span className="landing-categories__step" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="landing-categories__note">
          If someone can use it, it might deserve another home.
        </p>
      </div>
    </section>
  );
}
