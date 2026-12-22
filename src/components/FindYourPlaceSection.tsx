import {
  ArrowUpRight,
  Brain,
  Briefcase,
  ClipboardCheck,
  Compass,
  Drama,
  Globe,
  HeartHandshake,
  Linkedin,
  Mic,
  Rocket,
  Sparkles,
  Users,
  Volume2,
  type LucideIcon,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {
  COMMUNITY_WHATSAPP_URL,
  GROUP_FILTERS,
  STUDENT_GROUPS,
  type GroupCategory,
  type GroupFilter,
} from '../data/interactUpData';
import {loadStoredJson, saveStoredJson} from '../utils/storage';

const INITIATIVE_ICONS: Record<string, LucideIcon> = {
  'core-student-community': Users,
  'interactup-professionals': Briefcase,
  'fluency-weekend': Volume2,
  'mind-nutrients': Brain,
  'live-projects': ClipboardCheck,
  'inspire-talk': Mic,
  'theatre-group': Drama,
  'linkedin-branding': Linkedin,
  'blueprint-syndicate': Compass,
  'startup-group': Rocket,
  'connect-circle': Sparkles,
  'interactup-social': HeartHandshake,
  'interactup-international': Globe,
};

const CATEGORY_CARD_STYLES: Record<GroupCategory, string> = {
  'Soft Skills & Stage':
    'bg-[#23155B] text-[#FFB000] dark:bg-[#FFB000] dark:text-[#23155B]',
  'Hard Skills & Careers':
    'bg-[#311F7A] text-[#FFD066] dark:bg-[#3A258C] dark:text-[#FFD066]',
  'Execution & Startups':
    'bg-[#FFB000] text-[#23155B] dark:bg-[#E09B00] dark:text-[#140B38]',
  'Wellness & Global':
    'bg-[#EFEBF9] text-[#23155B] ring-1 ring-[#23155B]/15 dark:bg-[#1E124F] dark:text-[#FFB000] dark:ring-white/15',
};

const FILTER_STORAGE_KEY = 'interactup:group-filter';

function readInitialFilter(): GroupFilter {
  const saved = loadStoredJson<unknown>(FILTER_STORAGE_KEY);
  if (
    typeof saved === 'string' &&
    (GROUP_FILTERS as readonly string[]).includes(saved)
  ) {
    return saved as GroupFilter;
  }
  return 'All';
}

export function FindYourPlaceSection() {
  const [activeFilter, setActiveFilter] = useState<GroupFilter>(readInitialFilter);

  useEffect(() => {
    saveStoredJson(FILTER_STORAGE_KEY, activeFilter);
  }, [activeFilter]);

  const visibleGroups = useMemo(() => {
    if (activeFilter === 'All') {
      return STUDENT_GROUPS;
    }
    return STUDENT_GROUPS.filter((group) => group.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="find-your-place"
      aria-labelledby="find-your-place-heading"
      className="w-full"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-bold text-[#7D5600] sm:text-base dark:text-[#FFB000]">
          13 initiatives
        </p>
        <h2
          id="find-your-place-heading"
          className="font-display mt-1 text-[clamp(1.65rem,4vw,2.4rem)] font-bold leading-tight tracking-tight text-[#23155B] [text-wrap:balance] dark:text-white"
        >
          Find your place
        </h2>
        <p className="mt-2.5 text-base leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
          Choose what you want to focus on and explore the circles inside the
          community.
        </p>
      </div>

      <div
        className="mt-7 flex flex-wrap gap-2.5"
        role="group"
        aria-label="Filter community circles"
      >
        {GROUP_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border px-5 text-[15px] whitespace-nowrap transition-colors duration-150 ${
                isActive
                  ? 'border-[#FFB000] bg-[#FFB000] font-bold text-[#23155B]'
                  : 'border-[#23155B]/20 bg-white text-[#23155B] hover:border-[#FFB000] dark:border-white/20 dark:bg-[#140B38] dark:text-[#E8E2FA] dark:hover:border-[#FFB000] dark:hover:text-white'
              }`}
            >
              {filter === 'All' ? 'All Initiatives (13)' : filter}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visibleGroups.length}{' '}
        {visibleGroups.length === 1 ? 'group' : 'groups'}
        {activeFilter === 'All' ? '' : ` in ${activeFilter}`}.
      </p>

      <ul className="mt-7 divide-y divide-[#23155B]/15 border-y border-[#23155B]/15 dark:divide-white/15 dark:border-white/15">
        {visibleGroups.map((group) => {
          const Icon = INITIATIVE_ICONS[group.id] ?? Users;
          const cardStyle = CATEGORY_CARD_STYLES[group.category];
          return (
            <li
              key={group.id}
              className="hover-box flex flex-col gap-4 rounded-xl px-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-4"
            >
              <div className="flex min-w-0 flex-1 items-start gap-4">
                <div
                  aria-hidden="true"
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${cardStyle}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                    {group.kicker}
                    {activeFilter === 'All' ? ` · ${group.category}` : ''}
                  </p>
                  <h3 className="font-display mt-0.5 break-words text-lg font-bold leading-snug text-[#23155B] sm:text-xl dark:text-white">
                    {group.name}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {group.description}
                  </p>
                </div>
              </div>

            <a
              href={COMMUNITY_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ask about ${group.name} on WhatsApp`}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#23155B]/25 px-5 text-[15px] font-bold text-[#23155B] whitespace-nowrap transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000] dark:hover:text-[#FFB000] sm:self-center"
            >
              <span>Ask on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
