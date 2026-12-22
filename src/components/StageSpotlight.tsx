import type {RefObject} from 'react';

interface StageSpotlightProps {
  beamRef: RefObject<HTMLDivElement | null>;
  haloRef: RefObject<HTMLDivElement | null>;
  floorRef: RefObject<HTMLDivElement | null>;
  isSpeaking: boolean;
  reducedMotion: boolean;
}

export function StageSpotlight({
  beamRef,
  haloRef,
  floorRef,
  isSpeaking,
  reducedMotion,
}: StageSpotlightProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        reducedMotion ? 'spotlight-reduced' : ''
      }`}
      aria-hidden="true"
    >
      {/* Overhead spotlight housing glow */}
      <div className="absolute left-1/2 top-0 h-3 w-28 -translate-x-1/2 rounded-b-full bg-[#FFB000]/45 blur-md sm:w-40 dark:bg-[#FFE29A]/40" />

      {/* Conical overhead spotlight shaft */}
      <div
        ref={beamRef}
        className={`spotlight-beam absolute left-1/2 -top-8 h-[118%] w-[210%] -translate-x-1/2 sm:w-[140%] lg:w-[96%] ${
          isSpeaking ? 'spotlight-beam-speaking' : ''
        }`}
      />

      {/* Stage floor horizon & curved apron */}
      <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#DFD7F4] via-[#EAE4F9]/75 to-transparent dark:from-[#110930] dark:via-[#1B1049]/80 dark:to-transparent" />
      <svg
        className="absolute inset-x-0 bottom-[19%] h-12 w-full text-[#23155B]/15 sm:bottom-[21%] sm:h-16 dark:text-white/12"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0 95 Q600 8 1200 95"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      {/* Elliptical floor pool where the spotlight lands */}
      <div
        ref={floorRef}
        className="stage-floor-pool absolute bottom-[4%] left-1/2 h-36 w-[340px] -translate-x-1/2 rounded-full sm:bottom-[5%] sm:h-48 sm:w-[560px]"
      />

      {/* Center halo bloom responding to live voice amplitude */}
      <div
        ref={haloRef}
        className={`spotlight-halo absolute left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-88 sm:w-88 ${
          isSpeaking ? 'top-[46%]' : 'top-[54%]'
        }`}
      />
    </div>
  );
}

interface StageMicrophoneProps {
  isSpeaking?: boolean;
  progress?: number;
}

export function StageMicrophone({
  isSpeaking = false,
  progress = 0,
}: StageMicrophoneProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  const ringRadius = 60;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - clamped);

  return (
    <div
      className="relative flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40"
      aria-hidden="true"
    >
      {isSpeaking && (
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 144 144"
        >
          <circle
            cx="72"
            cy="72"
            r={ringRadius}
            fill="none"
            className="stroke-[#23155B]/15 dark:stroke-white/15"
            strokeWidth="3.5"
          />
          <circle
            cx="72"
            cy="72"
            r={ringRadius}
            fill="none"
            stroke="#FFB000"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
      )}

      <svg
        className={`transition-opacity duration-200 ${
          isSpeaking ? 'h-20 w-16 opacity-90 sm:h-24 sm:w-18' : 'h-28 w-20 opacity-95 sm:h-36 sm:w-28'
        }`}
        viewBox="0 0 100 148"
        fill="none"
      >
        <rect
          x="36"
          y="10"
          width="28"
          height="44"
          rx="14"
          fill="#23155B"
          stroke="#FFB000"
          strokeWidth="2.5"
        />
        <line
          x1="42"
          y1="22"
          x2="58"
          y2="22"
          stroke="#FFB000"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />
        <line
          x1="40"
          y1="29"
          x2="60"
          y2="29"
          stroke="#FFB000"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />
        <line
          x1="42"
          y1="36"
          x2="58"
          y2="36"
          stroke="#FFB000"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />
        <path
          d="M28 40 C28 57 72 57 72 40"
          className="stroke-[#23155B] dark:stroke-white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <line
          x1="50"
          y1="57"
          x2="50"
          y2="128"
          className="stroke-[#23155B] dark:stroke-white"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        <ellipse
          cx="50"
          cy="132"
          rx="23"
          ry="6"
          fill="#23155B"
          stroke="#FFB000"
          strokeWidth="2"
          strokeOpacity="0.85"
        />
      </svg>
    </div>
  );
}
