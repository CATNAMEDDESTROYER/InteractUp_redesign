import {ArrowUpRight} from 'lucide-react';
import {
  ACTIVE_COMPETITIONS,
  APPLICATION_PORTAL_FORMS,
  IMPACT_METRICS,
  PUBLIC_SPEAKING_FAQS,
  WORK_PROMISE,
} from '../data/siteContent';
import {FindYourPlaceSection} from './FindYourPlaceSection';

export function ProgrammesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-16 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white">
      <header className="max-w-2xl">
        <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
          Home &amp; Programmes
        </p>
        <h1 className="font-display mt-2 text-[clamp(2rem,5vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
          Everything under one roof
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
          From conquering stage fear and financial valuation to live industry
          projects and global exchanges—every initiative is built for holistic
          growth.
        </p>
      </header>

      {/* Work Promise */}
      <section aria-labelledby="work-promise-heading" className="space-y-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            Development &amp; Happiness
          </p>
          <h2
            id="work-promise-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Our Work Promise
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Dedicated pathways built to accelerate career readiness, real-world
            execution, and authentic growth for every member.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {WORK_PROMISE.map((item) => (
            <div
              key={item.audience}
              className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
                {item.audience}
              </p>
              <h3 className="font-display mt-1 text-xl font-bold">
                {item.headline}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* All 13 Initiatives */}
      <div className="border-t border-[#23155B]/12 pt-14 dark:border-white/10">
        <FindYourPlaceSection />
      </div>

      {/* Impact Highlights */}
      <section
        aria-labelledby="impact-highlights-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-14 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            National Impact &amp; Footprint
          </p>
          <h2
            id="impact-highlights-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Impact highlights
          </h2>
        </div>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <dt className="font-display text-2xl font-bold text-[#23155B] tabular-nums dark:text-[#FFB000]">
                {metric.value}
              </dt>
              <dd className="mt-1 text-sm font-bold text-[#23155B] dark:text-white">
                {metric.label}
              </dd>
              <dd className="mt-0.5 text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                {metric.detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Active Competitions */}
      <section
        aria-labelledby="active-competitions-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-14 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            Don&apos;t just watch. Jump in!
          </p>
          <h2
            id="active-competitions-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Active competitions &amp; challenges
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACTIVE_COMPETITIONS.map((comp) => (
            <li
              key={comp.id}
              className="hover-box flex flex-col justify-between gap-5 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <div>
                <p className="text-xs font-bold tracking-wide text-[#7D5600] uppercase dark:text-[#FFB000]">
                  {comp.badge}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-bold leading-snug">
                  {comp.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {comp.description}
                </p>
              </div>
              <a
                href={comp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
              >
                <span>{comp.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Centralized Application Portal */}
      <section
        id="application-portal"
        aria-labelledby="programmes-portal-heading"
        className="scroll-mt-20 space-y-6 border-t border-[#23155B]/12 pt-14 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <h2
            id="programmes-portal-heading"
            className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
          >
            CENTRALIZED APPLICATION PORTAL
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Access open registration forms and contact community admins
            directly. All student matches are completely free.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPLICATION_PORTAL_FORMS.map((form) => (
            <li
              key={form.title}
              className="hover-box flex flex-col justify-between gap-5 rounded-2xl border border-[#23155B]/15 bg-white p-5 dark:border-white/15 dark:bg-[#1E124F]"
            >
              <div>
                <h3 className="font-display text-base font-bold leading-snug text-[#23155B] dark:text-white">
                  {form.title.toUpperCase()}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                  {form.description}
                </p>
              </div>
              <a
                href={form.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full bg-[#FFB000] px-5 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
              >
                <span>APPLY / OPEN FORM</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ (all 4 questions) */}
      <section
        aria-labelledby="faq-heading"
        className="space-y-6 border-t border-[#23155B]/12 pt-14 dark:border-white/10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
            Public Speaking Guide &amp; FAQ
          </p>
          <h2
            id="faq-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Learn &amp; practice public speaking globally
          </h2>
        </div>

        <div className="divide-y divide-[#23155B]/15 border-y border-[#23155B]/15 dark:divide-white/15 dark:border-white/15">
          {PUBLIC_SPEAKING_FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-[#23155B] dark:text-white">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl font-normal text-[#7D5600] transition-transform duration-150 group-open:rotate-45 dark:text-[#FFB000]"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
