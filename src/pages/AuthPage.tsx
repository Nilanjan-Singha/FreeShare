import { useState, type FormEvent } from 'react';

interface AuthPageProps {
  mode: 'signup' | 'login';
  onNavigate: (path: string) => void;
}

export function AuthPage({ mode, onNavigate }: AuthPageProps) {
  const isSignup = mode === 'signup';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onNavigate('/home');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Left Brand Gradient Panel */}
        <div className="auth-panel">
          <button
            type="button"
            className="auth-panel__mark"
            onClick={() => onNavigate('/')}
            aria-label="Back to FreeShare landing page"
            title="Back to FreeShare"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="auth-panel__copy">
            <span className="auth-panel__eyebrow">You can easily</span>
            <h2>
              Share what you don’t need and discover what your neighbours have
            </h2>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="auth-form-wrap">
          <div className="auth-form-inner">
            <div className="auth-form__brand-mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8"
                  stroke="#244B3A"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h1 className="auth-form__title">
              {isSignup ? 'Create an account' : 'Welcome back'}
            </h1>
            <p className="auth-form__subtitle">
              {isSignup
                ? 'Join your neighbourhood, campus, or workplace circle and keep good things moving.'
                : 'Sign in to check your shared items, messages, and karma points.'}
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {isSignup ? (
                <div className="auth-field">
                  <label htmlFor="auth-name">Full name</label>
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="Alex Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              ) : null}

              <div className="auth-field">
                <label htmlFor="auth-email">Your email</label>
                <input
                  id="auth-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">Password</label>
                <div className="auth-password-wrap">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" className="auth-submit-btn">
                {isSignup ? 'Get Started' : 'Sign in'}
              </button>
            </form>

            <div className="auth-divider">
              <span>or continue with</span>
            </div>

            <div className="auth-socials">
              <button
                type="button"
                className="auth-social-btn"
                onClick={() => onNavigate('/home')}
                aria-label="Continue with Apple"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.36 12.7c-.02-2.06 1.68-3.05 1.76-3.1-0.96-1.4-2.45-1.59-2.98-1.61-1.27-.13-2.48.75-3.12.75-.64 0-1.64-.73-2.69-.71-1.39.02-2.67.81-3.38 2.05-1.44 2.5-.37 6.2 1.03 8.23.69 1 1.5 2.11 2.58 2.07 1.03-.04 1.42-.67 2.67-.67 1.24 0 1.6.67 2.69.65 1.11-.02 1.82-1.01 2.5-2.01.79-1.15 1.11-2.27 1.13-2.33-.02-.01-2.17-.83-2.19-3.32Z" />
                  <path d="M14.3 6.66c.57-.69.95-1.65.85-2.61-.82.03-1.82.55-2.4 1.24-.52.61-.98 1.59-.86 2.53.92.07 1.85-.47 2.41-1.16Z" />
                </svg>
              </button>
              <button
                type="button"
                className="auth-social-btn"
                onClick={() => onNavigate('/home')}
                aria-label="Continue with Google"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" />
                  <path fill="#FBBC05" d="M5.84 14.09a6.97 6.97 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
                </svg>
              </button>
              <button
                type="button"
                className="auth-social-btn"
                onClick={() => onNavigate('/home')}
                aria-label="Continue with Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                </svg>
              </button>
            </div>

            <p className="auth-switch">
              {isSignup ? 'Already have an account? ' : 'Don’t have an account? '}
              <a
                href={isSignup ? '/login' : '/signup'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(isSignup ? '/login' : '/signup');
                }}
              >
                {isSignup ? 'Sign in' : 'Sign up'}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
