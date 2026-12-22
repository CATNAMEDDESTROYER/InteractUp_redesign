import {ArrowUpRight} from 'lucide-react';
import {MIND_NUTRIENTS_FORM_URL} from '../data/interactUpData';

interface MindNutrientsSectionProps {
  headingLevel?: 'h1' | 'h2';
}

export function MindNutrientsSection({
  headingLevel = 'h2',
}: MindNutrientsSectionProps) {
  const Heading = headingLevel;

  return (
    <section
      aria-labelledby="mind-nutrients-heading"
      className={
        headingLevel === 'h1'
          ? 'mx-auto w-full max-w-6xl space-y-8 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white'
          : 'space-y-6 border-t border-[#23155B]/12 pt-12 dark:border-white/10'
      }
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-[#FFB000]/50 bg-[#FFB000]/15 px-3 py-1 text-xs font-bold tracking-wide text-[#7D5600] dark:bg-[#FFB000]/18 dark:text-[#FFB000]">
          PEER INTELLECTUAL HUB
        </span>
        <Heading
          id="mind-nutrients-heading"
          className={
            headingLevel === 'h1'
              ? 'font-display mt-3 text-[clamp(2rem,5vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]'
              : 'font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl'
          }
        >
          MIND NUTRIENTS
        </Heading>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#3B2E70] sm:text-base dark:text-[#E8E2FA]">
          Weekly peer-learning batches where members across every discipline
          take turns teaching practical modern frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="hover-box space-y-5 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <div>
            <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
              HOW MIND NUTRIENTS OPERATES
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              Every week, groups of 6-7 student builders pick complex modern
              topics (AI workflows, policy &amp; law, healthcare/tech systems,
              strategy, valuation) to study independently and then teach in 10
              minutes.
            </p>
          </div>

          <ul className="space-y-2.5 rounded-xl border border-[#FFB000]/45 bg-[#FFB000]/10 p-4 text-sm leading-relaxed text-[#23155B] dark:bg-[#FFB000]/12 dark:text-white">
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true">💡</span>
              <span>Refines rapid thought structuring under strict timers.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true">💡</span>
              <span>
                Accelerates upskilling by teaching others what you learn.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true">💡</span>
              <span>Builds lasting, zero-jealousy professional networks.</span>
            </li>
          </ul>
        </div>

        <div className="hover-box flex flex-col justify-between gap-6 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <div>
            <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
              APPLY TO INVITE-ONLY CIRCLE
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              To preserve high-quality sharing Batches are strictly invite-only.
              Apply to the weekend active showcase to secure your invitation
              badge.
            </p>
          </div>
          <a
            href={MIND_NUTRIENTS_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 self-start rounded-full bg-[#FFB000] px-6 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
          >
            <span>APPLY FOR INVITE ALLOCATION</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
