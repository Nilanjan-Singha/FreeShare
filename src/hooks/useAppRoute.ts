import { useCallback, useEffect, useState } from 'react';
import type { HomeCategoryId } from '../data/homeContent';

export type AppRoute =
  | { page: 'landing' }
  | { page: 'login' }
  | { page: 'signup' }
  | { page: 'home' }
  | { page: 'category'; categoryId: Exclude<HomeCategoryId, 'all'> }
  | { page: 'chat' }
  | { page: 'community' }
  | { page: 'community-tab'; tab: 'browse' | 'mine' | 'invite' }
  | { page: 'community-detail'; communityId: string }
  | { page: 'profile' }
  | { page: 'profile-sub'; sub: 'badges' | 'listings' | 'requests' | 'karma' | 'communities' }
  | { page: 'notifications' }
  | { page: 'feed' }
  | { page: 'leaderboard' }
  | { page: 'settings' };

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return { page: 'landing' };
  if (clean === '/login') return { page: 'login' };
  if (clean === '/signup') return { page: 'signup' };
  if (clean === '/home') return { page: 'home' };
  if (clean.startsWith('/category/')) {
    const id = clean.slice('/category/'.length) as Exclude<HomeCategoryId, 'all'>;
    if (id) return { page: 'category', categoryId: id };
  }
  if (clean === '/chat') return { page: 'chat' };
  if (clean === '/community') return { page: 'community' };
  if (clean === '/community/mine') return { page: 'community-tab', tab: 'mine' };
  if (clean === '/community/invite') return { page: 'community-tab', tab: 'invite' };
  if (clean.startsWith('/community/')) {
    const id = clean.slice('/community/'.length);
    if (id) return { page: 'community-detail', communityId: id };
  }
  if (clean === '/profile') return { page: 'profile' };
  if (clean === '/profile/badges') return { page: 'profile-sub', sub: 'badges' };
  if (clean === '/profile/listings') return { page: 'profile-sub', sub: 'listings' };
  if (clean === '/profile/requests') return { page: 'profile-sub', sub: 'requests' };
  if (clean === '/profile/karma') return { page: 'profile-sub', sub: 'karma' };
  if (clean === '/profile/communities') return { page: 'profile-sub', sub: 'communities' };
  if (clean === '/notifications') return { page: 'notifications' };
  if (clean === '/feed') return { page: 'feed' };
  if (clean === '/leaderboard') return { page: 'leaderboard' };
  if (clean === '/settings') return { page: 'settings' };

  return { page: 'home' };
}

export function useAppRoute() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (window.location.hash === '#home') {
      window.history.replaceState(null, '', '/home');
      return { page: 'home' };
    }
    return parseRoute(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setRoute(parseRoute(path));
    window.scrollTo({ top: 0 });
  }, []);

  return { route, navigate };
}
