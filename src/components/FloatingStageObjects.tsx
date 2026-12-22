import {useEffect, useRef, useState} from 'react';
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion';

type ObjectKind = 'bubble' | 'mic' | 'star';
type ObjectTone = 'indigo' | 'marigold';
type PopPhase = 'idle' | 'bursting' | 'respawning';

interface FloatingObjectConfig {
  id: string;
  kind: ObjectKind;
  tone: ObjectTone;
  side: 'left' | 'right';
  verticalEdge: 'top' | 'bottom';
  sizeClass: string;
  positionClass: string;
  mobileVisible: boolean;
  compactMobileVisible?: boolean;
  tilt: string;
  floatDuration: string;
  floatDelay: string;
}

const FLOATING_OBJECTS: readonly FloatingObjectConfig[] = [
  {
    id: 'bubble-tl',
    kind: 'bubble',
    tone: 'marigold',
    side: 'left',
    verticalEdge: 'top',
    sizeClass: 'h-12 w-12 md:h-16 md:w-16',
    positionClass: 'left-2 top-[12%] md:left-[3%] md:top-[16%]',
    mobileVisible: true,
    compactMobileVisible: true,
    tilt: 'rotateX(12deg) rotateY(18deg) rotateZ(-8deg)',
    floatDuration: '7.5s',
    floatDelay: '0s',
  },
  {
    id: 'star-tr',
    kind: 'star',
    tone: 'marigold',
    side: 'right',
    verticalEdge: 'top',
    sizeClass: 'h-10 w-10 md:h-14 md:w-14',
    positionClass: 'right-2 top-[13%] md:right-[4%] md:top-[15%]',
    mobileVisible: true,
    compactMobileVisible: true,
    tilt: 'rotateX(10deg) rotateY(-18deg) rotateZ(10deg)',
    floatDuration: '8.2s',
    floatDelay: '-2.1s',
  },
  {
    id: 'mic-ml',
    kind: 'mic',
    tone: 'indigo',
    side: 'left',
    verticalEdge: 'top',
    sizeClass: 'h-11 w-11 md:h-16 md:w-16',
    positionClass: 'left-1.5 top-[48%] md:left-[2.5%] md:top-[44%]',
    mobileVisible: true,
    tilt: 'rotateX(8deg) rotateY(16deg) rotateZ(-10deg)',
    floatDuration: '9s',
    floatDelay: '-3.4s',
  },
  {
    id: 'bubble-mr',
    kind: 'bubble',
    tone: 'indigo',
    side: 'right',
    verticalEdge: 'top',
    sizeClass: 'h-11 w-11 md:h-15 md:w-15',
    positionClass: 'right-1.5 top-[50%] md:right-[3%] md:top-[46%]',
    mobileVisible: true,
    tilt: 'rotateX(14deg) rotateY(-16deg) rotateZ(7deg)',
    floatDuration: '8.6s',
    floatDelay: '-1.3s',
  },
  {
    id: 'star-bl',
    kind: 'star',
    tone: 'indigo',
    side: 'left',
    verticalEdge: 'bottom',
    sizeClass: 'h-9 w-9 md:h-13 md:w-13',
    positionClass: 'left-3 bottom-[10%] md:left-[4%] md:bottom-[18%]',
    mobileVisible: true,
    tilt: 'rotateX(12deg) rotateY(20deg) rotateZ(14deg)',
    floatDuration: '7.9s',
    floatDelay: '-4.2s',
  },
  {
    id: 'mic-tr-desktop',
    kind: 'mic',
    tone: 'marigold',
    side: 'right',
    verticalEdge: 'top',
    sizeClass: 'h-14 w-14',
    positionClass: 'right-[6.5%] top-[30%]',
    mobileVisible: false,
    tilt: 'rotateX(10deg) rotateY(-14deg) rotateZ(9deg)',
    floatDuration: '8.8s',
    floatDelay: '-5.1s',
  },
  {
    id: 'star-tl-desktop',
    kind: 'star',
    tone: 'indigo',
    side: 'left',
    verticalEdge: 'top',
    sizeClass: 'h-12 w-12',
    positionClass: 'left-[7%] top-[31%]',
    mobileVisible: false,
    tilt: 'rotateX(14deg) rotateY(15deg) rotateZ(-12deg)',
    floatDuration: '9.4s',
    floatDelay: '-0.8s',
  },
  {
    id: 'bubble-bl-desktop',
    kind: 'bubble',
    tone: 'marigold',
    side: 'left',
    verticalEdge: 'bottom',
    sizeClass: 'h-14 w-14',
    positionClass: 'left-[6%] top-[66%]',
    mobileVisible: false,
    tilt: 'rotateX(10deg) rotateY(20deg) rotateZ(-6deg)',
    floatDuration: '8.1s',
    floatDelay: '-2.7s',
  },
  {
    id: 'mic-br-desktop',
    kind: 'mic',
    tone: 'indigo',
    side: 'right',
    verticalEdge: 'bottom',
    sizeClass: 'h-15 w-15',
    positionClass: 'right-[5%] bottom-[16%]',
    mobileVisible: false,
    tilt: 'rotateX(12deg) rotateY(-18deg) rotateZ(11deg)',
    floatDuration: '9.2s',
    floatDelay: '-3.9s',
  },
];

const POP_MESSAGES: readonly string[] = [
  "You've got this!",
  'You can do it!',
  'Your voice matters',
  'Take that first step',
  "Speak up, you're doing great",
  'Progress over perfection',
];

const MESSAGE_DURATION_MS = 2000;
const RESPAWN_AFTER_POP_MS = 4000;

interface FloatingStageObjectsProps {
  variant?: 'page' | 'hero';
  hidden?: boolean;
}

function GlossySpeechBubble({id, tone}: {id: string; tone: ObjectTone}) {
  const isGold = tone === 'marigold';
  const gradId = `fb-grad-${id}`;
  const shineId = `fb-shine-${id}`;
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full drop-shadow-[0_10px_16px_rgba(20,11,56,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="32%" cy="24%" r="76%">
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#FFE8A3" />
              <stop offset="48%" stopColor="#FFB000" />
              <stop offset="100%" stopColor="#B86B00" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#7C63D6" />
              <stop offset="48%" stopColor="#352080" />
              <stop offset="100%" stopColor="#170C42" />
            </>
          )}
        </radialGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M32 10C18.2 10 8 18.6 8 29.4c0 6.2 3.4 11.7 8.8 15.2L14 55l12.2-6.1c1.9.3 3.8.5 5.8.5 13.8 0 24-8.6 24-19.4S45.8 10 32 10Z"
        fill={`url(#${gradId})`}
      />
      <ellipse
        cx="26"
        cy="21"
        rx="12"
        ry="5.5"
        transform="rotate(-14 26 21)"
        fill={`url(#${shineId})`}
      />
      <circle cx="23" cy="30" r="2.7" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="32" cy="30" r="2.7" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="41" cy="30" r="2.7" fill="#FFFFFF" fillOpacity="0.9" />
    </svg>
  );
}

function GlossyMicrophone({id, tone}: {id: string; tone: ObjectTone}) {
  const isGold = tone === 'marigold';
  const bodyGrad = `fm-body-${id}`;
  const shineGrad = `fm-shine-${id}`;
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full drop-shadow-[0_10px_16px_rgba(20,11,56,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bodyGrad} x1="0" y1="0" x2="1" y2="1">
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#FFF0BA" />
              <stop offset="50%" stopColor="#FFB000" />
              <stop offset="100%" stopColor="#9C5700" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#8972E0" />
              <stop offset="48%" stopColor="#352080" />
              <stop offset="100%" stopColor="#140A38" />
            </>
          )}
        </linearGradient>
        <linearGradient id={shineGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        x="22"
        y="9"
        width="20"
        height="29"
        rx="10"
        fill={`url(#${bodyGrad})`}
      />
      <rect
        x="25"
        y="12"
        width="5"
        height="17"
        rx="2.5"
        fill={`url(#${shineGrad})`}
      />
      <line
        x1="25"
        y1="21"
        x2="39"
        y2="21"
        stroke="#FFFFFF"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="25"
        y1="26"
        x2="39"
        y2="26"
        stroke="#FFFFFF"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M17 30a15 15 0 0 0 30 0"
        fill="none"
        stroke={isGold ? '#D48A00' : '#4E37A6'}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line
        x1="32"
        y1="45"
        x2="32"
        y2="54"
        stroke={isGold ? '#B87200' : '#2E1D74'}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line
        x1="23"
        y1="54"
        x2="41"
        y2="54"
        stroke={isGold ? '#FFB000' : '#4E37A6'}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GlossyStar({id, tone}: {id: string; tone: ObjectTone}) {
  const isGold = tone === 'marigold';
  const gradId = `fs-grad-${id}`;
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full drop-shadow-[0_10px_16px_rgba(20,11,56,0.26)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="34%" cy="26%" r="74%">
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#FFF2C2" />
              <stop offset="46%" stopColor="#FFB000" />
              <stop offset="100%" stopColor="#AD6100" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#947DF0" />
              <stop offset="46%" stopColor="#3B248F" />
              <stop offset="100%" stopColor="#160B3F" />
            </>
          )}
        </radialGradient>
      </defs>
      <path
        d="M32 7.5 39.2 22l16 2.3-11.6 11.3 2.7 15.9L32 44l-14.3 7.5 2.7-15.9L8.8 24.3 24.8 22 32 7.5Z"
        fill={`url(#${gradId})`}
        stroke={isGold ? '#FFE799' : '#A996F5'}
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 13.5 35.8 23l9.2 1.2-6.8 6"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FloatingStageObjects({
  variant = 'page',
  hidden = false,
}: FloatingStageObjectsProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden,
  );
  const [phaseById, setPhaseById] = useState<Record<string, PopPhase>>({});
  const [messageById, setMessageById] = useState<Record<string, string>>({});

  const lastMessageRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);
  const driftRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const handleVisibility = () => {
      setTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) {
        window.clearTimeout(timer);
      }
      timersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (hidden || prefersReducedMotion || tabHidden) {
      for (const key of Object.keys(driftRefs.current)) {
        const el = driftRefs.current[key];
        if (el) {
          el.style.transform = 'translate3d(0, 0, 0)';
        }
      }
      return;
    }

    const canHover = window.matchMedia('(pointer: fine)').matches;
    if (!canHover) {
      return;
    }

    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const applyDrift = () => {
      rafId = 0;
      for (const item of FLOATING_OBJECTS) {
        const el = driftRefs.current[item.id];
        if (!el) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
          continue;
        }
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - pointerX;
        const dy = cy - pointerY;
        const dist = Math.hypot(dx, dy);
        const radius = 260;
        if (dist > 0 && dist < radius) {
          const strength = ((radius - dist) / radius) * 20;
          const ox = (dx / dist) * strength;
          const oy = (dy / dist) * strength;
          el.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0)`;
        } else {
          el.style.transform = 'translate3d(0, 0, 0)';
        }
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyDrift);
      }
    };

    const handlePointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyDrift);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    document.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [hidden, prefersReducedMotion, tabHidden]);

  if (hidden) {
    return null;
  }

  const queueTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const pickNextMessage = (): string => {
    const candidates = POP_MESSAGES.filter((m) => m !== lastMessageRef.current);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    lastMessageRef.current = chosen;
    return chosen;
  };

  const handlePop = (objId: string) => {
    if (phaseById[objId] && phaseById[objId] !== 'idle') {
      return;
    }
    const nextMessage = pickNextMessage();
    setMessageById((prev) => ({...prev, [objId]: nextMessage}));
    setPhaseById((prev) => ({...prev, [objId]: 'bursting'}));

    queueTimer(() => {
      setMessageById((prev) => {
        const copy = {...prev};
        delete copy[objId];
        return copy;
      });
      setPhaseById((prev) => ({...prev, [objId]: 'respawning'}));
    }, MESSAGE_DURATION_MS);

    queueTimer(() => {
      setPhaseById((prev) => ({...prev, [objId]: 'idle'}));
    }, RESPAWN_AFTER_POP_MS);
  };

  const positioningClass =
    variant === 'hero'
      ? 'pointer-events-none absolute inset-0 z-[2] overflow-hidden print:hidden'
      : 'pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden';

  return (
    <div
      aria-hidden="true"
      data-paused={tabHidden ? 'true' : 'false'}
      data-reduced={prefersReducedMotion ? 'true' : 'false'}
      className={`floating-stage-layer ${positioningClass}`}
    >
      {FLOATING_OBJECTS.map((obj) => {
        const phase = phaseById[obj.id] ?? 'idle';
        const message = messageById[obj.id];
        const visibilityClass = obj.mobileVisible
          ? obj.compactMobileVisible
            ? 'block'
            : 'hidden min-[360px]:block'
          : 'hidden md:block';
        const horizontalAnchor = obj.side === 'left' ? 'left-0' : 'right-0';
        const verticalAnchor =
          obj.verticalEdge === 'bottom' ? 'bottom-full mb-2' : 'top-full mt-2';

        return (
          <div
            key={obj.id}
            className={`absolute ${obj.positionClass} ${visibilityClass}`}
          >
            <div
              ref={(el) => {
                driftRefs.current[obj.id] = el;
              }}
              className="floating-drift-wrap"
            >
              <div
                className="floating-3d-bob"
                style={{
                  animationDuration: obj.floatDuration,
                  animationDelay: obj.floatDelay,
                }}
              >
                <div
                  className="relative"
                  style={{
                    perspective: '700px',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    onClick={() => handlePop(obj.id)}
                    style={{
                      transform: obj.tilt,
                      transformStyle: 'preserve-3d',
                    }}
                    className={`pointer-events-auto relative block cursor-pointer rounded-full bg-transparent p-0 focus:outline-none ${obj.sizeClass} ${
                      phase === 'bursting'
                        ? 'floating-bubble-burst'
                        : phase === 'respawning'
                          ? 'floating-bubble-hidden'
                          : 'floating-idle-opacity'
                    }`}
                  >
                    {obj.kind === 'bubble' && (
                      <GlossySpeechBubble id={obj.id} tone={obj.tone} />
                    )}
                    {obj.kind === 'mic' && (
                      <GlossyMicrophone id={obj.id} tone={obj.tone} />
                    )}
                    {obj.kind === 'star' && (
                      <GlossyStar id={obj.id} tone={obj.tone} />
                    )}
                  </button>

                  {phase === 'bursting' && (
                    <span
                      aria-hidden="true"
                      className="floating-burst-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[#FFB000]"
                    />
                  )}

                  {message && (
                    <div
                      aria-hidden="true"
                      className={`floating-tip-pop pointer-events-none absolute w-max max-w-[min(210px,calc(100vw-2rem))] rounded-xl border px-3 py-1.5 text-center text-xs font-bold leading-snug shadow-lg border-[#FFB000]/75 bg-[#23155B] text-white dark:border-white/25 dark:bg-[#FFB000] dark:text-[#23155B] ${horizontalAnchor} ${verticalAnchor}`}
                    >
                      {message}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
