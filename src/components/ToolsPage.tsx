import {ArrowRight, ArrowUpRight, Award, Check, Copy, RotateCcw} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {
  COMMUNITY_WHATSAPP_URL,
  STUDENT_GROUPS,
  type GroupCategory,
} from '../data/interactUpData';
import {
  CERTIFICATE_RULES,
  LINKEDIN_ACCOMPLISHMENTS,
  LINKEDIN_DEFAULT_SENTENCE,
  STREAK_LADDER_LEVELS,
} from '../data/siteContent';
import type {AppRoute} from '../hooks/useHashRoute';
import {loadStoredJson, removeStoredKey, saveStoredJson} from '../utils/storage';

interface ToolsPageProps {
  onNavigate: (route: AppRoute) => void;
}

const STREAK_KEY = 'interactup:demo-streak';
const LINKEDIN_KEY = 'interactup:linkedin-builder';
const FINDER_KEY = 'interactup:circle-finder';

interface StoredStreak {
  wins?: unknown;
  levelIndex?: unknown;
  paused?: unknown;
  feed?: unknown;
}

interface LinkedInDraft {
  accomplishmentId: string;
  sentence: string;
  hashtags: string;
}

const DEFAULT_LINKEDIN: LinkedInDraft = {
  accomplishmentId: LINKEDIN_ACCOMPLISHMENTS[0].id,
  sentence: LINKEDIN_DEFAULT_SENTENCE,
  hashtags: LINKEDIN_ACCOMPLISHMENTS[0].tags,
};

function readInitialStreak() {
  const raw = loadStoredJson<StoredStreak>(STREAK_KEY);
  return {
    wins: typeof raw?.wins === 'number' ? Math.max(0, raw.wins) : 0,
    levelIndex:
      typeof raw?.levelIndex === 'number'
        ? Math.min(STREAK_LADDER_LEVELS.length - 1, Math.max(-1, raw.levelIndex))
        : -1,
    paused: Boolean(raw?.paused),
    feed:
      typeof raw?.feed === 'string' && raw.feed
        ? raw.feed
        : 'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.',
  };
}

function readInitialLinkedIn(): LinkedInDraft {
  const raw = loadStoredJson<Partial<LinkedInDraft>>(LINKEDIN_KEY);
  const validId = LINKEDIN_ACCOMPLISHMENTS.some(
    (a) => a.id === raw?.accomplishmentId,
  )
    ? (raw!.accomplishmentId as string)
    : DEFAULT_LINKEDIN.accomplishmentId;
  return {
    accomplishmentId: validId,
    sentence:
      typeof raw?.sentence === 'string'
        ? raw.sentence
        : DEFAULT_LINKEDIN.sentence,
    hashtags:
      typeof raw?.hashtags === 'string'
        ? raw.hashtags
        : DEFAULT_LINKEDIN.hashtags,
  };
}

// Exact 3 questions & options from InteractUp HTML snapshot
const FINDER_QUESTIONS: ReadonlyArray<{
  id: string;
  question: string;
  options: ReadonlyArray<{label: string; category: GroupCategory}>;
}> = [
  {
    id: 'profile',
    question: '1. What is your current profile?',
    options: [
      {
        label: 'Undergraduate Student (All Streams & Disciplines)',
        category: 'Soft Skills & Stage',
      },
      {
        label: 'Postgraduate or Specialized Degree (Any Field)',
        category: 'Hard Skills & Careers',
      },
      {
        label: 'Early Stage Founder or Entrepreneur',
        category: 'Execution & Startups',
      },
      {
        label: 'General Corporate Working Professional',
        category: 'Hard Skills & Careers',
      },
      {
        label: 'Creative Writer, Actor, or Artist',
        category: 'Soft Skills & Stage',
      },
    ],
  },
  {
    id: 'priority',
    question: '2. What is your highest upskilling priority?',
    options: [
      {
        label: 'Impromptu Speaking, Stage Fear & Fluency',
        category: 'Soft Skills & Stage',
      },
      {
        label: 'Personal Branding & LinkedIn Networks',
        category: 'Hard Skills & Careers',
      },
      {
        label: 'Mental Wellness, Support & True Friends',
        category: 'Wellness & Global',
      },
      {
        label: 'Structured Problem-Solving, Casework & Analytical Skills',
        category: 'Hard Skills & Careers',
      },
      {
        label: 'Pitching Startups & Raising Venture Funding',
        category: 'Execution & Startups',
      },
    ],
  },
  {
    id: 'commitment',
    question: '3. What is your weekly commitment capability?',
    options: [
      {
        label: 'Highly consistent: Active weekly meetings',
        category: 'Execution & Startups',
      },
      {
        label: 'Flexible: Bi-weekly workshops & panels',
        category: 'Hard Skills & Careers',
      },
      {
        label: 'Casual: Weekend debates & open DMs',
        category: 'Wellness & Global',
      },
    ],
  },
];

interface StoredFinder {
  selections?: unknown;
}

function readInitialFinderSelections(): Array<string | null> {
  const raw = loadStoredJson<StoredFinder>(FINDER_KEY);
  if (
    Array.isArray(raw?.selections) &&
    raw.selections.length === FINDER_QUESTIONS.length
  ) {
    return raw.selections.map((s) => (typeof s === 'string' ? s : null));
  }
  return [null, null, null];
}

export function ToolsPage({onNavigate}: ToolsPageProps) {
  // Streak simulator (DEMO) following the verified Pauses-on-Loss ladder rules
  const initialStreak = useMemo(readInitialStreak, []);
  const [wins, setWins] = useState(initialStreak.wins);
  const [levelIndex, setLevelIndex] = useState(initialStreak.levelIndex);
  const [paused, setPaused] = useState(initialStreak.paused);
  const [feed, setFeed] = useState(initialStreak.feed);

  useEffect(() => {
    saveStoredJson(STREAK_KEY, {wins, levelIndex, paused, feed});
  }, [wins, levelIndex, paused, feed]);

  const currentLevelLabel =
    levelIndex >= 0 ? STREAK_LADDER_LEVELS[levelIndex].tier : 'Newcomer';

  const handleWinMatch = () => {
    const nextWins = wins + 1;
    const nextIndex = Math.min(
      STREAK_LADDER_LEVELS.length - 1,
      levelIndex + 1,
    );
    setWins(nextWins);
    setLevelIndex(nextIndex);
    setPaused(false);
    setFeed(
      `Demo win logged! Resumed to ${STREAK_LADDER_LEVELS[nextIndex].tier} (Demo win count: ${nextWins}).`,
    );
  };

  const handleLoseMatch = () => {
    setPaused(true);
    setFeed(
      `Streak paused on loss — your level (${currentLevelLabel}) stays saved! Your next win picks up right here.`,
    );
  };

  const handleResetStreak = () => {
    setWins(0);
    setLevelIndex(-1);
    setPaused(false);
    setFeed(
      'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.',
    );
    removeStoredKey(STREAK_KEY);
  };

  // LinkedIn post builder
  const [linkedIn, setLinkedIn] = useState<LinkedInDraft>(readInitialLinkedIn);
  const [copyFeedback, setCopyFeedback] = useState('');

  useEffect(() => {
    saveStoredJson(LINKEDIN_KEY, linkedIn);
  }, [linkedIn]);

  const selectedAccomplishment =
    LINKEDIN_ACCOMPLISHMENTS.find((a) => a.id === linkedIn.accomplishmentId) ??
    LINKEDIN_ACCOMPLISHMENTS[0];

  const builtPost = useMemo(() => {
    const parts = [
      selectedAccomplishment.opener,
      '',
      linkedIn.sentence.trim() ||
        'Add one sentence describing your win above.',
      '',
      'Grateful to keep showing up and practicing with peers at InteractUp.',
    ];
    if (linkedIn.hashtags.trim()) {
      parts.push('', linkedIn.hashtags.trim());
    }
    return parts.join('\n');
  }, [selectedAccomplishment, linkedIn.sentence, linkedIn.hashtags]);

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(builtPost);
      setCopyFeedback('Copied!');
    } catch {
      setCopyFeedback('Select the preview text below to copy manually.');
    }
  };

  // 3-question circle finder
  const [selections, setSelections] = useState<Array<string | null>>(
    readInitialFinderSelections,
  );
  const [showResult, setShowResult] = useState(() =>
    readInitialFinderSelections().every((s) => s !== null),
  );

  useEffect(() => {
    if (selections.some((s) => s !== null)) {
      saveStoredJson(FINDER_KEY, {selections});
    } else {
      removeStoredKey(FINDER_KEY);
    }
  }, [selections]);

  const allAnswered = selections.every((s) => s !== null);

  const recommendedCategory: GroupCategory = useMemo(() => {
    const counts: Record<GroupCategory, number> = {
      'Soft Skills & Stage': 0,
      'Hard Skills & Careers': 0,
      'Execution & Startups': 0,
      'Wellness & Global': 0,
    };
    selections.forEach((label, qIdx) => {
      const opt = FINDER_QUESTIONS[qIdx]?.options.find((o) => o.label === label);
      if (opt) {
        counts[opt.category] += qIdx === 1 ? 2 : 1; // priority weighs highest
      }
    });
    const entries = Object.entries(counts) as Array<[GroupCategory, number]>;
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
  }, [selections]);

  const recommendedGroups = useMemo(
    () => STUDENT_GROUPS.filter((g) => g.category === recommendedCategory),
    [recommendedCategory],
  );

  return (
    <main className="mx-auto w-full max-w-5xl space-y-16 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white">
      <header className="max-w-2xl">
        <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
          Interactive tools
        </p>
        <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
          Practice &amp; planning tools
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
          Open the Speaker Booth stage, try the Streak Simulator (demo), draft a
          LinkedIn post, or find your circle in 3 questions.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#FFB000] px-6 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
        >
          <span>Open Speaker Booth stage</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </header>

      {/* Streak Simulator (DEMO) + Verified Certificate Rules */}
      <section
        aria-labelledby="streak-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-14 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            DEMO — local simulation of the Streak Rewards Ladder
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <div className="flex flex-col items-center gap-1">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#23155B] text-[#FFB000] ring-2 ring-[#FFB000]/60 dark:bg-[#FFB000] dark:text-[#23155B] dark:ring-[#FFB000]/40"
              >
                <Award className="h-6 w-6" />
              </div>
              <span className="text-[11px] font-bold leading-none text-[#7D5600] dark:text-[#FFB000]">
                Demo badge
              </span>
            </div>
            <h2
              id="streak-heading"
              className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Certificate Streak System &amp; Simulator
            </h2>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Consistent winning requires extreme discipline. Win soft-skill
            competitions, fluency debates, and active showcases to move up the
            ladder and claim verified achievement certificates.
          </p>
        </div>

        {/* Verified certificate rules */}
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CERTIFICATE_RULES.map((rule) => (
            <li
              key={rule.title}
              className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <h3 className="font-display text-lg font-bold">{rule.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                {rule.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="hover-box space-y-6 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          {/* 6 verified ladder tiers */}
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {STREAK_LADDER_LEVELS.map((step, index) => {
              const reached = index <= levelIndex;
              const current = index === levelIndex;
              return (
                <li
                  key={step.tier}
                  className={`rounded-xl border p-3 text-center transition-colors duration-150 ${
                    current
                      ? 'border-[#FFB000] bg-[#FFB000]/20 text-[#23155B] dark:text-white'
                      : reached
                        ? 'border-[#23155B]/25 bg-[#F7F5FC] text-[#23155B] dark:border-white/25 dark:bg-[#2E1D74]/60 dark:text-white'
                        : 'border-[#23155B]/12 text-[#4B3D80] dark:border-white/12 dark:text-[#D8D1F2]'
                  }`}
                >
                  <p className="font-display text-sm font-bold">{step.tier}</p>
                  <p className="mt-0.5 text-xs leading-snug">{step.subtitle}</p>
                </li>
              );
            })}
          </ol>

          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                Current Level (demo)
              </dt>
              <dd className="font-display mt-1 text-2xl font-bold">
                {currentLevelLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                Win Streak (demo)
              </dt>
              <dd className="font-display mt-1 text-2xl font-bold tabular-nums">
                {wins}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                State (demo)
              </dt>
              <dd className="font-display mt-1 text-2xl font-bold">
                {paused ? 'Paused' : 'Active'}
              </dd>
            </div>
          </dl>

          <p
            role="status"
            aria-live="polite"
            className="rounded-xl bg-[#F7F5FC] p-3 text-sm text-[#23155B] dark:bg-[#140B38] dark:text-[#E8E2FA]"
          >
            {feed}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleWinMatch}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-6 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
            >
              Win Match
            </button>
            <button
              type="button"
              onClick={handleLoseMatch}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 px-6 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
            >
              Lose Match
            </button>
            <button
              type="button"
              onClick={handleResetStreak}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 px-4 text-[15px] text-[#3B2E70] underline underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
          <p className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
            Demo only — saved locally in your browser. Exact point thresholds
            between levels were in the unattached app.js file.
          </p>
        </div>
      </section>

      {/* LinkedIn Post Builder */}
      <section
        aria-labelledby="linkedin-builder-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-14 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <h2
            id="linkedin-builder-heading"
            className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
          >
            LinkedIn Portfolio Builder
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Convert your upskilling streaks and weekly casing wins into personal
            branding posts. Drafts stay saved in this browser.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <div className="hover-box space-y-5 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
            <div>
              <label
                htmlFor="li-accomplishment"
                className="block text-[15px] font-bold"
              >
                Select Your Accomplishment
              </label>
              <select
                id="li-accomplishment"
                value={linkedIn.accomplishmentId}
                onChange={(e) => {
                  const found = LINKEDIN_ACCOMPLISHMENTS.find(
                    (a) => a.id === e.target.value,
                  );
                  setLinkedIn((prev) => ({
                    ...prev,
                    accomplishmentId: e.target.value,
                    hashtags: found ? found.tags : prev.hashtags,
                  }));
                }}
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white"
              >
                {LINKEDIN_ACCOMPLISHMENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="li-sentence"
                className="block text-[15px] font-bold"
              >
                Describe Your Win in 1 Sentence
              </label>
              <textarea
                id="li-sentence"
                rows={4}
                value={linkedIn.sentence}
                onChange={(e) =>
                  setLinkedIn((prev) => ({...prev, sentence: e.target.value}))
                }
                placeholder={LINKEDIN_DEFAULT_SENTENCE}
                className="mt-2 w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 py-3 text-base text-[#23155B] placeholder:text-[#6B5D9E] focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
              />
            </div>

            <div>
              <label
                htmlFor="li-hashtags"
                className="block text-[15px] font-bold"
              >
                Hashtags (optional)
              </label>
              <input
                id="li-hashtags"
                type="text"
                value={linkedIn.hashtags}
                onChange={(e) =>
                  setLinkedIn((prev) => ({...prev, hashtags: e.target.value}))
                }
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setLinkedIn(DEFAULT_LINKEDIN);
                setCopyFeedback('');
                removeStoredKey(LINKEDIN_KEY);
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-[#3B2E70] underline underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Reset builder</span>
            </button>
          </div>

          <div className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-6 dark:border-white/15 dark:bg-[#1E124F]">
            <div>
              <p className="font-display text-sm font-bold text-[#23155B] dark:text-white">
                InteractUp Student Builder
              </p>
              <p className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                Upskilling in Soft Skills &amp; Impromptu Debating
              </p>
            </div>
            <pre className="min-h-[180px] whitespace-pre-wrap break-words rounded-xl border border-[#23155B]/12 bg-[#F7F5FC] p-4 font-sans text-[15px] leading-relaxed text-[#23155B] dark:border-white/12 dark:bg-[#140B38] dark:text-white">
              {builtPost}
            </pre>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleCopyPost()}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#FFB000] px-6 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
              >
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Copy Post Content</span>
              </button>
              {copyFeedback && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                >
                  {copyFeedback}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Question Circle Finder */}
      <section
        aria-labelledby="circle-finder-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-14 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <h2
            id="circle-finder-heading"
            className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Find your perfect circle
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Answer 3 brief questions to determine which InteractUp initiatives
            suit your immediate goals.
          </p>
        </div>

        <div className="hover-box space-y-6 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:p-8 dark:border-white/15 dark:bg-[#1E124F]">
          {FINDER_QUESTIONS.map((q, qIndex) => (
            <fieldset key={q.id} className="space-y-3">
              <legend className="text-base font-bold">{q.question}</legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((opt) => {
                  const selected = selections[qIndex] === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setShowResult(false);
                        setSelections((prev) => {
                          const next = [...prev];
                          next[qIndex] = opt.label;
                          return next;
                        });
                      }}
                      className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-[15px] transition-colors duration-150 ${
                        selected
                          ? 'border-[#FFB000] bg-[#FFB000]/18 font-bold text-[#23155B] dark:bg-[#2E1D74] dark:text-white'
                          : 'border-[#23155B]/15 bg-[#F7F5FC] text-[#23155B] hover:border-[#FFB000] dark:border-white/15 dark:bg-[#140B38] dark:text-[#E8E2FA] dark:hover:border-[#FFB000]'
                      }`}
                    >
                      <span className="min-w-0 break-words">{opt.label}</span>
                      {selected && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#7D5600] dark:text-[#FFB000]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setShowResult(true)}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-7 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Your curated initiatives match
            </button>

            <button
              type="button"
              onClick={() => {
                setSelections([null, null, null]);
                setShowResult(false);
                removeStoredKey(FINDER_KEY);
              }}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 px-4 text-[15px] text-[#3B2E70] underline underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Restart Quiz</span>
            </button>
          </div>

          {showResult && allAnswered && (
            <div className="border-t border-[#23155B]/15 pt-6 dark:border-white/15">
              <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                Matched track: {recommendedCategory}
              </p>
              <ul className="mt-4 divide-y divide-[#23155B]/12 dark:divide-white/12">
                {recommendedGroups.map((group) => (
                  <li
                    key={group.id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#7D5600] dark:text-[#FFB000]">
                        {group.kicker}
                      </p>
                      <h3 className="font-display text-lg font-bold break-words">
                        {group.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#3B2E70] dark:text-[#E8E2FA]">
                        {group.description}
                      </p>
                    </div>
                    <a
                      href={COMMUNITY_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-[#23155B]/25 px-5 text-sm font-bold text-[#23155B] hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000] sm:self-center"
                    >
                      <span>Ask on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
