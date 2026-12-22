import {ArrowUpRight} from 'lucide-react';
import {ANNOUNCEMENTS} from '../data/siteContent';

const MONTH_INDEX: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function isPastAnnouncementDate(dateLabel: string): boolean {
  const match = dateLabel.trim().match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (!match) {
    return false;
  }
  const month = MONTH_INDEX[match[1].toLowerCase()];
  const year = Number(match[2]);
  if (month === undefined || !Number.isFinite(year)) {
    return false;
  }
  const now = new Date();
  return (
    year < now.getFullYear() ||
    (year === now.getFullYear() && month < now.getMonth())
  );
}

interface AnnouncementsSectionProps {
  headingLevel?: 'h1' | 'h2';
}

export function AnnouncementsSection({
  headingLevel = 'h2',
}: AnnouncementsSectionProps) {
  const Heading = headingLevel;

  return (
    <section
      aria-labelledby="announcements-heading"
      className={
        headingLevel === 'h1'
          ? 'mx-auto w-full max-w-6xl space-y-8 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white'
          : 'space-y-6 border-t border-[#23155B]/12 pt-12 dark:border-white/10'
      }
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-[#FFB000]/50 bg-[#FFB000]/15 px-3 py-1 text-xs font-bold tracking-wide text-[#7D5600] dark:bg-[#FFB000]/18 dark:text-[#FFB000]">
          LIVE HUB CONSOLE
        </span>
        <Heading
          id="announcements-heading"
          className={
            headingLevel === 'h1'
              ? 'font-display mt-3 text-[clamp(2rem,5vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]'
              : 'font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl'
          }
        >
          ANNOUNCEMENTS &amp; NEWSLETTERS
        </Heading>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#3B2E70] sm:text-base dark:text-[#E8E2FA]">
          Stay updated with live community milestones, debate schedules, and
          open workshop slots.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {ANNOUNCEMENTS.map((item) => {
          const archived = isPastAnnouncementDate(item.date);
          return (
          <li
            key={item.title}
            className="hover-box flex flex-col justify-between gap-5 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-[#7D5600] dark:text-[#FFB000]">
                  {item.tag}
                </span>
                <span className="inline-flex flex-wrap items-center gap-1.5 text-[#4B3D80] dark:text-[#D8D1F2]">
                  <span>{item.date}</span>
                  {archived && (
                    <span className="rounded-full border border-[#23155B]/20 bg-[#EFEBF9] px-2 py-0.5 text-[11px] font-bold text-[#3B2E70] dark:border-white/20 dark:bg-[#140B38] dark:text-[#D8D1F2]">
                      Archive
                    </span>
                  )}
                </span>
              </div>
              <h3 className="font-display mt-2 text-xl font-bold leading-snug text-[#23155B] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                {item.body}
              </p>
            </div>
            {item.ctaUrl && item.ctaLabel && (
              <a
                href={item.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full border border-[#23155B]/25 px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
              >
                <span>{item.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </li>
          );
        })}
      </ul>
    </section>
  );
}
