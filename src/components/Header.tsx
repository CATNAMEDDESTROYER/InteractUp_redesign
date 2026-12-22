import {Menu, Moon, Sun, X} from 'lucide-react';
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {LOGO_URL} from '../data/interactUpData';
import type {AppRoute} from '../hooks/useHashRoute';
import type {ThemeMode} from '../hooks/useTheme';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  /** Optional pinned button shown on the right side of the sticky back-arrow bar (e.g. Immersion's Request Tailored Proposal). */
  pinnedRightAction?: ReactNode;
  /** Override whether the sticky "← Home" bar is shown (e.g. on Not Found views). */
  showBackArrow?: boolean;
}

interface MenuItem {
  label: string;
  route: AppRoute;
  sectionId?: string;
}

interface MenuGroup {
  label: string;
  items: readonly MenuItem[];
}

const MENU_GROUPS: readonly MenuGroup[] = [
  {
    label: 'Explore',
    items: [
      {label: 'Home', route: '/'},
      {label: 'Programmes', route: '/programmes'},
      {label: 'Immersion', route: '/immersion'},
    ],
  },
  {
    label: 'Practise',
    items: [
      {label: 'Speaker Booth', route: '/'},
      {label: 'Streak Simulator', route: '/tools', sectionId: 'streak-heading'},
      {
        label: 'Circle Finder',
        route: '/tools',
        sectionId: 'circle-finder-heading',
      },
      {
        label: 'LinkedIn Builder',
        route: '/tools',
        sectionId: 'linkedin-builder-heading',
      },
    ],
  },
  {
    label: 'Community',
    items: [
      {label: 'Announcements', route: '/announcements'},
      {label: 'Gallery', route: '/community', sectionId: 'gallery-heading'},
      {
        label: 'National Committee',
        route: '/community',
        sectionId: 'committee-heading',
      },
    ],
  },
  {
    label: 'Build and Learn',
    items: [
      {label: 'Startup Launchpad', route: '/startup-launchpad'},
      {label: 'Mind Nutrients', route: '/mind-nutrients'},
    ],
  },
  {
    label: 'Partner',
    items: [
      {label: 'Colleges', route: '/live-projects', sectionId: 'colleges'},
      {
        label: 'Live Projects',
        route: '/live-projects',
        sectionId: 'tracks-overview-heading',
      },
    ],
  },
];

export function Header({
  route,
  onNavigate,
  theme,
  onToggleTheme,
  pinnedRightAction,
  showBackArrow,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [menuOpen]);

  const handleSelectItem = (item: MenuItem) => {
    setMenuOpen(false);
    onNavigate(item.route, item.sectionId);
  };

  const isItemActive = (item: MenuItem) => {
    if (item.sectionId) {
      return false;
    }
    return route === item.route;
  };

  return (
    <>
      <header
        ref={headerRef}
        className="relative z-30 w-full border-b border-[#23155B]/12 bg-[#F7F5FC]/95 text-[#23155B] dark:border-white/10 dark:bg-[#140B38]/95 dark:text-white print:hidden"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-6 sm:px-8">
          <a
            href="#/"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              onNavigate('/');
            }}
            className="font-display inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[18px] font-bold tracking-tight whitespace-nowrap text-[#23155B] transition-opacity duration-150 hover:opacity-80 focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:text-white sm:text-xl"
          >
            <img
              src={LOGO_URL}
              alt="InteractUp logo"
              className="h-8 w-8 shrink-0 rounded-md bg-white object-contain p-0.5 ring-1 ring-[#23155B]/10"
            />
            <span>InteractUp</span>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#23155B]/15 text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/20 dark:text-white dark:hover:border-[#FFB000]"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="site-nav-menu"
              aria-label={
                menuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#23155B]/15 px-3.5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/20 dark:text-white dark:hover:border-[#FFB000]"
            >
              {menuOpen ? (
                <X className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="site-nav-menu"
            aria-label="Site navigation"
            className="border-t border-[#23155B]/12 bg-[#F7F5FC] shadow-xl dark:border-white/10 dark:bg-[#140B38]"
          >
            <div className="mx-auto max-w-6xl px-4 py-5 sm:px-8 sm:py-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {MENU_GROUPS.map((group) => (
                  <div key={group.label} className="space-y-2">
                    <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                      {group.label}
                    </p>
                    <ul className="space-y-1">
                      {group.items.map((item) => {
                        const active = isItemActive(item);
                        return (
                          <li key={`${group.label}-${item.label}`}>
                            <a
                              href={`#${item.route}`}
                              aria-current={active ? 'page' : undefined}
                              onClick={(event) => {
                                event.preventDefault();
                                handleSelectItem(item);
                              }}
                              className={`flex min-h-[44px] items-center rounded-xl px-3 text-[15px] transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] ${
                                active
                                  ? 'bg-[#FFB000] font-bold text-[#23155B]'
                                  : 'text-[#23155B] hover:bg-[#23155B]/8 dark:text-[#E8E2FA] dark:hover:bg-white/10'
                              }`}
                            >
                              {item.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </nav>
        )}
      </header>

      {(showBackArrow ?? route !== '/') && (
        <div className="sticky top-0 z-20 w-full border-b border-[#23155B]/12 bg-[#F7F5FC] dark:border-white/10 dark:bg-[#140B38] print:hidden">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-1.5 sm:px-8">
            <a
              href="#/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
              }}
              aria-label="Back to Home"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-[#23155B]/20 bg-white px-3.5 text-sm font-bold whitespace-nowrap text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:bg-[#1E124F] dark:text-white dark:hover:border-[#FFB000]"
            >
              <span aria-hidden="true">←</span>
              <span>Home</span>
            </a>

            {pinnedRightAction}
          </div>
        </div>
      )}
    </>
  );
}
