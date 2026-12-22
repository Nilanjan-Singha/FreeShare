import type { AppTab } from '../../data/homeContent';

interface AppDockProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenShare: () => void;
  isFeedPage?: boolean;
}

export function AppDock({
  activeTab,
  onSelectTab,
  onOpenShare,
  isFeedPage = false,
}: AppDockProps) {
  return (
    <nav className="app-dock" aria-label="App navigation">
      <button
        type="button"
        className={`app-dock__btn ${activeTab === 'home' ? 'app-dock__btn--active' : ''}`}
        onClick={() => onSelectTab('home')}
        aria-current={activeTab === 'home' ? 'page' : undefined}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
        </svg>
        <span>Home</span>
      </button>

      <button
        type="button"
        className={`app-dock__btn ${activeTab === 'chat' ? 'app-dock__btn--active' : ''}`}
        onClick={() => onSelectTab('chat')}
        aria-current={activeTab === 'chat' ? 'page' : undefined}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span>Chat</span>
      </button>

      <button
        type="button"
        className="app-dock__btn app-dock__btn--share"
        onClick={onOpenShare}
        aria-label={isFeedPage ? 'Create a post' : 'Share an item'}
      >
        {isFeedPage ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        )}
        <span>{isFeedPage ? 'Post' : 'Share'}</span>
      </button>

      <button
        type="button"
        className={`app-dock__btn ${activeTab === 'community' ? 'app-dock__btn--active' : ''}`}
        onClick={() => onSelectTab('community')}
        aria-current={activeTab === 'community' ? 'page' : undefined}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        <span>Community</span>
      </button>

      <button
        type="button"
        className={`app-dock__btn ${activeTab === 'profile' ? 'app-dock__btn--active' : ''}`}
        onClick={() => onSelectTab('profile')}
        aria-current={activeTab === 'profile' ? 'page' : undefined}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
        </svg>
        <span>Profile</span>
      </button>
    </nav>
  );
}
