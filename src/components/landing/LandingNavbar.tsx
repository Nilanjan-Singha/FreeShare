import { useState } from 'react';
import { NAV_LINKS } from '../../data/landingContent';

export function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="landing-nav" aria-label="Primary navigation">
      <a href="#top" className="fs-brand" onClick={closeMenu}>
        FreeShare
      </a>

      <div className="fs-row landing-nav__links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>

      <div className="landing-nav__actions">
        <a className="fs-btn landing-nav__cta" href="#join">
          Join FreeShare
        </a>
        <button
          type="button"
          className={`landing-nav__toggle ${menuOpen ? 'landing-nav__toggle--open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="landing-mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="landing-mobile-menu"
        className={`landing-nav__drawer ${menuOpen ? 'landing-nav__drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="landing-nav__drawer-inner">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="landing-nav__drawer-link"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            className="fs-btn landing-nav__drawer-cta"
            href="#join"
            onClick={closeMenu}
          >
            Join FreeShare
          </a>
        </div>
      </div>
    </nav>
  );
}
