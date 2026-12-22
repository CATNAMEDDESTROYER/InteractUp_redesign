import {ChevronLeft, ChevronRight} from 'lucide-react';
import {useEffect, useRef, useState, type TouchEvent} from 'react';
import type {CommitteeMember} from '../data/siteContent';

const SWIPE_THRESHOLD_PX = 40;

function getCircularOffset(
  index: number,
  activeIndex: number,
  total: number,
): number {
  let offset = index - activeIndex;
  if (offset > total / 2) {
    offset -= total;
  }
  if (offset < -total / 2) {
    offset += total;
  }
  return offset;
}

interface CommitteeOrbitViewProps {
  members: readonly CommitteeMember[];
  orbitIndex: number;
  prefersReducedMotion: boolean;
  isAnimating?: boolean;
  onPrev: () => void;
  onNext: () => void;
  getInitials: (name: string) => string;
}

export default function CommitteeOrbitView({
  members,
  orbitIndex,
  prefersReducedMotion,
  isAnimating = false,
  onPrev,
  onNext,
  getInitials,
}: CommitteeOrbitViewProps) {
  const totalMembers = members.length;
  const activeMember = members[orbitIndex];
  const prevOrbitIndexRef = useRef(orbitIndex);
  const touchStartRef = useRef<{x: number; y: number} | null>(null);
  const [isNarrow, setIsNarrow] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    prevOrbitIndexRef.current = orbitIndex;
  }, [orbitIndex]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }
    touchStartRef.current = {x: touch.clientX, y: touch.clientY};
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) {
      return;
    }
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
  };

  const sideOffset = isNarrow ? 156 : 220;
  const prevOrbitIndex = prevOrbitIndexRef.current;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Core Committee members"
      tabIndex={0}
      className="space-y-6 rounded-2xl border border-[#23155B]/15 bg-white p-4 touch-pan-y focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] sm:p-8 dark:border-white/15 dark:bg-[#1E124F]"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          onPrev();
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          onNext();
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      <div
        className="committee-carousel-viewport relative mx-auto flex h-[340px] max-w-3xl items-center justify-center overflow-hidden sm:h-[380px]"
        style={{perspective: '1000px'}}
      >
        {members.map((member, index) => {
          const offset = getCircularOffset(index, orbitIndex, totalMembers);
          const prevOffset = getCircularOffset(
            index,
            prevOrbitIndex,
            totalMembers,
          );
          const jumpedAcrossSeam = Math.abs(offset - prevOffset) > 2;
          const absOffset = Math.abs(offset);
          const visible = absOffset <= 1;
          const nearEdge = absOffset <= 2;

          const translateX =
            offset === 0
              ? 0
              : absOffset === 1
                ? offset > 0
                  ? sideOffset
                  : -sideOffset
                : offset > 0
                  ? sideOffset * 1.48
                  : -sideOffset * 1.48;
          const translateZ =
            offset === 0 ? 50 : absOffset === 1 ? -80 : -160;
          const rotateY =
            offset === 0
              ? 0
              : absOffset === 1
                ? offset > 0
                  ? -18
                  : 18
                : offset > 0
                  ? -28
                  : 28;
          const scale = offset === 0 ? 1 : absOffset === 1 ? 0.78 : 0.65;

          const motionClass = prefersReducedMotion
            ? 'committee-orbit-card-reduced'
            : jumpedAcrossSeam
              ? 'committee-orbit-card-instant'
              : 'committee-orbit-card';

          return (
            <div
              key={member.name}
              aria-hidden={offset !== 0}
              style={{
                transform: prefersReducedMotion
                  ? 'translate3d(0, 0, 0)'
                  : `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity: prefersReducedMotion
                  ? offset === 0
                    ? 1
                    : 0
                  : offset === 0
                    ? 1
                    : visible
                      ? 0.55
                      : 0,
                zIndex: offset === 0 ? 10 : visible ? 5 : 1,
                pointerEvents: offset === 0 ? 'auto' : 'none',
              }}
              className={`absolute flex w-[216px] flex-col items-center rounded-2xl border border-[#23155B]/15 bg-[#F7F5FC] p-4 text-center shadow-lg sm:w-64 sm:p-5 dark:border-white/15 dark:bg-[#140B38] ${motionClass}`}
            >
              {member.photoIsFallback ? (
                <div
                  aria-hidden="true"
                  className="font-display flex h-28 w-28 items-center justify-center rounded-2xl bg-[#23155B] text-4xl font-bold tracking-wide text-[#FFB000] sm:h-32 sm:w-32 dark:bg-[#FFB000] dark:text-[#23155B]"
                >
                  {getInitials(member.name)}
                </div>
              ) : (
                <div className="h-28 w-28 overflow-hidden rounded-2xl bg-[#EFEBF9] sm:h-32 sm:w-32 dark:bg-[#23155B]">
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading={nearEdge ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}
              <h3 className="font-display mt-4 text-lg font-bold leading-snug">
                {member.name}
              </h3>
              <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                {member.role}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#4B3D80] dark:text-[#D8D1F2]">
                {member.traits}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onPrev}
          aria-disabled={isAnimating || undefined}
          aria-label="Previous committee member"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <p
          className="min-w-[140px] text-center text-sm font-bold tabular-nums"
          aria-live="polite"
          aria-atomic="true"
        >
          {orbitIndex + 1} / {totalMembers} · {activeMember.name}
        </p>
        <button
          type="button"
          onClick={onNext}
          aria-disabled={isAnimating || undefined}
          aria-label="Next committee member"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
