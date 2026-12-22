import {useCallback, useEffect, useState} from 'react';

export type AppRoute =
  | '/'
  | '/programmes'
  | '/live-projects'
  | '/immersion'
  | '/tools'
  | '/community'
  | '/announcements'
  | '/startup-launchpad'
  | '/mind-nutrients'
  | '/demo/member'
  | '/demo/admin';

const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/programmes',
  '/live-projects',
  '/immersion',
  '/tools',
  '/community',
  '/announcements',
  '/startup-launchpad',
  '/mind-nutrients',
  '/demo/member',
  '/demo/admin',
];

interface ParsedRoute {
  route: AppRoute;
  isNotFound: boolean;
  rawPath: string;
}

function parseHashRoute(): ParsedRoute {
  if (typeof window === 'undefined') {
    return {route: '/', isNotFound: false, rawPath: '/'};
  }
  const raw = window.location.hash.replace(/^#/, '').split('?')[0].trim();
  if (!raw || raw === '/') {
    return {route: '/', isNotFound: false, rawPath: '/'};
  }
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  const trimmed = normalized.length > 1 ? normalized.replace(/\/+$/, '') : normalized;
  if ((VALID_ROUTES as readonly string[]).includes(trimmed)) {
    return {route: trimmed as AppRoute, isNotFound: false, rawPath: trimmed};
  }
  return {route: '/', isNotFound: true, rawPath: trimmed};
}

export function useHashRoute() {
  const [parsed, setParsed] = useState<ParsedRoute>(parseHashRoute);

  useEffect(() => {
    const handleHashChange = () => {
      setParsed(parseHashRoute());
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetHash = nextRoute === '/' ? '#/' : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
    setParsed({route: nextRoute, isNotFound: false, rawPath: nextRoute});
  }, []);

  return {
    route: parsed.route,
    isNotFound: parsed.isNotFound,
    rawPath: parsed.rawPath,
    navigate,
  };
}
