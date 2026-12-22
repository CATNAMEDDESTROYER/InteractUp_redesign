import {ArrowUpRight} from 'lucide-react';
import {STARTUP_PITCH_FORM_URL} from '../data/interactUpData';

interface StartupLaunchpadSectionProps {
  headingLevel?: 'h1' | 'h2';
}

export function StartupLaunchpadSection({
  headingLevel = 'h2',
}: StartupLaunchpadSectionProps) {
  const Heading = headingLevel;

  return (
    <section
      aria-labelledby="startup-launchpad-heading"
      className={
        headingLevel === 'h1'
          ? 'mx-auto w-full max-w-6xl space-y-8 px-5 py-12 text-[#23155B] sm:px-8 sm:py-16 dark:text-white'
          : 'space-y-6 border-t border-[#23155B]/12 pt-12 dark:border-white/10'
      }
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-[#FFB000]/50 bg-[#FFB000]/15 px-3 py-1 text-xs font-bold tracking-wide text-[#7D5600] dark:bg-[#FFB000]/18 dark:text-[#FFB000]">
          BUILDERS LAUNCHPAD
        </span>
        <Heading
          id="startup-launchpad-heading"
          className={
            headingLevel === 'h1'
              ? 'font-display mt-3 text-[clamp(2rem,5vw,3.1rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]'
              : 'font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl'
          }
        >
          STARTUP LAUNCHPAD
        </Heading>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#3B2E70] sm:text-base dark:text-[#E8E2FA]">
          Turn theories into real execution. Co-create early-stage products and
          track operational checklists.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="hover-box rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
            STARTUP CHECK-IN GUIDELINES
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            Our weekly peer checking session focuses on getting early feedback,
            resolving launch roadblocks, and building minimum viable products.
            Zero transactional card-swapping. Just peer ownership.
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            <li>
              <strong className="text-[#23155B] dark:text-white">
                MVP TESTING:
              </strong>{' '}
              Launch a functional, simple mockup of your business to the
              community.
            </li>
            <li>
              <strong className="text-[#23155B] dark:text-white">
                CO-FOUNDER MATCHMAKING:
              </strong>{' '}
              Interconnect with peers across engineering, medicine, law, design,
              and business who complement your operating qualities.
            </li>
            <li>
              <strong className="text-[#23155B] dark:text-white">
                VENTURE PITCHING:
              </strong>{' '}
              Share outlines and pitch files inside safe weekend showcases.
            </li>
          </ul>
        </div>

        <div className="hover-box flex flex-col justify-between gap-6 rounded-2xl border border-[#23155B]/15 bg-white p-6 dark:border-white/15 dark:bg-[#1E124F]">
          <div>
            <h3 className="font-display text-xl font-bold text-[#23155B] dark:text-white">
              CO-FOUNDER MATCHING PORTAL
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              Submit your startup idea outline and list what operational skills
              you are seeking. Our system matches you directly with compatible
              builder profiles.
            </p>
          </div>
          <a
            href={STARTUP_PITCH_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 self-start rounded-full bg-[#FFB000] px-6 text-sm font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
          >
            <span>SUBMIT PITCH DECK</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
