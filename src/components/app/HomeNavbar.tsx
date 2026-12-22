interface HomeNavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNavigate: (path: string) => void;
  onOpenShare: () => void;
  showSearch: boolean;
  feedActive: boolean;
  leaderboardActive: boolean;
  notificationsActive: boolean;
  settingsActive: boolean;
  unreadNotifications: number;
}

export function HomeNavbar({
  searchQuery,
  onSearchChange,
  onNavigate,
  onOpenShare,
  showSearch,
  feedActive,
  leaderboardActive,
  notificationsActive,
  settingsActive,
  unreadNotifications,
}: HomeNavbarProps) {
  return (
    <header className="app-nav">
      <div className={`app-nav__inner ${showSearch ? '' : 'app-nav__inner--compact'}`}>
        <button
          type="button"
          className="app-nav__brand"
          onClick={() => onNavigate('/home')}
          title="FreeShare home"
        >
          FreeShare
        </button>

        {showSearch ? (
          <label className="app-nav__search" aria-label="Search shared items">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6B6B72"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search books, furniture, cycles…"
            />
          </label>
        ) : null}

        <div className="app-nav__location">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#244B3A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Indiranagar · 3 km
        </div>

        <div className="app-nav__actions">
          <button
            type="button"
            className={`app-nav__icon-btn ${feedActive ? 'app-nav__icon-btn--active' : ''}`}
            onClick={() => onNavigate('/feed')}
            aria-label="Community feed"
            title="Feed"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M7 8h10M7 12h10M7 16h6" />
            </svg>
          </button>

          <button
            type="button"
            className={`app-nav__icon-btn ${leaderboardActive ? 'app-nav__icon-btn--active' : ''}`}
            onClick={() => onNavigate('/leaderboard')}
            aria-label="Global leaderboard"
            title="Leaderboard"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
          </button>

          <button
            type="button"
            className={`app-nav__icon-btn ${notificationsActive ? 'app-nav__icon-btn--active' : ''}`}
            onClick={() => onNavigate('/notifications')}
            aria-label="Notifications"
            title="Notifications"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            {unreadNotifications > 0 ? (
              <span className="app-nav__notif-dot" />
            ) : null}
          </button>

          <button
            type="button"
            className={`app-nav__icon-btn ${settingsActive ? 'app-nav__icon-btn--active' : ''}`}
            onClick={() => onNavigate('/settings')}
            aria-label="Settings"
            title="Settings"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1Z" />
            </svg>
          </button>

          <button
            type="button"
            className="fs-btn app-nav__share-btn"
            onClick={onOpenShare}
          >
            {feedActive ? '+ Post' : '+ Share item'}
          </button>
        </div>
      </div>
    </header>
  );
}
