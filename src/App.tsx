import { useEffect } from 'react';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';
import { useAppRoute } from './hooks/useAppRoute';

export function App() {
  const { route, navigate } = useAppRoute();

  useEffect(() => {
    const titles: Record<string, string> = {
      landing: 'FreeShare — Someone’s unused, someone else’s useful',
      login: 'Sign in · FreeShare',
      signup: 'Create an account · FreeShare',
      home: 'Home · FreeShare',
      category: 'Category · FreeShare',
      chat: 'Messages · FreeShare',
      community: 'Communities · FreeShare',
      'community-tab': 'Communities · FreeShare',
      'community-detail': 'Community · FreeShare',
      profile: 'Profile · FreeShare',
      'profile-sub': 'Profile · FreeShare',
      feed: 'Feed · FreeShare',
      leaderboard: 'Leaderboard · FreeShare',
      notifications: 'Notifications · FreeShare',
      settings: 'Settings · FreeShare',
    };
    document.title = titles[route.page] ?? 'FreeShare';
  }, [route.page]);

  if (route.page === 'landing') {
    return <LandingPage onEnterApp={() => navigate('/signup')} />;
  }

  if (route.page === 'login' || route.page === 'signup') {
    return (
      <div key={route.page} className="fs-page-fade">
        <AuthPage mode={route.page} onNavigate={navigate} />
      </div>
    );
  }

  return <HomePage route={route} onNavigate={navigate} />;
}

export default App;
