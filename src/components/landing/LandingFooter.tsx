import { useState, type FormEvent } from 'react';
import { FOOTER_LINKS } from '../../data/landingContent';

export function LandingFooter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEmail('');
  };

  return (
    <footer className="landing-footer">
      <div className="fs-brand">FreeShare</div>
      <div className="fs-row landing-footer__links">
        {FOOTER_LINKS.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <form className="fs-row landing-footer__newsletter" onSubmit={handleSubmit}>
        <label htmlFor="em">Newsletter</label>
        <input
          id="em"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="landing-footer__input"
        />
        <button type="submit" className="fs-btn">
          Sign up
        </button>
      </form>
      <p className="landing-footer__tagline">
        Give what you don’t need. Find what you do. Keep sharing.
      </p>
    </footer>
  );
}
