import { useEffect } from 'react';

const SECTION_REVEAL_SELECTOR = [
  '.landing-page section:not(.landing-hero):not(.landing-categories):not(.landing-communities)',
  '.landing-categories__sticky',
  '.landing-communities__header',
  '.landing-communities__controls',
  '.landing-communities__cta',
].join(', ');

const REVEAL_SELECTOR = [
  '.landing-hero > *',
  '.landing-hero__groups span',
  '.landing-hero__strip img',
  '.landing-page section > h2',
  '.landing-page section > p',
  '.fs-card',
  '.fs-grid > div',
  '.landing-path > div',
  '.landing-philosophy__card',
  '.landing-cta__subtitle',
  '.landing-footer > *',
].join(', ');

export function useScrollReveal() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(SECTION_REVEAL_SELECTOR),
    );
    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (!sections.length && !targets.length) return;

    sections.forEach((el) => {
      el.classList.add('reveal-section');
    });

    targets.forEach((el) => {
      el.classList.add('reveal-item');
      const siblings = Array.from(el.parentElement?.children ?? []);
      const idx = siblings.indexOf(el);
      const delay = Math.min(Math.max(idx, 0) * 65, 360);
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      },
    );

    sections.forEach((el) => observer.observe(el));
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
