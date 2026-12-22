import {ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import {buildWhatsAppEnquiryUrl} from '../data/interactUpData';
import {
  COLLABORATION_OPTIONS,
  COLLEGE_BENEFITS,
  LIVE_PROJECT_CITIES,
} from '../data/siteContent';
import type {AppRoute} from '../hooks/useHashRoute';
import {CollegesSection} from './CollegesSection';
import {CompaniesSection} from './CompaniesSection';
import {QuickApplyModal} from './QuickApplyModal';

interface LiveProjectsCollegesPageProps {
  onNavigate?: (route: AppRoute) => void;
}

interface TrackCard {
  icon: string;
  title: string;
  text: string;
  tag: string;
  projectType: string;
}

const INTERACTIVE_TRACKS: readonly TrackCard[] = [
  {
    icon: '🕵️',
    title: 'Mystery Audit',
    text: 'Pan-India store, branch & customer experience audits',
    tag: 'Past Live Project',
    projectType: 'Mystery audit',
  },
  {
    icon: '🏢',
    title: 'Fixed Asset Audit',
    text: 'Physical asset verification, tagging & location reconciliation',
    tag: 'Past Live Project',
    projectType: 'Fixed asset audit',
  },
  {
    icon: '📦',
    title: 'Stock Audit',
    text: 'Warehouse & retail physical inventory verification',
    tag: 'Past Live Project',
    projectType: 'Stock audit',
  },
  {
    icon: '📊',
    title: 'Pan-India Market & Youth Research',
    text: 'Primary field surveys, retail checks & youth consumer insights',
    tag: 'Pan-India Track',
    projectType: 'Market and youth research',
  },
  {
    icon: '📣',
    title: 'Campus Activation & Youth Awareness',
    text: '45+ campus outreach, product launches & brand awareness drives',
    tag: 'Pan-India Track',
    projectType: 'Campus activation',
  },
  {
    icon: '🤝',
    title: 'Corporate Collaborations & Competitions',
    text: 'Custom corporate collaborations, case leagues & managed competitions',
    tag: 'Pan-India Track',
    projectType: 'Branded competition',
  },
];

export function LiveProjectsCollegesPage({
  onNavigate,
}: LiveProjectsCollegesPageProps) {
  const [selectedTrackTitle, setSelectedTrackTitle] = useState<string | null>(
    null,
  );
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [presetProjectType, setPresetProjectType] = useState<
    string | undefined
  >(undefined);

  const selectedTrack =
    INTERACTIVE_TRACKS.find((track) => track.title === selectedTrackTitle) ??
    null;

  const handleOpenEnquiry = (projectType?: string) => {
    setPresetProjectType(projectType);
    setEnquiryOpen(true);
  };

  const handleMeetCommittees = () => {
    if (!onNavigate) {
      return;
    }
    onNavigate('/community');
    window.setTimeout(() => {
      document
        .getElementById('committee-heading')
        ?.scrollIntoView({behavior: 'smooth'});
    }, 120);
  };

  return (
    <div className="w-full text-[#23155B] dark:text-white">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-12 sm:px-8 sm:pt-16 print:hidden">
        <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
          Live Projects &amp; Colleges
        </p>
        <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
          Hands-on live projects &amp; campus chapters
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
          Bridging academics and the real corporate world—our vetted pan-India
          cohorts of multidisciplinary student leaders across all branches
          execute structured on-ground assignments across Indian cities.
        </p>

        {/* Verified Pan-India City Reach */}
        <div className="mt-6 flex flex-wrap gap-2">
          {LIVE_PROJECT_CITIES.map((city) => (
            <span
              key={city}
              className="rounded-lg border border-[#23155B]/15 bg-white px-3 py-1.5 text-sm font-bold text-[#23155B] dark:border-white/15 dark:bg-[#1E124F] dark:text-[#E8E2FA]"
            >
              {city}
            </span>
          ))}
        </div>
      </div>

      {/* All 6 Live Project Tracks (interactive preview) */}
      <section
        aria-labelledby="tracks-overview-heading"
        className="border-t border-[#23155B]/12 bg-[#F7F5FC] px-5 py-14 sm:px-8 dark:border-white/10 dark:bg-[#180E42] print:hidden"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleOpenEnquiry()}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-6 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
            >
              EXPLORE LIVE PROJECT COLLABORATIONS →
            </button>
            <button
              type="button"
              onClick={handleMeetCommittees}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 bg-white px-6 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:bg-[#1E124F] dark:text-white dark:hover:border-[#FFB000]"
            >
              MEET NATIONAL COMMITTEES
            </button>
          </div>

          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
              Pan-India Reach (45+ Cities)
            </p>
            <h2
              id="tracks-overview-heading"
              className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Past &amp; Active Live Project Tracks
            </h2>
            <p className="mt-1.5 text-sm text-[#4B3D80] dark:text-[#D8D1F2]">
              Click any track to preview.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INTERACTIVE_TRACKS.map((track) => {
              const isSelected = selectedTrack?.title === track.title;
              return (
                <li key={track.title}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTrackTitle(track.title)}
                    className={`hover-box flex h-full min-h-[132px] w-full cursor-pointer flex-col items-start gap-2 rounded-2xl border p-5 text-left focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] ${
                      isSelected
                        ? 'border-[#FFB000] bg-[#FFB000]/16 text-[#23155B] dark:bg-[#2E1D74] dark:text-white'
                        : 'border-[#23155B]/15 bg-white text-[#23155B] dark:border-white/15 dark:bg-[#1E124F] dark:text-white'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-2xl leading-none" aria-hidden="true">
                        {track.icon}
                      </span>
                      <span className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                        {track.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {track.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                      {track.text}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>

          {selectedTrack && (
            <div
              role="region"
              aria-label={selectedTrack.title}
              className="hover-box rounded-2xl border-2 border-[#FFB000] bg-white p-6 text-[#23155B] dark:bg-[#1E124F] dark:text-white"
            >
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {selectedTrack.icon}
                    </span>
                    <span className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                      {selectedTrack.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug">
                    {selectedTrack.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {selectedTrack.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenEnquiry(selectedTrack.projectType)}
                  className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-6 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
                >
                  Plan this project
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* All 7 College Benefits */}
      <section
        aria-labelledby="college-benefits-heading"
        className="border-t border-[#23155B]/12 bg-white px-5 py-14 sm:px-8 dark:border-white/10 dark:bg-[#140B38] print:hidden"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
              College &amp; University Partnerships
            </p>
            <h2
              id="college-benefits-heading"
              className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Benefits that you cannot ignore
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              What partner colleges unlock for students across every discipline,
              plus ongoing opportunities disclosed directly to official chapters.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {COLLEGE_BENEFITS.map((benefit, index) => (
              <li
                key={benefit.title}
                className="hover-box rounded-2xl border border-[#23155B]/15 bg-[#F7F5FC] p-5 dark:border-white/15 dark:bg-[#1E124F]"
              >
                <p className="text-xs font-bold text-[#7D5600] tabular-nums dark:text-[#FFB000]">
                  {index + 1} / {COLLEGE_BENEFITS.length} · {benefit.kicker}
                </p>
                <h3 className="font-display mt-1.5 text-lg font-bold leading-snug">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {benefit.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* All 3 Collaboration Options */}
      <section
        aria-labelledby="collab-options-heading"
        className="border-t border-[#23155B]/12 bg-[#F7F5FC] px-5 py-14 sm:px-8 dark:border-white/10 dark:bg-[#180E42] print:hidden"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="max-w-2xl">
            <h2
              id="collab-options-heading"
              className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Collaborate with InteractUp
            </h2>
            <p className="mt-2 text-[15px] text-[#3B2E70] dark:text-[#E8E2FA]">
              Choose how your college or organization would like to partner with
              InteractUp&apos;s pan-India network (6,000+ members across 45+
              campuses).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {COLLABORATION_OPTIONS.map((option) => (
              <div
                key={option.title}
                className="hover-box flex flex-col justify-between gap-5 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]"
              >
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug">
                    {option.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                    {option.description}
                  </p>
                </div>
                <a
                  href={buildWhatsAppEnquiryUrl(option.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full border border-[#23155B]/25 px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Existing working Colleges proposal builder */}
      <CollegesSection />

      {/* Existing working Companies / Live Projects planner */}
      <CompaniesSection />

      <QuickApplyModal
        open={enquiryOpen}
        titleId="live-projects-enquiry-title"
        title="Company enquiry"
        onClose={() => setEnquiryOpen(false)}
      >
        <CompaniesSection embedded presetProjectType={presetProjectType} />
      </QuickApplyModal>
    </div>
  );
}
