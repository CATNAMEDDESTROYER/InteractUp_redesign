import {ChevronDown} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  BEHAVIOURAL_TRACKING_DIMENSIONS,
  CORE_COMPETENCIES,
  FEATURED_MONUMENTS,
  IMMERSION_DEFAULT_DAYS,
  IMMERSION_DEFAULT_STUDENTS,
  IMMERSION_HERO_STATS,
  IMMERSION_IMAGES,
  IMMERSION_MAX_DAYS,
  IMMERSION_MAX_STUDENTS,
  IMMERSION_MIN_DAYS,
  IMMERSION_MIN_STUDENTS,
  IMMERSION_STARTING_RATE,
  IMMERSION_STUDENTS_STEP,
  ITINERARY_DAYS,
  LEARNING_OUTCOMES,
  MARKET_CHALLENGE_SKILLS,
  MIND_GAMES,
  MIND_GAME_CATEGORIES,
  MORE_DELHI_DESTINATIONS,
  PEDAGOGY_STAGES,
  PROGRAMME_INCLUSIONS,
  WORKSHOP_FORMATS,
  type ItineraryDayId,
  type MindGameCategory,
} from '../data/immersionData';
import {ImmersionProposalForm} from './ImmersionProposalForm';
import {QuickApplyModal} from './QuickApplyModal';

interface ImmersionPageProps {
  proposalModalOpen?: boolean;
  onProposalModalOpenChange?: (open: boolean) => void;
}

export function ImmersionPage({
  proposalModalOpen,
  onProposalModalOpenChange,
}: ImmersionPageProps = {}) {
  const [activeGameCategory, setActiveGameCategory] =
    useState<MindGameCategory>('all');
  const [selectedGameTitle, setSelectedGameTitle] = useState<string>(
    MIND_GAMES[0].title,
  );
  const [showMoreDelhi, setShowMoreDelhi] = useState(false);
  const [activeDayId, setActiveDayId] = useState<ItineraryDayId>('1');

  const [students, setStudents] = useState<number>(IMMERSION_DEFAULT_STUDENTS);
  const [days, setDays] = useState<number>(IMMERSION_DEFAULT_DAYS);

  const [internalModalOpen, setInternalModalOpen] = useState(false);
  const modalOpen = proposalModalOpen ?? internalModalOpen;
  const setModalOpen = (next: boolean) => {
    setInternalModalOpen(next);
    onProposalModalOpenChange?.(next);
  };

  const filteredGames = useMemo(() => {
    if (activeGameCategory === 'all') {
      return MIND_GAMES;
    }
    return MIND_GAMES.filter((game) => game.category === activeGameCategory);
  }, [activeGameCategory]);

  const activeGame = useMemo(() => {
    return (
      filteredGames.find((game) => game.title === selectedGameTitle) ??
      filteredGames[0]
    );
  }, [filteredGames, selectedGameTitle]);

  const activeDay = useMemo(() => {
    return (
      ITINERARY_DAYS.find((day) => day.id === activeDayId) ?? ITINERARY_DAYS[0]
    );
  }, [activeDayId]);

  const perStudentEstimate = IMMERSION_STARTING_RATE * days;
  const totalCohortEstimate = perStudentEstimate * students;

  const openProposalModal = () => {
    setModalOpen(true);
  };

  const handleSelectGameCategory = (category: MindGameCategory) => {
    setActiveGameCategory(category);
    const nextList =
      category === 'all'
        ? MIND_GAMES
        : MIND_GAMES.filter((game) => game.category === category);
    if (nextList.length > 0 && !nextList.some((g) => g.title === selectedGameTitle)) {
      setSelectedGameTitle(nextList[0].title);
    }
  };

  const handleScrollToInvestment = () => {
    const el = document.getElementById('investment');
    el?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white">
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-6">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            Institutional Experiential Learning • New Delhi
          </p>
          <h1 className="font-display text-[clamp(2rem,5vw,3.35rem)] font-bold leading-[1.06] tracking-tight [text-wrap:balance]">
            Where academic theory meets{' '}
            <span className="italic text-[#7D5600] dark:text-[#FFB000]">
              real-world
            </span>{' '}
            execution.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
            InteractUp partners with universities and colleges to deliver
            customizable, multi-day immersion programmes in New Delhi—combining
            live market challenges, strategic mind games, and structured
            behavioural observation.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={openProposalModal}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-6 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
            >
              Partner With Us
            </button>
            <button
              type="button"
              onClick={handleScrollToInvestment}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 px-6 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
            >
              Estimate Cohort Investment
            </button>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-t border-[#23155B]/15 pt-6 sm:grid-cols-4 dark:border-white/15">
            {IMMERSION_HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-bold tracking-wide text-[#4B3D80] uppercase dark:text-[#D8D1F2]">
                  {stat.label}
                </dt>
                <dd className="font-display mt-0.5 text-sm font-bold tabular-nums text-[#23155B] dark:text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-2.5 lg:col-span-6">
          <div className="hover-box overflow-hidden rounded-2xl border border-[#23155B]/15 bg-white shadow-sm dark:border-white/15 dark:bg-[#1E124F]">
            <img
              src={IMMERSION_IMAGES.heroWorkshop}
              alt="University students collaborating in an experiential leadership workshop"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
          <p className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
            <span>Practical Learning • Real-World Exposure • Personal Growth</span>
            <span>Customizable per department</span>
          </p>
        </div>
      </section>

      {/* Section 01: Pedagogy & 12 Core Competencies */}
      <section
        id="pedagogy"
        aria-labelledby="pedagogy-heading"
        className="space-y-8 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
              01 — Pedagogical Architecture
            </p>
            <h2
              id="pedagogy-heading"
              className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Designed for Deans, IQAC &amp; Placement Cells
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#3B2E70] lg:col-span-5 dark:text-[#E8E2FA]">
            Every module follows a four-stage experiential learning
            cycle—ensuring students do not merely participate in activities, but
            internalize habits of leadership and rigour.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PEDAGOGY_STAGES.map((stage) => (
            <li
              key={stage.step}
              className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <p className="font-display text-sm font-bold text-[#7D5600] tabular-nums dark:text-[#FFB000]">
                {stage.step}
              </p>
              <h3 className="font-display mt-1 text-lg font-bold leading-snug">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-bold">
              Core Competencies &amp; Technical Capabilities
            </h3>
            <p className="text-xs font-bold text-[#4B3D80] dark:text-[#D8D1F2]">
              Calibrated for Management, Engineering, Law &amp; Liberal Arts
              cohorts
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_COMPETENCIES.map((skill) => (
              <li
                key={skill}
                className="hover-box rounded-xl border border-[#23155B]/12 bg-[#F7F5FC] px-3.5 py-2.5 text-sm font-bold text-[#23155B] dark:border-white/12 dark:bg-[#140B38] dark:text-[#E8E2FA]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 02: Workshops & Behavioural Tracking */}
      <section
        id="workshops"
        aria-labelledby="workshops-heading"
        className="space-y-8 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="hover-box overflow-hidden rounded-2xl border border-[#23155B]/15 bg-white lg:col-span-5 dark:border-white/15 dark:bg-[#1E124F]">
            <img
              src={IMMERSION_IMAGES.pitchStage}
              alt="Student delivering a persuasive business pitch on stage"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                02 — Workshops &amp; Performance Arenas
              </p>
              <h2
                id="workshops-heading"
                className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                High-Accountability Stages
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                Expert-led sessions on Personality Development, Youth
                Empowerment, Soft Skills, and Personal Effectiveness paired with
                competitive formats:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WORKSHOP_FORMATS.map((item) => (
                <div
                  key={item.title}
                  className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
                >
                  <h3 className="font-display text-base font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hover-box space-y-5 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
              Assessment System
            </p>
            <h3 className="font-display mt-1 text-xl font-bold sm:text-2xl">
              Individual Tracking &amp; InteractUp Credits
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              Participants are observed across behavioural dimensions beyond
              classroom exams. Performance across every round earns{' '}
              <strong>InteractUp Credits</strong>—our exclusive fictional
              currency driving strategic resource allocation, accountability,
              and final honours.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {BEHAVIOURAL_TRACKING_DIMENSIONS.map((dim) => (
              <li
                key={dim}
                className="hover-box rounded-xl border border-[#23155B]/12 bg-[#F7F5FC] px-3.5 py-2.5 text-sm font-bold text-[#23155B] dark:border-white/12 dark:bg-[#140B38] dark:text-[#E8E2FA]"
              >
                {dim}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 03: Real Delhi Market Challenge & Mind Games Explorer */}
      <section
        id="simulations"
        aria-labelledby="simulations-heading"
        className="space-y-12 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                03 — Flagship Field Simulation
              </p>
              <h2
                id="simulations-heading"
                className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                The Real Delhi Market Challenge
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                Teams receive a starting seed amount and are challenged to
                multiply its value through real-world tasks in a live market
                environment—applying{' '}
                <strong>
                  unit economics, customer discovery, technical problem-solving,
                  and live negotiation
                </strong>
                .
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {MARKET_CHALLENGE_SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="hover-box rounded-xl border border-[#23155B]/15 bg-white px-4 py-3 text-sm font-bold text-[#23155B] dark:border-white/15 dark:bg-[#1E124F] dark:text-[#E8E2FA]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="hover-box overflow-hidden rounded-2xl border border-[#23155B]/15 bg-white lg:col-span-5 dark:border-white/15 dark:bg-[#1E124F]">
            <img
              src={IMMERSION_IMAGES.marketChallenge}
              alt="Students strategizing outdoors during the Real Delhi Market Challenge"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        {/* Split-Pane Mind Games Explorer */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                Strategic &amp; Technical Competitions
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold tracking-tight">
                Curated Mind Games &amp; Applied Arenas
              </h3>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter mind games"
            >
              {MIND_GAME_CATEGORIES.map((cat) => {
                const active = activeGameCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectGameCategory(cat.id)}
                    className={`min-h-[44px] cursor-pointer rounded-full border px-4 text-xs font-bold transition-colors duration-150 ${
                      active
                        ? 'border-[#FFB000] bg-[#FFB000] text-[#23155B]'
                        : 'border-[#23155B]/20 bg-white text-[#23155B] hover:border-[#FFB000] dark:border-white/20 dark:bg-[#1E124F] dark:text-[#E8E2FA]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-6">
              {filteredGames.map((game, index) => {
                const isSelected = activeGame.title === game.title;
                return (
                  <button
                    key={game.title}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedGameTitle(game.title)}
                    className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm ${
                      isSelected
                        ? 'border-[#FFB000] bg-[#23155B] text-white dark:bg-[#FFB000] dark:text-[#23155B]'
                        : 'hover-box border-[#23155B]/15 bg-white text-[#23155B] dark:border-white/15 dark:bg-[#1E124F] dark:text-[#E8E2FA]'
                    }`}
                  >
                    <span className="min-w-0 truncate font-bold">
                      {String(index + 1).padStart(2, '0')}. {game.title}
                    </span>
                    <span
                      className={`shrink-0 text-[11px] font-bold ${
                        isSelected
                          ? 'text-[#FFB000] dark:text-[#23155B]'
                          : 'text-[#4B3D80] dark:text-[#D8D1F2]'
                      }`}
                    >
                      {game.focus}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hover-box flex flex-col overflow-hidden rounded-2xl border border-[#23155B]/15 bg-white lg:col-span-6 dark:border-white/15 dark:bg-[#1E124F]">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFEBF9] dark:bg-[#140B38]">
                <img
                  src={IMMERSION_IMAGES.mindGames}
                  alt="Students solving strategic mind games and sealed briefs"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                      {activeGame.focus}
                    </span>
                    <span className="rounded-full border border-[#23155B]/20 px-2.5 py-0.5 text-xs font-bold text-[#4B3D80] dark:border-white/20 dark:text-[#D8D1F2]">
                      Fit: {activeGame.fit}
                    </span>
                  </div>
                  <h4 className="font-display text-2xl font-bold">
                    {activeGame.title}
                  </h4>
                  <p className="text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {activeGame.description}
                  </p>
                </div>
                <p className="border-t border-[#23155B]/12 pt-4 text-xs text-[#4B3D80] dark:border-white/12 dark:text-[#D8D1F2]">
                  And many more custom formats—calibrated to your
                  department&apos;s academic goals before the cohort arrives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Delhi Sightseeing & Cultural Evenings */}
      <section
        id="delhi"
        aria-labelledby="delhi-heading"
        className="space-y-8 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
            04 — City &amp; Cultural Exposure
          </p>
          <h2
            id="delhi-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Delhi Sightseeing &amp; Iconic Landmarks
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Curated heritage, governance, and commercial landmarks across New
            Delhi—tailored to your cohort&apos;s academic focus and total
            immersion days.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {FEATURED_MONUMENTS.map((monument, index) => (
            <article
              key={monument.name}
              className={`hover-box flex flex-col overflow-hidden rounded-2xl border border-[#23155B]/15 bg-white sm:flex-row dark:border-white/15 dark:bg-[#1E124F] ${
                index === 4 ? 'md:col-span-2' : ''
              }`}
            >
              <div
                className={`shrink-0 sm:w-44 ${
                  index === 4 ? 'md:w-64' : 'md:w-48'
                }`}
              >
                <img
                  src={monument.image}
                  alt={monument.name}
                  loading="lazy"
                  className="h-44 w-full object-cover sm:h-full"
                />
              </div>
              <div className="flex flex-col justify-center p-5">
                <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                  {monument.tag}
                </p>
                <h3 className="font-display mt-1 text-lg font-bold">
                  {monument.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {monument.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="space-y-4">
          <button
            type="button"
            aria-expanded={showMoreDelhi}
            onClick={() => setShowMoreDelhi((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#23155B]/25 bg-white px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:bg-[#1E124F] dark:text-white dark:hover:border-[#FFB000]"
          >
            <span>
              {showMoreDelhi
                ? 'Show Fewer Destinations'
                : 'See More Destinations (+7)'}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                showMoreDelhi ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showMoreDelhi && (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {MORE_DELHI_DESTINATIONS.map((place) => (
                <div
                  key={place.name}
                  className="hover-box rounded-xl border border-[#23155B]/15 bg-white p-4 dark:border-white/15 dark:bg-[#1E124F]"
                >
                  <p className="text-[11px] font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                    {place.tag}
                  </p>
                  <h3 className="font-display mt-1 text-base font-bold">
                    {place.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {place.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cultural Evenings & Post-Immersion Pathways */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="hover-box overflow-hidden rounded-2xl border border-[#23155B]/15 bg-white lg:col-span-5 dark:border-white/15 dark:bg-[#1E124F]">
            <img
              src={IMMERSION_IMAGES.liveMusicEvening}
              alt="University students at an acoustic live music evening and awards celebration"
              loading="lazy"
              className="h-full min-h-[240px] w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="hover-box space-y-3 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
              <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                Evenings &amp; Celebration
              </p>
              <h3 className="font-display text-xl font-bold">
                Live Music, Jam &amp; Grand Finale
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                <li>
                  <strong className="text-[#23155B] dark:text-white">
                    Live Singer &amp; Jamming:
                  </strong>{' '}
                  Invited artist performance followed by an interactive student
                  sing-along.
                </li>
                <li>
                  <strong className="text-[#23155B] dark:text-white">
                    Open-Stage Showcase:
                  </strong>{' '}
                  Informal platform for student expression and cross-team
                  bonding.
                </li>
                <li>
                  <strong className="text-[#23155B] dark:text-white">
                    Grand Finale &amp; Awards:
                  </strong>{' '}
                  Recognition of standout performers and InteractUp Credit
                  honours.
                </li>
              </ul>
            </div>

            <div className="hover-box hover-box-dark space-y-3 rounded-2xl border border-transparent bg-[#23155B] p-6 text-white dark:border-[#FFB000]/30 dark:bg-[#110930]">
              <p className="text-xs font-bold tracking-wide text-[#FFB000] uppercase">
                Beyond The Immersion
              </p>
              <h3 className="font-display text-xl font-bold">
                Post-Immersion Pathways
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-[#E8E2FA]">
                <li>
                  <strong className="text-white">
                    International Youth Summit (Dec Edition):
                  </strong>{' '}
                  Global themes, discussions, and cross-university
                  collaboration.
                </li>
                <li>
                  <strong className="text-white">
                    Special Winners&apos; Arena:
                  </strong>{' '}
                  Top performers compete alongside winners from other InteractUp
                  platforms.
                </li>
              </ul>
              <p className="pt-1 text-xs text-[#D8D1F2]">
                Subject to respective event eligibility &amp; selection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Flexible & Extendable Itinerary */}
      <section
        id="itinerary"
        aria-labelledby="itinerary-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-12 dark:border-white/10"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
            05 — Modular Schedule
          </p>
          <h2
            id="itinerary-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Flexible &amp; Extendable Programme Structure
          </h2>
          <p className="mt-2 text-[15px] text-[#3B2E70] dark:text-[#E8E2FA]">
            Start with our signature 2-day core or extend up to 7 days with
            industry visits, technical sprints, and deeper Delhi circuits.
          </p>
        </div>

        <div
          className="flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Immersion schedule days"
        >
          {ITINERARY_DAYS.map((day) => {
            const active = day.id === activeDayId;
            return (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveDayId(day.id)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-5 text-sm font-bold transition-colors duration-150 ${
                  active
                    ? 'border-[#FFB000] bg-[#FFB000] text-[#23155B]'
                    : 'border-[#23155B]/20 bg-white text-[#23155B] hover:border-[#FFB000] dark:border-white/20 dark:bg-[#1E124F] dark:text-[#E8E2FA]'
                }`}
              >
                {day.tabLabel}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="hover-box mx-auto max-w-4xl rounded-2xl border border-[#23155B]/15 bg-white p-6 sm:p-8 dark:border-white/15 dark:bg-[#1E124F]"
        >
          <h3 className="font-display text-xl font-bold sm:text-2xl">
            {activeDay.title}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {activeDay.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FFB000]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 06: Cohort Budget Estimator & Inclusions */}
      <section
        id="investment"
        aria-labelledby="investment-heading"
        className="grid grid-cols-1 gap-6 border-t border-[#23155B]/12 pt-12 lg:grid-cols-12 dark:border-white/10"
      >
        <div className="hover-box hover-box-dark space-y-6 rounded-2xl border border-transparent bg-[#23155B] p-6 text-white sm:p-8 lg:col-span-6 dark:border-white/15 dark:bg-[#110930]">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#FFB000] uppercase">
              06 — Institutional Investment
            </p>
            <h2
              id="investment-heading"
              className="font-display mt-1 text-2xl font-bold sm:text-3xl"
            >
              Cohort Budget Estimator
            </h2>
            <p className="mt-2 text-sm text-[#E8E2FA]">
              All-inclusive programmes{' '}
              <strong className="text-white">
                starting from ₹3,000 per student per day
              </strong>
              .
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-sm">
                <label htmlFor="calc-students" className="font-bold">
                  Cohort Size
                </label>
                <span className="font-display font-bold text-[#FFB000] tabular-nums">
                  {students} students
                </span>
              </div>
              <input
                id="calc-students"
                type="range"
                min={IMMERSION_MIN_STUDENTS}
                max={IMMERSION_MAX_STUDENTS}
                step={IMMERSION_STUDENTS_STEP}
                value={students}
                onChange={(event) => setStudents(Number(event.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#FFB000]"
              />
              <div className="flex items-center justify-between text-xs text-[#D8D1F2]">
                <span>{IMMERSION_MIN_STUDENTS} students</span>
                <span>{IMMERSION_MAX_STUDENTS} students</span>
              </div>
              <p className="text-xs text-[#D8D1F2]">
                Final cohort size to be confirmed by InteractUp.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-sm">
                <label htmlFor="calc-days" className="font-bold">
                  Immersion Duration (Extendable)
                </label>
                <span className="font-display font-bold text-[#FFB000] tabular-nums">
                  {days} days
                </span>
              </div>
              <input
                id="calc-days"
                type="range"
                min={IMMERSION_MIN_DAYS}
                max={IMMERSION_MAX_DAYS}
                step={1}
                value={days}
                onChange={(event) => setDays(Number(event.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#FFB000]"
              />
              <div className="flex justify-between text-xs text-[#D8D1F2]">
                <span>2 Days</span>
                <span>4 Days</span>
                <span>7 Days</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-white/15 bg-white/5 p-5">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="text-[#D8D1F2]">Starting rate per student</span>
              <span className="font-display text-lg font-bold text-white tabular-nums">
                ₹{perStudentEstimate.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3 border-t border-white/15 pt-3">
              <span className="text-sm font-bold text-[#E8E2FA]">
                Estimated Cohort Total (Starting)
              </span>
              <span className="font-display text-2xl font-bold text-[#FFB000] tabular-nums sm:text-3xl">
                ₹{totalCohortEstimate.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#D8D1F2]">
            Final institutional quotes scale with accommodation tier, custom
            technical workshops, and extended Delhi/NCR industry visits.
          </p>

          <button
            type="button"
            onClick={openProposalModal}
            className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-6 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
          >
            Request Tailored Proposal
          </button>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-6">
          <div className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
            <h3 className="font-display text-xl font-bold">
              All-Inclusive Programme Coverage
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PROGRAMME_INCLUSIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#3B2E70] dark:text-[#E8E2FA]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FFB000]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hover-box space-y-4 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
            <h3 className="font-display text-xl font-bold">
              Institutional &amp; Student Learning Outcomes
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {LEARNING_OUTCOMES.map((outcome) => (
                <li
                  key={outcome}
                  className="hover-box rounded-xl border border-[#23155B]/12 bg-[#F7F5FC] px-3.5 py-2.5 text-sm font-bold text-[#23155B] dark:border-white/12 dark:bg-[#140B38] dark:text-[#E8E2FA]"
                >
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <QuickApplyModal
        open={modalOpen}
        titleId="immersion-proposal-title"
        title="Request University Proposal"
        onClose={() => setModalOpen(false)}
      >
        <ImmersionProposalForm
          syncedCohortSize={students}
          syncedDays={days}
          onDone={() => setModalOpen(false)}
        />
      </QuickApplyModal>
    </main>
  );
}
