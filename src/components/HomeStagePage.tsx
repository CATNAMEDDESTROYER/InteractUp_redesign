import {ArrowRight, ArrowUpRight, Check, Mic, MicOff, RefreshCw} from 'lucide-react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  COMMUNITY_CIRCLES,
  COMMUNITY_WHATSAPP_URL,
  MIND_NUTRIENTS_FORM_URL,
  SPEAKER_BOOTH_SHARE_URL,
  SPEAKING_DURATION_SECONDS,
  STARTUP_PITCH_FORM_URL,
  pickRandomTopic,
  type CircleGoalId,
} from '../data/interactUpData';
import {
  HERO_BADGE,
  HERO_STATS,
  HERO_SUBTITLE,
  WORK_PROMISE,
} from '../data/siteContent';
import type {AppRoute} from '../hooks/useHashRoute';
import {useMicVolume} from '../hooks/useMicVolume';
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion';
import {useSpeechTranscript} from '../hooks/useSpeechTranscript';
import {
  analyzeTranscript,
  buildSpeakerShareUrl,
} from '../utils/speechAnalysis';
import {CollegesSection} from './CollegesSection';
import {CompaniesSection} from './CompaniesSection';
import {FloatingStageObjects} from './FloatingStageObjects';
import {ImmersionProposalForm} from './ImmersionProposalForm';
import {QuickApplyModal} from './QuickApplyModal';
import {SpeakerWaveform, type SpeakerWaveformHandle} from './SpeakerWaveform';
import {StageMicrophone, StageSpotlight} from './StageSpotlight';

type StageStep = 'intro' | 'topic' | 'speaking' | 'complete';
type QuickApplyMode =
  | 'menu'
  | 'college'
  | 'company'
  | 'immersion'
  | 'programmes';

interface HomeStagePageProps {
  onNavigate: (route: AppRoute) => void;
  resetSignal: number;
}

export function HomeStagePage({onNavigate, resetSignal}: HomeStagePageProps) {
  const [step, setStep] = useState<StageStep>('intro');
  const [topic, setTopic] = useState<string>(() => pickRandomTopic());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    SPEAKING_DURATION_SECONDS,
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isStartingMic, setIsStartingMic] = useState<boolean>(false);
  const [selectedGoal, setSelectedGoal] = useState<CircleGoalId | null>(null);
  const [announcement, setAnnouncement] = useState<string>('');
  const [transcriptOptIn, setTranscriptOptIn] = useState<boolean>(false);
  const [finalTranscript, setFinalTranscript] = useState<string>('');
  const [usedTranscript, setUsedTranscript] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<QuickApplyMode | null>(null);
  const [showFloatingApply, setShowFloatingApply] = useState<boolean>(false);
  const [micReleasedOnHide, setMicReleasedOnHide] = useState<boolean>(false);
  const micSupported = useMemo(
    () =>
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia),
    [],
  );

  const prefersReducedMotion = usePrefersReducedMotion();

  const beamRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const floorRef = useRef<HTMLDivElement | null>(null);
  const meterFillRef = useRef<HTMLDivElement | null>(null);
  const waveformRef = useRef<SpeakerWaveformHandle | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const timerRafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const lastAnnouncedRef = useRef<number>(SPEAKING_DURATION_SECONDS);
  const hasMountedRef = useRef<boolean>(false);

  const {
    transcript,
    transcriptStatus,
    supported: speechSupported,
    startTranscript,
    stopTranscript,
    resetTranscript,
  } = useSpeechTranscript();

  const applyVolumeToStage = useCallback((level: number) => {
    const value = level.toFixed(3);
    beamRef.current?.style.setProperty('--mic-level', value);
    haloRef.current?.style.setProperty('--mic-level', value);
    floorRef.current?.style.setProperty('--mic-level', value);
    if (meterFillRef.current) {
      meterFillRef.current.style.transform = `scaleX(${Math.max(
        0.04,
        level,
      ).toFixed(3)})`;
      meterFillRef.current.style.opacity = (0.35 + level * 0.65).toFixed(3);
    }
  }, []);

  const handleWaveform = useCallback((samples: Uint8Array) => {
    waveformRef.current?.drawSamples(samples);
  }, []);

  const {micStatus, startMic, stopMic} = useMicVolume(
    applyVolumeToStage,
    handleWaveform,
  );

  const stopTimer = useCallback(() => {
    if (timerRafRef.current !== null) {
      cancelAnimationFrame(timerRafRef.current);
      timerRafRef.current = null;
    }
    startTimeRef.current = null;
  }, []);

  const finishSpeaking = useCallback(() => {
    const elapsedMs =
      startTimeRef.current !== null
        ? performance.now() - startTimeRef.current
        : SPEAKING_DURATION_SECONDS * 1000;
    const roundedElapsed = Math.min(
      SPEAKING_DURATION_SECONDS,
      Math.max(1, Math.round(elapsedMs / 1000)),
    );
    const captured = stopTranscript();
    stopTimer();
    stopMic();
    waveformRef.current?.clear();
    setFinalTranscript(captured);
    setElapsedSeconds(roundedElapsed);
    setProgress(1);
    setRemainingSeconds(0);
    setStep('complete');
    setAnnouncement('Time is up. You finished your turn.');
  }, [stopMic, stopTimer, stopTranscript]);

  const beginCountdown = useCallback(() => {
    stopTimer();
    const durationMs = SPEAKING_DURATION_SECONDS * 1000;
    startTimeRef.current = performance.now();
    lastAnnouncedRef.current = SPEAKING_DURATION_SECONDS;
    setRemainingSeconds(SPEAKING_DURATION_SECONDS);
    setElapsedSeconds(0);
    setProgress(0);

    const tick = (now: number) => {
      if (startTimeRef.current === null) {
        return;
      }
      const elapsed = now - startTimeRef.current;
      const clampedProgress = Math.min(1, Math.max(0, elapsed / durationMs));
      const secondsLeft = Math.max(
        0,
        Math.ceil((durationMs - elapsed) / 1000),
      );

      setProgress(clampedProgress);
      setRemainingSeconds(secondsLeft);

      if (secondsLeft === 10 && lastAnnouncedRef.current !== 10) {
        lastAnnouncedRef.current = 10;
        setAnnouncement('10 seconds left.');
      }

      if (elapsed >= durationMs) {
        finishSpeaking();
        return;
      }

      timerRafRef.current = requestAnimationFrame(tick);
    };

    timerRafRef.current = requestAnimationFrame(tick);
  }, [finishSpeaking, stopTimer]);

  useEffect(() => {
    return () => {
      stopTimer();
      stopMic();
      stopTranscript();
    };
  }, [stopMic, stopTimer, stopTranscript]);

  // Release microphone and stop browser speech recognition if the tab becomes hidden while speaking
  useEffect(() => {
    if (step !== 'speaking') {
      return;
    }
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (usedTranscript) {
          const captured = stopTranscript();
          if (captured) {
            setFinalTranscript(captured);
          }
          setUsedTranscript(false);
        }
        if (micStatus === 'active') {
          stopMic();
          waveformRef.current?.clear();
          setMicReleasedOnHide(true);
          setAnnouncement(
            'Tab moved to the background. Microphone released while your 30-second timer keeps running.',
          );
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [micStatus, step, stopMic, stopTranscript, usedTranscript]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingApply(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (resetSignal === 0) {
      return;
    }
    stopTimer();
    stopMic();
    resetTranscript();
    setIsStartingMic(false);
    setSelectedGoal(null);
    setFinalTranscript('');
    setUsedTranscript(false);
    setProgress(0);
    setRemainingSeconds(SPEAKING_DURATION_SECONDS);
    setStep('intro');
  }, [resetSignal, resetTranscript, stopMic, stopTimer]);

  const handleTakeTheMic = () => {
    const nextTopic = pickRandomTopic();
    resetTranscript();
    setFinalTranscript('');
    setUsedTranscript(false);
    setTopic(nextTopic);
    setSelectedGoal(null);
    setStep('topic');
    setAnnouncement(`Surprise topic: ${nextTopic}`);
  };

  const handleChangeTopic = () => {
    const nextTopic = pickRandomTopic(topic);
    setTopic(nextTopic);
    setAnnouncement(`New topic: ${nextTopic}`);
  };

  const handleStartSpeaking = async () => {
    if (isStartingMic) {
      return;
    }
    setIsStartingMic(true);
    const status = await startMic();
    setIsStartingMic(false);
    if (status === 'idle') {
      return;
    }

    let transcriptStarted = false;
    if (transcriptOptIn && status === 'active' && speechSupported) {
      transcriptStarted = startTranscript();
    } else {
      resetTranscript();
    }
    setUsedTranscript(transcriptStarted);
    setFinalTranscript('');
    setMicReleasedOnHide(false);
    setStep('speaking');
    beginCountdown();

    if (status === 'denied') {
      setAnnouncement(
        'Microphone access denied. Your 30-second timer is running without audio.',
      );
    } else if (status === 'unsupported') {
      setAnnouncement(
        'Live microphone is not supported here. Your 30-second timer is running without audio.',
      );
    } else if (transcriptStarted) {
      setAnnouncement(
        '30-second timer started. Optional browser transcription is on.',
      );
    } else {
      setAnnouncement(
        '30-second timer started. Microphone active for live volume only.',
      );
    }
  };

  const handleGoHome = () => {
    stopTimer();
    stopMic();
    resetTranscript();
    setIsStartingMic(false);
    setSelectedGoal(null);
    setFinalTranscript('');
    setUsedTranscript(false);
    setMicReleasedOnHide(false);
    setProgress(0);
    setRemainingSeconds(SPEAKING_DURATION_SECONDS);
    setStep('intro');
  };

  const handleTryAgain = () => {
    stopTimer();
    stopMic();
    resetTranscript();
    const nextTopic = pickRandomTopic(topic);
    setTopic(nextTopic);
    setSelectedGoal(null);
    setFinalTranscript('');
    setUsedTranscript(false);
    setProgress(0);
    setRemainingSeconds(SPEAKING_DURATION_SECONDS);
    setStep('topic');
    setAnnouncement(`New surprise topic: ${nextTopic}`);
  };

  const estimates = useMemo(
    () => analyzeTranscript(finalTranscript, topic, elapsedSeconds || 30),
    [finalTranscript, topic, elapsedSeconds],
  );

  const shareUrl = useMemo(
    () => buildSpeakerShareUrl(topic, estimates),
    [topic, estimates],
  );

  const matchedCircle = selectedGoal
    ? COMMUNITY_CIRCLES.find((circle) => circle.id === selectedGoal) ?? null
    : null;

  const micNotice = micReleasedOnHide
    ? 'Microphone was released when you switched tabs. Your 30-second timer continues without audio.'
    : micStatus === 'denied'
      ? 'No mic access — no worries. Your 30-second timer is running anyway.'
      : micStatus === 'unsupported'
        ? "Live mic isn't supported here — your 30-second timer is running anyway."
        : usedTranscript
          ? 'Live volume + optional browser transcript enabled (browser may send audio to a speech service).'
          : 'Live volume and waveform only — nothing is recorded, stored, or uploaded.';

  return (
    <div>
      {/* Opening stage — preserved with Speaker Booth enhancements */}
      <div
        id="students"
        className="stage-canvas relative flex min-h-[calc(100dvh-3.5rem)] w-full flex-col overflow-x-clip text-[#23155B] sm:min-h-[calc(100dvh-4rem)] dark:text-white"
      >
        <StageSpotlight
          beamRef={beamRef}
          haloRef={haloRef}
          floorRef={floorRef}
          isSpeaking={step === 'speaking'}
          reducedMotion={prefersReducedMotion}
        />

        <FloatingStageObjects
          variant="hero"
          hidden={step === 'speaking' || activeModal !== null}
        />

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-5 pb-10 pt-8 text-center sm:px-8 sm:pb-12 sm:pt-12">
          {step === 'intro' && (
            <section
              key="intro"
              className="flex w-full flex-1 flex-col items-center justify-between gap-6"
              aria-labelledby="stage-headline"
            >
              <div className="w-full max-w-2xl">
                <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                  Accelerating Potential
                </p>
                <h1
                  id="stage-headline"
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display mt-2 text-[clamp(2.15rem,6vw,4.1rem)] font-bold leading-[1.06] tracking-tight text-[#23155B] [text-wrap:balance] focus:outline-none dark:text-white"
                >
                  Your first 30 seconds start here
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#3B2E70] sm:mt-5 sm:text-lg dark:text-[#E8E2FA]">
                  Pick up the mic. Speak on a surprise topic. No one is judging.
                </p>

                <div
                  role="group"
                  aria-label="Quick apply"
                  className="mx-auto mt-5 max-w-xl"
                >
                  <p className="mb-2 text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                    Quick apply
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
                    <button
                      type="button"
                      onClick={() => setActiveModal('college')}
                      className="hover-box inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/20 bg-white/85 px-3.5 text-sm font-bold text-[#23155B] dark:border-white/20 dark:bg-[#1B1049]/80 dark:text-white"
                    >
                      College proposal
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal('company')}
                      className="hover-box inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/20 bg-white/85 px-3.5 text-sm font-bold text-[#23155B] dark:border-white/20 dark:bg-[#1B1049]/80 dark:text-white"
                    >
                      Company enquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal('immersion')}
                      className="hover-box inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/20 bg-white/85 px-3.5 text-sm font-bold text-[#23155B] dark:border-white/20 dark:bg-[#1B1049]/80 dark:text-white"
                    >
                      Immersion request
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal('programmes')}
                      className="hover-box inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/20 bg-white/85 px-3.5 text-sm font-bold text-[#23155B] dark:border-white/20 dark:bg-[#1B1049]/80 dark:text-white"
                    >
                      Programme forms
                    </button>
                  </div>
                </div>
              </div>

              <div className="my-2 flex flex-1 items-center justify-center sm:my-4">
                <StageMicrophone />
              </div>

              <div className="flex w-full max-w-xs flex-col items-center gap-3 sm:max-w-sm">
                <button
                  type="button"
                  onClick={handleTakeTheMic}
                  className="inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#FFB000] px-8 text-lg font-bold text-[#23155B] shadow-lg shadow-[#23155B]/20 transition-colors duration-150 hover:bg-[#FFC43D] active:bg-[#E89F00] dark:shadow-[#0D0726]/40"
                >
                  <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Take the mic</span>
                </button>

                <a
                  href={COMMUNITY_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-4 text-[15px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] hover:decoration-[#FFB000] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
                >
                  <span>Join the community</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </section>
          )}

          {step === 'topic' && (
            <section
              key="topic"
              className="flex w-full max-w-xl flex-1 flex-col items-center justify-between gap-7"
              aria-labelledby="topic-step-heading"
            >
              <div className="flex w-full flex-1 flex-col items-center justify-center">
                <p className="text-sm font-bold text-[#7D5600] sm:text-base dark:text-[#FFB000]">
                  Your surprise topic
                </p>

                <h1
                  id="topic-step-heading"
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display mt-4 text-[clamp(1.75rem,5vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-[#23155B] [text-wrap:balance] focus:outline-none dark:text-white"
                >
                  {topic}
                </h1>

                <button
                  type="button"
                  onClick={handleChangeTopic}
                  className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 px-4 text-[15px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] hover:decoration-[#FFB000] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
                >
                  <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Change topic</span>
                </button>

                <div className="hover-box mt-6 w-full max-w-md rounded-2xl border border-[#23155B]/15 bg-white/80 p-4 text-left dark:border-white/15 dark:bg-[#160C3D]/80">
                  <p className="text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {micSupported
                      ? 'By default, Start uses your mic for live volume and waveform only — nothing is recorded, stored, or uploaded.'
                      : 'Live microphone access is not available in this browser or device. Start will run in timer-only mode so you can still practise your 30 seconds.'}
                  </p>

                  {!micSupported ? (
                    <p className="mt-3 border-t border-[#23155B]/12 pt-3 text-sm text-[#4B3D80] dark:border-white/12 dark:text-[#D8D1F2]">
                      Optional live transcript is also unavailable without
                      microphone support.
                    </p>
                  ) : speechSupported ? (
                    <label className="mt-3 flex min-h-[44px] cursor-pointer items-start gap-3 border-t border-[#23155B]/12 pt-3 text-sm text-[#23155B] dark:border-white/12 dark:text-white">
                      <input
                        type="checkbox"
                        checked={transcriptOptIn}
                        onChange={(event) =>
                          setTranscriptOptIn(event.target.checked)
                        }
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[#FFB000]"
                      />
                      <span className="leading-snug">
                        <strong>Optional live transcript:</strong> Turn on
                        browser speech-to-text for estimated pace, filler words,
                        fluency, and topic relevance. Your browser may send
                        audio to a speech service while this is on.
                      </span>
                    </label>
                  ) : (
                    <p className="mt-3 border-t border-[#23155B]/12 pt-3 text-sm text-[#4B3D80] dark:border-white/12 dark:text-[#D8D1F2]">
                      Optional live transcript is not supported in this browser.
                      Volume and waveform still work locally.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex w-full max-w-xs flex-col items-center gap-3 sm:max-w-sm">
                <button
                  type="button"
                  onClick={() => void handleStartSpeaking()}
                  disabled={isStartingMic}
                  className="inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-8 text-lg font-bold text-[#23155B] shadow-lg shadow-[#23155B]/20 transition-colors duration-150 hover:bg-[#FFC43D] disabled:cursor-wait disabled:opacity-80 dark:shadow-[#0D0726]/40"
                >
                  {isStartingMic ? 'Opening mic…' : 'Start'}
                </button>

                <button
                  type="button"
                  onClick={handleGoHome}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center px-4 text-[15px] text-[#3B2E70] transition-colors duration-150 hover:text-[#23155B] hover:underline underline-offset-4 dark:text-[#E8E2FA] dark:hover:text-white"
                >
                  Back
                </button>
              </div>
            </section>
          )}

          {step === 'speaking' && (
            <section
              key="speaking"
              className="flex w-full max-w-xl flex-1 flex-col items-center justify-between gap-5"
              aria-labelledby="speaking-topic-heading"
            >
              <h1
                id="speaking-topic-heading"
                ref={headingRef}
                tabIndex={-1}
                className="font-display max-w-lg text-lg font-semibold leading-snug text-[#23155B] [text-wrap:balance] focus:outline-none sm:text-xl dark:text-[#E8E2FA]"
              >
                {topic}
              </h1>

              <div className="flex w-full flex-1 flex-col items-center justify-center gap-4">
                <div className="relative flex items-center justify-center">
                  <StageMicrophone isSpeaking progress={progress} />
                </div>

                <div
                  className="font-display text-[clamp(3.5rem,13vw,5.5rem)] font-extrabold leading-none tracking-tight text-[#23155B] tabular-nums dark:text-white"
                  aria-label={`${remainingSeconds} seconds remaining`}
                >
                  {remainingSeconds}
                </div>

                {micStatus === 'active' && (
                  <div className="flex w-full flex-col items-center gap-2.5">
                    <SpeakerWaveform
                      ref={waveformRef}
                      reducedMotion={prefersReducedMotion}
                    />
                    <div
                      className="h-1.5 w-40 overflow-hidden rounded-full bg-[#23155B]/15 dark:bg-white/15"
                      aria-hidden="true"
                    >
                      <div
                        ref={meterFillRef}
                        className="h-full w-full origin-center rounded-full bg-[#FFB000]"
                        style={{
                          transform: 'scaleX(0.04)',
                          opacity: 0.35,
                          transition: 'transform 80ms linear, opacity 80ms linear',
                        }}
                      />
                    </div>
                  </div>
                )}

                {usedTranscript && (
                  <div className="w-full max-w-md rounded-xl border border-[#23155B]/15 bg-white/80 p-3 text-left text-sm text-[#23155B] dark:border-white/15 dark:bg-[#140B38]/80 dark:text-[#E8E2FA]">
                    <p className="text-xs font-bold text-[#7D5600] dark:text-[#FFB000]">
                      Live transcript ({transcriptStatus})
                    </p>
                    <p className="mt-1 min-h-[2.5rem] break-words leading-relaxed">
                      {transcript || 'Listening for speech…'}
                    </p>
                  </div>
                )}

                <p className="inline-flex max-w-md items-start justify-center gap-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {micReleasedOnHide ||
                  micStatus === 'denied' ||
                  micStatus === 'unsupported' ? (
                    <MicOff
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7D5600] dark:text-[#FFB000]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Mic
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7D5600] dark:text-[#FFB000]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{micNotice}</span>
                </p>
              </div>

              <div className="flex w-full max-w-xs flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={finishSpeaking}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 bg-white/75 px-7 text-[15px] text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:bg-[#1B1049]/60 dark:text-white dark:hover:border-[#FFB000]"
                >
                  Finish early
                </button>
              </div>
            </section>
          )}

          {step === 'complete' && (
            <section
              key="complete"
              className="flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-7"
              aria-labelledby="complete-heading"
            >
              <div className="max-w-lg">
                <h1
                  id="complete-heading"
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-[clamp(2rem,5.5vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#23155B] [text-wrap:balance] focus:outline-none dark:text-white"
                >
                  You took the stage.
                </h1>
                <p className="mt-3 text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
                  What would you like to do next?
                </p>
              </div>

              {/* Estimated Speaker Booth summary */}
              <div className="hover-box w-full rounded-2xl border border-[#23155B]/15 bg-white/85 p-5 text-left dark:border-white/15 dark:bg-[#160C3D]/85">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#23155B] dark:text-white">
                    Speaker Booth summary
                  </h2>
                  <span className="text-xs font-bold text-[#7D5600] dark:text-[#FFB000]">
                    Estimates only — not official scores
                  </span>
                </div>

                {estimates.hasTranscript ? (
                  <>
                    <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                      <div>
                        <dt className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                          Pace (est.)
                        </dt>
                        <dd className="font-display mt-0.5 text-lg font-bold text-[#23155B] tabular-nums dark:text-white">
                          {estimates.wordsPerMinute} wpm
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                          Filler words (est.)
                        </dt>
                        <dd className="font-display mt-0.5 text-lg font-bold text-[#23155B] tabular-nums dark:text-white">
                          {estimates.fillerCount}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                          Fluency (est.)
                        </dt>
                        <dd className="font-display mt-0.5 text-lg font-bold text-[#23155B] dark:text-white">
                          {estimates.fluencyEstimate}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                          Topic relevance (est.)
                        </dt>
                        <dd className="font-display mt-0.5 text-lg font-bold text-[#23155B] dark:text-white">
                          {estimates.topicRelevanceEstimate}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-4 border-t border-[#23155B]/12 pt-3 text-sm leading-relaxed text-[#3B2E70] break-words dark:border-white/12 dark:text-[#E8E2FA]">
                      Transcript: &ldquo;{finalTranscript}&rdquo;
                    </p>
                  </>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    Time spoken: <strong>{estimates.durationSeconds}s</strong>.
                    Optional transcript was off (or no speech was captured), so
                    pace, filler word, fluency, and relevance estimates were
                    skipped.
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#23155B]/25 px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
                  >
                    <span>Share summary on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={SPEAKER_BOOTH_SHARE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#23155B]/25 px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
                  >
                    <span>Join Speaker Booth group</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div
                className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
                role="group"
                aria-label="Choose what you want next"
              >
                {COMMUNITY_CIRCLES.map((circle) => {
                  const isSelected = selectedGoal === circle.id;
                  return (
                    <button
                      key={circle.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedGoal(circle.id);
                        setAnnouncement(
                          `Matched circle: ${circle.circleName}. ${circle.description}`,
                        );
                      }}
                      className={`hover-box flex min-h-[64px] cursor-pointer flex-col items-start justify-between gap-1 rounded-2xl border p-4 text-left sm:min-h-[92px] sm:p-5 ${
                        isSelected
                          ? 'border-[#FFB000] bg-[#FFB000]/18 text-[#23155B] dark:bg-[#2E1D74] dark:text-white'
                          : 'border-[#23155B]/15 bg-white/80 text-[#23155B] dark:border-white/15 dark:bg-[#1B1049]/75 dark:text-white'
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-2 text-base font-bold">
                        <span className="min-w-0 break-words">
                          {circle.goalLabel}
                        </span>
                        {isSelected && (
                          <Check
                            className="h-4 w-4 shrink-0 text-[#7D5600] dark:text-[#FFB000]"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <span className="min-w-0 break-words text-sm text-[#4B3D80] dark:text-[#D8D1F2]">
                        {circle.circleName}
                      </span>
                    </button>
                  );
                })}
              </div>

              {matchedCircle ? (
                <div className="flex w-full max-w-xl flex-col items-center gap-5 border-t border-[#23155B]/15 pt-6 dark:border-white/15">
                  <div>
                    <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                      Your matching circle
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#23155B] dark:text-white">
                      {matchedCircle.circleName}
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                      {matchedCircle.description}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B3D80] dark:text-[#D8D1F2]">
                      {matchedCircle.whatHappens}
                    </p>
                  </div>

                  <div className="flex w-full max-w-xs flex-col items-center gap-3 sm:max-w-sm">
                    <a
                      href={COMMUNITY_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-[#FFB000] px-8 text-lg font-bold text-[#23155B] shadow-lg shadow-[#23155B]/20 transition-colors duration-150 hover:bg-[#FFC43D] dark:shadow-[#0D0726]/40"
                    >
                      <span>Join the community</span>
                      <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleTryAgain}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 px-4 text-[15px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
                    >
                      <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Try again</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleTryAgain}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 px-4 text-[15px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
                >
                  <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Try again</span>
                </button>
              )}
            </section>
          )}
        </main>
      </div>

      {/* Work Promise — directly below the opening stage */}
      <section
        aria-labelledby="home-work-promise-heading"
        className="border-t border-[#23155B]/12 bg-white px-5 py-16 text-[#23155B] sm:px-8 sm:py-20 dark:border-white/10 dark:bg-[#1B1049] dark:text-white"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
              OUR WORK PROMISE
            </p>
            <h2
              id="home-work-promise-heading"
              className="font-display mt-2 text-[clamp(1.6rem,4vw,2.4rem)] font-bold leading-tight tracking-tight [text-wrap:balance]"
            >
              DEVELOPMENT &amp; HAPPINESS
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
              Dedicated pathways built to accelerate career readiness,
              real-world execution, and authentic growth for every member.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {WORK_PROMISE.map((item) => (
              <article
                key={item.audience}
                className="hover-box rounded-2xl border border-[#23155B]/15 bg-[#F7F5FC] p-6 dark:border-white/15 dark:bg-[#140B38]"
              >
                <p className="text-xs font-bold tracking-wide text-[#7D5600] dark:text-[#FFB000]">
                  {item.audience.toUpperCase()}
                </p>
                <h3 className="font-display mt-1.5 text-lg font-bold leading-snug text-[#23155B] dark:text-white">
                  {item.headline.toUpperCase()}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Concise overview routing to dedicated pages (not dumped on homepage) */}
      <section className="border-t border-[#23155B]/12 bg-[#F7F5FC] px-5 py-16 text-[#23155B] sm:px-8 sm:py-20 dark:border-white/10 dark:bg-[#140B38] dark:text-white">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
              {HERO_BADGE}
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.6rem,4vw,2.4rem)] font-bold leading-tight tracking-tight [text-wrap:balance]">
              &ldquo;You don&apos;t have to be great to start, but you have to
              start to be great.&rdquo;
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              {HERO_SUBTITLE}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <button
              type="button"
              onClick={() => onNavigate('/programmes')}
              className="hover-box flex min-h-[128px] cursor-pointer flex-col items-start justify-between rounded-2xl border border-[#23155B]/15 bg-white p-6 text-left dark:border-white/15 dark:bg-[#1E124F]"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
                  For Students
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  Free Clubs &amp; Debates — all 13 initiatives, competitions,
                  Work Promise, and FAQ.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                <span>Open Programmes</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/live-projects')}
              className="hover-box flex min-h-[128px] cursor-pointer flex-col items-start justify-between rounded-2xl border border-[#23155B]/15 bg-white p-6 text-left dark:border-white/15 dark:bg-[#1E124F]"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
                  For Colleges
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  Campus Chapters — 7 partner benefits and a printable chapter
                  proposal builder.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                <span>Open Colleges &amp; Projects</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/live-projects')}
              className="hover-box flex min-h-[128px] cursor-pointer flex-col items-start justify-between rounded-2xl border border-[#23155B]/15 bg-white p-6 text-left dark:border-white/15 dark:bg-[#1E124F]"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
                  Live Projects
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  Pan-India Execution — 6 tracks, city hubs, and a project
                  enquiry planner.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                <span>Open Project Planner</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.value}
                className="hover-box rounded-2xl border border-[#23155B]/12 bg-white p-4 dark:border-white/12 dark:bg-[#1E124F]"
              >
                <dt className="font-display text-xl font-bold text-[#23155B] tabular-nums dark:text-[#FFB000]">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm leading-snug text-[#3B2E70] dark:text-[#E8E2FA]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {showFloatingApply && !activeModal && step !== 'speaking' && (
        <button
          type="button"
          onClick={() => setActiveModal('menu')}
          aria-label="Apply — open quick apply forms"
          className="fixed right-4 bottom-4 z-40 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] shadow-lg shadow-[#23155B]/25 transition-colors duration-150 hover:bg-[#FFC43D] print:hidden"
        >
          Apply
        </button>
      )}

      <QuickApplyModal
        open={activeModal !== null}
        viewKey={activeModal ?? undefined}
        titleId="quick-apply-modal-title"
        title={
          activeModal === 'college'
            ? 'College proposal'
            : activeModal === 'company'
              ? 'Company enquiry'
              : activeModal === 'immersion'
                ? 'Immersion request'
                : activeModal === 'programmes'
                  ? 'Programme forms'
                  : 'Choose a form'
        }
        printable={activeModal === 'college'}
        onClose={() => setActiveModal(null)}
      >
        {activeModal === 'menu' && (
          <div className="space-y-4">
            <p className="text-sm text-[#3B2E70] dark:text-[#E8E2FA]">
              Jump straight to a proposal, enquiry, or programme form.
            </p>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setActiveModal('college')}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#23155B]/15 bg-[#F7F5FC] px-4 text-left text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/15 dark:bg-[#140B38] dark:text-white dark:hover:border-[#FFB000]"
              >
                <span>College proposal</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('company')}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#23155B]/15 bg-[#F7F5FC] px-4 text-left text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/15 dark:bg-[#140B38] dark:text-white dark:hover:border-[#FFB000]"
              >
                <span>Company enquiry</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('immersion')}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#23155B]/15 bg-[#F7F5FC] px-4 text-left text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/15 dark:bg-[#140B38] dark:text-white dark:hover:border-[#FFB000]"
              >
                <span>Immersion request</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('programmes')}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#23155B]/15 bg-[#F7F5FC] px-4 text-left text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/15 dark:bg-[#140B38] dark:text-white dark:hover:border-[#FFB000]"
              >
                <span>Programme forms</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {activeModal === 'college' && <CollegesSection embedded />}
        {activeModal === 'company' && <CompaniesSection embedded />}
        {activeModal === 'immersion' && (
          <ImmersionProposalForm
            onDone={() => setActiveModal(null)}
            doneLabel="Close"
          />
        )}

        {activeModal === 'programmes' && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              These forms open in a new tab on Google Forms.
            </p>
            <a
              href={STARTUP_PITCH_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] w-full items-center justify-between gap-2 rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:hover:border-[#FFB000]"
            >
              <span>Startup pitch</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={MIND_NUTRIENTS_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] w-full items-center justify-between gap-2 rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:hover:border-[#FFB000]"
            >
              <span>Mind Nutrients</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                setActiveModal(null);
                onNavigate('/programmes');
                window.setTimeout(() => {
                  document
                    .getElementById('application-portal')
                    ?.scrollIntoView({behavior: 'smooth'});
                }, 120);
              }}
              className="flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl bg-[#FFB000] px-4 text-left text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
            >
              <span>CENTRALIZED APPLICATION PORTAL</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        )}
      </QuickApplyModal>
    </div>
  );
}
