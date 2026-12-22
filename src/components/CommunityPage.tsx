import {ArrowUpRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from 'react';
import {AnnouncementsSection} from './AnnouncementsSection';
import {MindNutrientsSection} from './MindNutrientsSection';
import {QuickApplyModal} from './QuickApplyModal';
import {StartupLaunchpadSection} from './StartupLaunchpadSection';

const CommitteeOrbitView = lazy(() => import('./CommitteeOrbitView'));
import {buildWhatsAppEnquiryUrl} from '../data/interactUpData';
import {
  APPLICATION_PORTAL_FORMS,
  COMMITTEE_BENEFITS,
  COMMITTEE_TENURE,
  CORE_COMMITTEE_MEMBERS,
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  GOODWILL_PILLARS,
  IMPACT_METRICS,
  LANDMARK_MILESTONES,
  TESTIMONIALS,
  VOLUNTEER_WHATSAPP_MESSAGE,
  type CommitteeMember,
  type GalleryCategory,
  type GalleryPhotoItem,
} from '../data/siteContent';
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion';
import {loadStoredJson, saveStoredJson} from '../utils/storage';

type SlideDirection = 'next' | 'prev';

interface CarouselTransition {
  fromIndex: number;
  toIndex: number;
  direction: SlideDirection;
}

const SLIDE_DURATION_MS = 450;
const REDUCED_FADE_MS = 150;
const SWIPE_THRESHOLD_PX = 40;

const GALLERY_FILTER_KEY = 'interactup:gallery-filter';

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function readInitialGalleryFilter(): GalleryCategory {
  const saved = loadStoredJson<unknown>(GALLERY_FILTER_KEY);
  if (
    typeof saved === 'string' &&
    (GALLERY_FILTERS as readonly string[]).includes(saved)
  ) {
    return saved as GalleryCategory;
  }
  return 'All Archive';
}

interface CommunityPageProps {
  onLightboxOpenChange?: (open: boolean) => void;
}

export function CommunityPage({onLightboxOpenChange}: CommunityPageProps = {}) {
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>(
    readInitialGalleryFilter,
  );
  const [lightboxItem, setLightboxItem] = useState<GalleryPhotoItem | null>(
    null,
  );
  const [committeeView, setCommitteeView] = useState<'carousel' | 'list' | 'orbit'>('carousel');
  const [orbitIndex, setOrbitIndex] = useState(0);
  const [carouselTransition, setCarouselTransition] =
    useState<CarouselTransition | null>(null);
  const [isCommitteeAnimating, setIsCommitteeAnimating] = useState(false);
  const isAnimatingRef = useRef(false);
  const animationTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{x: number; y: number} | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    saveStoredJson(GALLERY_FILTER_KEY, galleryFilter);
  }, [galleryFilter]);

  useEffect(() => {
    return () => {
      if (animationTimerRef.current !== null) {
        window.clearTimeout(animationTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    onLightboxOpenChange?.(lightboxItem !== null);
    return () => {
      onLightboxOpenChange?.(false);
    };
  }, [lightboxItem, onLightboxOpenChange]);

  const handleCloseLightbox = () => {
    setLightboxItem(null);
  };

  const visibleGallery = useMemo(() => {
    if (galleryFilter === 'All Archive') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  const totalMembers = CORE_COMMITTEE_MEMBERS.length;

  useEffect(() => {
    if (totalMembers <= 1) {
      return;
    }
    const indicesToPreload = [
      (orbitIndex + 1) % totalMembers,
      (orbitIndex - 1 + totalMembers) % totalMembers,
    ];
    indicesToPreload.forEach((index) => {
      const member = CORE_COMMITTEE_MEMBERS[index];
      if (!member.photoIsFallback && member.photo) {
        const img = new Image();
        img.decoding = 'async';
        img.src = member.photo;
      }
    });
  }, [orbitIndex, totalMembers]);

  const clearAnimationState = useCallback(() => {
    if (animationTimerRef.current !== null) {
      window.clearTimeout(animationTimerRef.current);
      animationTimerRef.current = null;
    }
    isAnimatingRef.current = false;
    setIsCommitteeAnimating(false);
    setCarouselTransition(null);
  }, []);

  const handleSwitchCommitteeView = useCallback(
    (nextView: 'carousel' | 'list' | 'orbit') => {
      clearAnimationState();
      setCommitteeView(nextView);
    },
    [clearAnimationState],
  );

  const stepCommittee = useCallback(
    (direction: SlideDirection) => {
      if (isAnimatingRef.current || totalMembers <= 1) {
        return;
      }
      const delta = direction === 'next' ? 1 : -1;
      const nextIndex = (orbitIndex + delta + totalMembers) % totalMembers;
      const durationMs = prefersReducedMotion
        ? REDUCED_FADE_MS
        : SLIDE_DURATION_MS;

      isAnimatingRef.current = true;
      setIsCommitteeAnimating(true);
      setCarouselTransition({
        fromIndex: orbitIndex,
        toIndex: nextIndex,
        direction,
      });
      setOrbitIndex(nextIndex);

      if (animationTimerRef.current !== null) {
        window.clearTimeout(animationTimerRef.current);
      }
      animationTimerRef.current = window.setTimeout(() => {
        animationTimerRef.current = null;
        isAnimatingRef.current = false;
        setIsCommitteeAnimating(false);
        setCarouselTransition(null);
      }, durationMs);
    },
    [orbitIndex, prefersReducedMotion, totalMembers],
  );

  const handlePrevOrbit = useCallback(() => {
    stepCommittee('prev');
  }, [stepCommittee]);

  const handleNextOrbit = useCallback(() => {
    stepCommittee('next');
  }, [stepCommittee]);

  const handleCarouselTouchStart = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      const touch = event.touches[0];
      if (!touch) {
        return;
      }
      touchStartRef.current = {x: touch.clientX, y: touch.clientY};
    },
    [],
  );

  const handleCarouselTouchEnd = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      const touch = event.changedTouches[0];
      if (!start || !touch) {
        return;
      }
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
        stepCommittee(dx < 0 ? 'next' : 'prev');
      }
    },
    [stepCommittee],
  );

  const handleCarouselTouchCancel = useCallback(() => {
    touchStartRef.current = null;
  }, []);

  const renderCarouselMemberCard = (member: CommitteeMember) => (
    <div className="hover-box flex h-full min-h-[372px] flex-col items-center justify-between rounded-2xl border border-[#23155B]/15 bg-white p-6 text-center dark:border-white/15 dark:bg-[#1E124F]">
      <div className="flex min-h-[2.75rem] w-full items-center justify-center">
        <span className="inline-flex max-w-full items-center justify-center rounded-full border border-[#FFB000]/50 bg-[#FFB000]/15 px-3 py-1 text-xs font-bold leading-snug text-[#7D5600] dark:bg-[#FFB000]/18 dark:text-[#FFB000]">
          {member.traits}
        </span>
      </div>

      <div className="mx-auto mt-3 h-44 w-44 shrink-0 overflow-hidden rounded-2xl bg-[#EFEBF9] dark:bg-[#140B38]">
        {member.photoIsFallback ? (
          <div
            aria-hidden="true"
            className="font-display flex h-full w-full items-center justify-center bg-[#23155B] text-4xl font-bold tracking-wide text-[#FFB000] dark:bg-[#FFB000] dark:text-[#23155B]"
          >
            {getInitials(member.name)}
          </div>
        ) : (
          <img
            src={member.photo}
            alt={member.name}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <div className="mt-4 flex min-h-[5.25rem] w-full flex-col justify-start">
        <h3 className="font-display text-2xl font-bold leading-snug text-[#23155B] dark:text-white">
          {member.name}
        </h3>
        <p className="mt-1 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
          {member.role}
        </p>
      </div>
    </div>
  );

  const volunteerUrl = buildWhatsAppEnquiryUrl(VOLUNTEER_WHATSAPP_MESSAGE);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white">
      <header className="max-w-2xl">
        <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
          Community
        </p>
        <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
          Stories, people &amp; community hub
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
          Browse the live experience gallery, announcements, Core Committee (
          {COMMITTEE_TENURE}), Startup Launchpad, Mind Nutrients, application
          forms, and Impact &amp; Brand report.
        </p>
      </header>

      {/* Gallery */}
      <section
        aria-labelledby="gallery-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            Community Live Archive
          </p>
          <h2
            id="gallery-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            The Live Experience Gallery
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Real-life glimpses of our masterclasses, debate battles, and offline
            networking chapters.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter gallery"
        >
          {GALLERY_FILTERS.map((filter) => {
            const active = galleryFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setGalleryFilter(filter)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-sm whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'border-[#FFB000] bg-[#FFB000] font-bold text-[#23155B]'
                    : 'border-[#23155B]/20 bg-white text-[#23155B] hover:border-[#FFB000] dark:border-white/20 dark:bg-[#1E124F] dark:text-[#E8E2FA]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGallery.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(item);
                }}
                className="hover-box flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#23155B]/15 bg-white text-left dark:border-white/15 dark:bg-[#1E124F]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEBF9] dark:bg-[#140B38]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-bold text-[#7D5600] dark:text-[#FFB000]">
                    {item.category}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {item.description}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Announcements (shared component matching exact text) */}
      <AnnouncementsSection headingLevel="h2" />

      {/* Core Committee */}
      <section
        id="committee"
        aria-labelledby="committee-heading"
        className="scroll-mt-20 space-y-6 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[#FFB000]/50 bg-[#FFB000]/15 px-3 py-1 text-xs font-bold tracking-wide text-[#7D5600] dark:bg-[#FFB000]/18 dark:text-[#FFB000]">
            LEADERSHIP &amp; GOVERNANCE
          </span>
          <h2
            id="committee-heading"
            className="scroll-mt-20 font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            NATIONAL CORE COMMITTEE MEMBERS
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Recognizing our dedicated student and alumni leadership who steered
            InteractUp across diverse operational tenures.
          </p>
        </div>

        {/* Directory card */}
        <div className="hover-box flex flex-col justify-between gap-5 rounded-2xl border border-[#23155B]/15 bg-white p-6 md:flex-row md:items-center dark:border-white/15 dark:bg-[#1E124F]">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-2xl leading-none" aria-hidden="true">
                🏛️
              </span>
              <span className="inline-flex items-center rounded-full border border-[#FFB000]/50 bg-[#FFB000]/15 px-3 py-1 text-xs font-bold text-[#7D5600] dark:bg-[#FFB000]/18 dark:text-[#FFB000]">
                {COMMITTEE_TENURE}
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
              NATIONAL CORE COMMITTEE DIRECTORY
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              Recognizing dedicated student leadership and alumni who steered
              InteractUp across diverse operational tenures.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('committee-benefits')
                ?.scrollIntoView({behavior: 'smooth'})
            }
            className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
          >
            💎 Benefits of National Core Committee Member →
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap rounded-full border border-[#23155B]/20 p-1 dark:border-white/20"
            role="group"
            aria-label="Core Committee layout"
          >
            <button
              type="button"
              aria-pressed={committeeView === 'carousel'}
              onClick={() => handleSwitchCommitteeView('carousel')}
              className={`min-h-[44px] cursor-pointer rounded-full px-4 text-sm font-bold transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] ${
                committeeView === 'carousel'
                  ? 'bg-[#FFB000] text-[#23155B]'
                  : 'text-[#3B2E70] dark:text-[#E8E2FA]'
              }`}
            >
              Carousel
            </button>
            <button
              type="button"
              aria-pressed={committeeView === 'list'}
              onClick={() => handleSwitchCommitteeView('list')}
              className={`min-h-[44px] cursor-pointer rounded-full px-4 text-sm font-bold transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] ${
                committeeView === 'list'
                  ? 'bg-[#FFB000] text-[#23155B]'
                  : 'text-[#3B2E70] dark:text-[#E8E2FA]'
              }`}
            >
              See All
            </button>
            <button
              type="button"
              aria-pressed={committeeView === 'orbit'}
              onClick={() => handleSwitchCommitteeView('orbit')}
              className={`min-h-[44px] cursor-pointer rounded-full px-4 text-sm font-bold transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] ${
                committeeView === 'orbit'
                  ? 'bg-[#FFB000] text-[#23155B]'
                  : 'text-[#3B2E70] dark:text-[#E8E2FA]'
              }`}
            >
              3D orbit view
            </button>
          </div>
        </div>

        {committeeView === 'carousel' && (() => {
          const activeMember = CORE_COMMITTEE_MEMBERS[orbitIndex];
          const outgoingMember =
            carouselTransition !== null
              ? CORE_COMMITTEE_MEMBERS[carouselTransition.fromIndex]
              : null;
          const incomingClass = carouselTransition
            ? prefersReducedMotion
              ? 'committee-fade-in'
              : carouselTransition.direction === 'next'
                ? 'committee-slide-in-right'
                : 'committee-slide-in-left'
            : '';
          const outgoingClass = carouselTransition
            ? prefersReducedMotion
              ? 'committee-fade-out'
              : carouselTransition.direction === 'next'
                ? 'committee-slide-out-left'
                : 'committee-slide-out-right'
            : '';

          return (
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Core Committee members"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'ArrowLeft') {
                  event.preventDefault();
                  handlePrevOrbit();
                } else if (event.key === 'ArrowRight') {
                  event.preventDefault();
                  handleNextOrbit();
                }
              }}
              onTouchStart={handleCarouselTouchStart}
              onTouchEnd={handleCarouselTouchEnd}
              onTouchCancel={handleCarouselTouchCancel}
              className="mx-auto max-w-md space-y-4 rounded-2xl touch-pan-y focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#FFB000]"
            >
              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
              >
                {activeMember.name}, {orbitIndex + 1} of {totalMembers}
              </p>

              <div className="committee-carousel-viewport relative overflow-hidden px-4 sm:px-6">
                <div className="grid grid-cols-1">
                  {outgoingMember && carouselTransition && (
                    <div
                      key={`out-${outgoingMember.name}`}
                      aria-hidden="true"
                      className={`col-start-1 row-start-1 pointer-events-none ${outgoingClass}`}
                    >
                      {renderCarouselMemberCard(outgoingMember)}
                    </div>
                  )}
                  <div
                    key={activeMember.name}
                    className={`col-start-1 row-start-1 ${incomingClass}`}
                  >
                    {renderCarouselMemberCard(activeMember)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevOrbit}
                  aria-disabled={isCommitteeAnimating || undefined}
                  aria-label="Previous committee member"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="min-w-[4.5rem] text-center text-xs font-bold text-[#4B3D80] tabular-nums dark:text-[#D8D1F2]">
                  {orbitIndex + 1} / {totalMembers}
                </span>
                <button
                  type="button"
                  onClick={handleNextOrbit}
                  aria-disabled={isCommitteeAnimating || undefined}
                  aria-label="Next committee member"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })()}

        {committeeView === 'list' && (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_COMMITTEE_MEMBERS.map((member) => (
              <li
                key={member.name}
                className="hover-box flex flex-col items-start gap-3 rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
              >
                <span className="inline-flex max-w-full items-center rounded-full border border-[#FFB000]/45 bg-[#FFB000]/12 px-2.5 py-0.5 text-xs font-bold leading-snug text-[#7D5600] dark:bg-[#FFB000]/18 dark:text-[#FFB000]">
                  {member.traits}
                </span>
                <div className="flex w-full items-center gap-4">
                  {member.photoIsFallback ? (
                    <div
                      aria-hidden="true"
                      className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#23155B] text-xl font-bold tracking-wide text-[#FFB000] dark:bg-[#FFB000] dark:text-[#23155B]"
                    >
                      {getInitials(member.name)}
                    </div>
                  ) : (
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#EFEBF9] dark:bg-[#140B38]">
                      <img
                        src={member.photo}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                      {member.role}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {committeeView === 'orbit' && (
          <Suspense
            fallback={
              <div className="flex h-[340px] items-center justify-center rounded-2xl border border-[#23155B]/15 bg-white text-sm font-bold text-[#3B2E70] sm:h-[380px] dark:border-white/15 dark:bg-[#1E124F] dark:text-[#E8E2FA]">
                Loading 3D orbit view…
              </div>
            }
          >
            <CommitteeOrbitView
              members={CORE_COMMITTEE_MEMBERS}
              orbitIndex={orbitIndex}
              prefersReducedMotion={prefersReducedMotion}
              isAnimating={isCommitteeAnimating}
              onPrev={handlePrevOrbit}
              onNext={handleNextOrbit}
              getInitials={getInitials}
            />
          </Suspense>
        )}

        {/* Core Committee Benefits */}
        <div id="committee-benefits" className="scroll-mt-20 space-y-4 pt-4">
          <h3 className="font-display text-xl font-bold sm:text-2xl">
            Benefits of National Core Committee Member
          </h3>
          <p className="max-w-2xl text-[15px] text-[#3B2E70] dark:text-[#E8E2FA]">
            If you are a member of National Core Committee and are volunteering
            for the NGO, you will get the following benefits.
          </p>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {COMMITTEE_BENEFITS.map((benefit) => (
              <li
                key={benefit.title}
                className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
              >
                <p className="text-xs font-bold text-[#7D5600] dark:text-[#FFB000]">
                  {benefit.kicker}
                </p>
                <h4 className="font-display mt-1 text-lg font-bold leading-snug">
                  {benefit.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {benefit.description}
                </p>
                {benefit.footnote && (
                  <p className="mt-3 text-xs font-bold text-[#4B3D80] dark:text-[#D8D1F2]">
                    {benefit.footnote}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <a
            href={volunteerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#FFB000] px-7 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
          >
            <span>Volunteer for Core Committee on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Board Share & Community Fund — EXACT required wording */}
      <section className="grid grid-cols-1 gap-6 border-t border-[#23155B]/12 pt-12 md:grid-cols-2 dark:border-white/10">
        <div className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Board Share
          </h2>
          <p className="mt-3 text-base text-[#3B2E70] dark:text-[#E8E2FA]">
            Terms to be confirmed by InteractUp
          </p>
        </div>

        <div className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Community Fund
          </h2>
          <p className="mt-3 text-base text-[#3B2E70] dark:text-[#E8E2FA]">
            Terms to be confirmed by InteractUp
          </p>
        </div>
      </section>

      {/* Startup Launchpad & Mind Nutrients (shared components matching exact text) */}
      <StartupLaunchpadSection headingLevel="h2" />
      <MindNutrientsSection headingLevel="h2" />

      {/* Application Portal (all 9 forms) */}
      <section
        aria-labelledby="portal-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <h2
            id="portal-heading"
            className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Application portal
          </h2>
          <p className="mt-2 text-[15px] text-[#3B2E70] dark:text-[#E8E2FA]">
            Official entry forms and WhatsApp links across InteractUp&apos;s
            initiatives.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPLICATION_PORTAL_FORMS.map((form) => (
            <li
              key={form.title}
              className="hover-box flex flex-col justify-between gap-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <div>
                <h3 className="font-display text-lg font-bold leading-snug">
                  {form.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {form.description}
                </p>
              </div>
              <a
                href={form.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 self-start rounded-full border border-[#23155B]/25 px-4 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
              >
                <span>Apply / Open Form</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Impact & Brand Report */}
      <section
        aria-labelledby="impact-report-heading"
        className="space-y-8 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            Institutional Impact &amp; Brand Report
          </p>
          <h2
            id="impact-report-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Where nervous talkers become national leaders.
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            InteractUp was born with a singular mission: to eradicate stage
            anxiety, dismantle transactional networking, and build a peer-led
            sanctuary where college students, young MBAs, and aspiring
            professionals discover the power of their voice.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-4 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <dt className="font-display text-2xl font-bold tabular-nums dark:text-[#FFB000]">
                {metric.value}
              </dt>
              <dd className="mt-1 text-sm font-bold">{metric.label}</dd>
              <dd className="mt-0.5 text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                {metric.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold">
            The Goodwill Pillars of InteractUp
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {GOODWILL_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
              >
                <h4 className="font-display text-lg font-bold">
                  {pillar.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold">
            Landmark Milestones &amp; Hall of Fame
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {LANDMARK_MILESTONES.map((milestone) => (
              <div
                key={milestone.title}
                className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
              >
                <p className="text-xs font-bold text-[#7D5600] dark:text-[#FFB000]">
                  {milestone.kicker}
                </p>
                <h4 className="font-display mt-1 text-lg font-bold leading-snug">
                  {milestone.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {milestone.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold">
            Voices of Transformation
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="hover-box flex flex-col justify-between gap-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
              >
                <blockquote className="text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <p className="font-display text-sm font-bold">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                    {item.role}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <QuickApplyModal
        open={lightboxItem !== null}
        titleId="lightbox-title"
        title={lightboxItem?.title ?? ''}
        onClose={handleCloseLightbox}
      >
        {lightboxItem && (
          <div className="space-y-4">
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[55dvh] w-full rounded-xl bg-[#EFEBF9] object-contain dark:bg-[#140B38]"
            />
            <p className="text-xs font-bold text-[#7D5600] dark:text-[#FFB000]">
              {lightboxItem.category}
            </p>
            <p className="text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              {lightboxItem.description}
            </p>
          </div>
        )}
      </QuickApplyModal>
    </main>
  );
}
