/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Suspense, lazy, useEffect, useRef, useState} from 'react';
import {AnnouncementsSection} from './components/AnnouncementsSection';
import {FloatingStageObjects} from './components/FloatingStageObjects';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HomeStagePage} from './components/HomeStagePage';
import {MindNutrientsSection} from './components/MindNutrientsSection';
import {StartupLaunchpadSection} from './components/StartupLaunchpadSection';
import {useHashRoute, type AppRoute} from './hooks/useHashRoute';
import {useTheme} from './hooks/useTheme';

const ProgrammesPage = lazy(() =>
  import('./components/ProgrammesPage').then((m) => ({
    default: m.ProgrammesPage,
  })),
);
const LiveProjectsCollegesPage = lazy(() =>
  import('./components/LiveProjectsCollegesPage').then((m) => ({
    default: m.LiveProjectsCollegesPage,
  })),
);
const ImmersionPage = lazy(() =>
  import('./components/ImmersionPage').then((m) => ({
    default: m.ImmersionPage,
  })),
);
const ToolsPage = lazy(() =>
  import('./components/ToolsPage').then((m) => ({default: m.ToolsPage})),
);
const CommunityPage = lazy(() =>
  import('./components/CommunityPage').then((m) => ({
    default: m.CommunityPage,
  })),
);
const DemoPortalPage = lazy(() =>
  import('./components/DemoPortalPage').then((m) => ({
    default: m.DemoPortalPage,
  })),
);

const PAGE_FLOATING_ROUTES: ReadonlySet<AppRoute> = new Set([
  '/programmes',
  '/immersion',
  '/community',
]);

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    title: 'InteractUp — Accelerating Potential',
    description:
      'Your first 30 seconds start here. Practise speaking on a surprise topic with InteractUp, a free public-speaking, debate, and leadership community for students and young professionals in India.',
  },
  '/programmes': {
    title: 'Programmes & Work Promise — InteractUp',
    description:
      'Explore all 13 InteractUp initiatives, active competitions, Work Promise pathways, and FAQs for students and young professionals.',
  },
  '/live-projects': {
    title: 'Live Projects & Colleges — InteractUp',
    description:
      'Partner with InteractUp for campus chapters, printable college proposals, and pan-India live project tracks across 6 disciplines.',
  },
  '/immersion': {
    title: 'New Delhi University Immersion Program — InteractUp',
    description:
      'A 2–7 day experiential learning immersion in New Delhi for cohorts of 20–200 students with workshops, market challenges, mind games, and budget estimator.',
  },
  '/tools': {
    title: 'Interactive Tools — InteractUp',
    description:
      'Try the local Certificate Streak Simulator, LinkedIn Portfolio Builder, and Circle Finder quiz.',
  },
  '/community': {
    title: 'Community Hub & National Core Committee — InteractUp',
    description:
      'Browse the Live Experience Gallery, announcements, National Core Committee directory and 3D orbit view, Startup Launchpad, Mind Nutrients, and application portal.',
  },
  '/announcements': {
    title: 'Announcements & Newsletters — InteractUp',
    description:
      'Community updates, workshop slot announcements, and archived newsletters from InteractUp.',
  },
  '/startup-launchpad': {
    title: 'Startup Launchpad — InteractUp',
    description:
      'Pitch startup ideas, discover ecosystem events, and connect with mentors and founders through InteractUp.',
  },
  '/mind-nutrients': {
    title: 'Mind Nutrients — InteractUp',
    description:
      'Mental well-being support, peer check-ins, and safe conversations across the InteractUp community.',
  },
  '/demo/member': {
    title: 'Member Workspace Demo — InteractUp',
    description:
      'Local-only demo workspace with sample InteractUp tasks, peer ratings, career vault, and offer requests.',
  },
  '/demo/admin': {
    title: 'Admin Console Demo — InteractUp',
    description:
      'Local-only demo console with fictional sample members, tasks, recognition logs, and warnings.',
  },
};

const NOT_FOUND_META: RouteMeta = {
  title: 'Page not found — InteractUp',
  description:
    'The page you tried to open could not be found on InteractUp. Return home to explore the Speaker Booth, programmes, and community hub.',
};

function setMetaTag(selector: string, attribute: string, value: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export default function App() {
  const {route, isNotFound, rawPath, navigate} = useHashRoute();
  const {theme, toggleTheme} = useTheme();
  const [stageResetSignal, setStageResetSignal] = useState(0);
  const [immersionProposalOpen, setImmersionProposalOpen] = useState(false);
  const [communityLightboxOpen, setCommunityLightboxOpen] = useState(false);
  const pendingSectionRef = useRef<string | null>(null);
  const isInitialMountRef = useRef(true);

  // Track tab visibility globally so all CSS animations pause in background tabs
  useEffect(() => {
    const syncVisibility = () => {
      document.documentElement.dataset.tabHidden = document.hidden
        ? 'true'
        : 'false';
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  // Sync per-route title, description, and social preview metadata
  useEffect(() => {
    const meta = isNotFound ? NOT_FOUND_META : ROUTE_META[route];
    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
  }, [route, isNotFound]);

  // Reset modal flags when leaving their routes
  useEffect(() => {
    if (route !== '/immersion' || isNotFound) {
      setImmersionProposalOpen(false);
    }
    if (route !== '/community' || isNotFound) {
      setCommunityLightboxOpen(false);
    }
  }, [route, isNotFound]);

  // Scroll to top and move keyboard focus to the page h1 on route transitions
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }
    const targetSection = pendingSectionRef.current;
    pendingSectionRef.current = null;
    if (targetSection) {
      const scrollTimer = window.setTimeout(() => {
        document
          .getElementById(targetSection)
          ?.scrollIntoView({behavior: 'smooth'});
      }, 150);
      return () => window.clearTimeout(scrollTimer);
    }

    window.scrollTo({top: 0, behavior: 'auto'});
    const focusTimer = window.setTimeout(() => {
      const mainContainer = document.getElementById('main-content');
      const heading = mainContainer?.querySelector('h1');
      if (heading instanceof HTMLElement) {
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1');
        }
        heading.focus({preventScroll: true});
      }
    }, 60);
    return () => window.clearTimeout(focusTimer);
  }, [route, isNotFound, rawPath]);

  const handleNavigate = (nextRoute: AppRoute, sectionId?: string) => {
    if (nextRoute === '/' && route === '/' && !isNotFound) {
      setStageResetSignal((prev) => prev + 1);
    }
    if (sectionId) {
      pendingSectionRef.current = sectionId;
      if (nextRoute === route && !isNotFound) {
        pendingSectionRef.current = null;
        document
          .getElementById(sectionId)
          ?.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    navigate(nextRoute);
  };

  const pinnedImmersionAction =
    !isNotFound && route === '/immersion' && !immersionProposalOpen ? (
      <button
        type="button"
        onClick={() => setImmersionProposalOpen(true)}
        className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-3.5 text-xs font-bold whitespace-nowrap text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] sm:px-5 sm:text-sm"
      >
        Request Tailored Proposal
      </button>
    ) : undefined;

  const routeFallback = (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[50dvh] w-full max-w-6xl items-center justify-center px-5 py-16 text-sm font-bold text-[#3B2E70] dark:text-[#E8E2FA]"
    >
      Loading page…
    </div>
  );

  return (
    <div
      id="top"
      className="relative isolate flex min-h-dvh w-full flex-col bg-[#F7F5FC] text-[#23155B] dark:bg-[#140B38] dark:text-white print:bg-white print:text-[#23155B]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#FFB000] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#23155B] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <FloatingStageObjects
        variant="page"
        hidden={
          isNotFound ||
          immersionProposalOpen ||
          communityLightboxOpen ||
          !PAGE_FLOATING_ROUTES.has(route)
        }
      />

      <Header
        route={route}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        pinnedRightAction={pinnedImmersionAction}
        showBackArrow={route !== '/' || isNotFound}
      />

      <div
        id="main-content"
        tabIndex={-1}
        className="relative z-10 flex-1 focus:outline-none"
      >
        {isNotFound ? (
          <main className="mx-auto flex min-h-[60dvh] w-full max-w-2xl flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
            <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
              Page not found
            </p>
            <h1 className="font-display mt-3 text-[clamp(2rem,5vw,3rem)] font-bold leading-tight tracking-tight [text-wrap:balance] focus:outline-none">
              We couldn&apos;t find that page
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#3B2E70] break-all dark:text-[#E8E2FA]">
              No page matches{' '}
              <span className="font-bold text-[#23155B] dark:text-white">
                {rawPath}
              </span>
              . It may have moved or been mistyped.
            </p>
            <button
              type="button"
              onClick={() => handleNavigate('/')}
              className="mt-8 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-7 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
            >
              Go to Home
            </button>
          </main>
        ) : (
          <Suspense fallback={routeFallback}>
            {route === '/' && (
              <HomeStagePage
                onNavigate={handleNavigate}
                resetSignal={stageResetSignal}
              />
            )}
            {route === '/programmes' && <ProgrammesPage />}
            {route === '/live-projects' && (
              <LiveProjectsCollegesPage onNavigate={handleNavigate} />
            )}
            {route === '/immersion' && (
              <ImmersionPage
                proposalModalOpen={immersionProposalOpen}
                onProposalModalOpenChange={setImmersionProposalOpen}
              />
            )}
            {route === '/tools' && <ToolsPage onNavigate={handleNavigate} />}
            {route === '/community' && (
              <CommunityPage
                onLightboxOpenChange={setCommunityLightboxOpen}
              />
            )}
            {route === '/announcements' && (
              <main>
                <AnnouncementsSection headingLevel="h1" />
              </main>
            )}
            {route === '/startup-launchpad' && (
              <main>
                <StartupLaunchpadSection headingLevel="h1" />
              </main>
            )}
            {route === '/mind-nutrients' && (
              <main>
                <MindNutrientsSection headingLevel="h1" />
              </main>
            )}
            {route === '/demo/member' && (
              <DemoPortalPage mode="member" onNavigate={handleNavigate} />
            )}
            {route === '/demo/admin' && (
              <DemoPortalPage mode="admin" onNavigate={handleNavigate} />
            )}
          </Suspense>
        )}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
