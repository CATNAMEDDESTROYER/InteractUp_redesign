import {ArrowUpRight} from 'lucide-react';
import {
  COMMUNITY_WHATSAPP_URL,
  ENQUIRY_WHATSAPP_NUMBER,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  LOGO_URL,
} from '../data/interactUpData';
import type {AppRoute} from '../hooks/useHashRoute';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const FOOTER_ROUTES: ReadonlyArray<{route: AppRoute; label: string}> = [
  {route: '/', label: 'Home & Stage'},
  {route: '/programmes', label: 'Programmes'},
  {route: '/live-projects', label: 'Live Projects & Colleges'},
  {route: '/immersion', label: 'Immersion'},
  {route: '/tools', label: 'Interactive Tools'},
  {route: '/community', label: 'Community'},
  {route: '/demo/member', label: 'Member Demo'},
  {route: '/demo/admin', label: 'Admin Demo'},
];

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="border-t border-[#23155B]/12 bg-[#EFEBF9] px-5 py-12 text-sm text-[#3B2E70] dark:border-white/10 dark:bg-[#110930] dark:text-[#D8D1F2] sm:px-8 print:hidden">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
              }}
              className="font-display inline-flex min-h-[44px] items-center gap-2.5 text-xl font-bold text-[#23155B] dark:text-white"
            >
              <img
                src={LOGO_URL}
                alt="InteractUp logo"
                className="h-8 w-8 shrink-0 rounded-md bg-white object-contain p-0.5 ring-1 ring-[#23155B]/10"
              />
              <span>InteractUp</span>
            </a>
            <p className="mt-1 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]">
              Accelerating Potential
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
              &ldquo;You don&apos;t have to be great to start, but you have to
              start to be great.&rdquo;
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold text-[#23155B] dark:text-white">
              Pages
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
              {FOOTER_ROUTES.map((item) => (
                <li key={item.route}>
                  <a
                    href={`#${item.route}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="inline-flex min-h-[44px] items-center text-[14px] text-[#3B2E70] underline-offset-4 hover:text-[#23155B] hover:underline dark:text-[#E8E2FA] dark:hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold text-[#23155B] dark:text-white">
              Connect
            </h2>
            <div className="mt-3 flex flex-col items-start gap-1">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={COMMUNITY_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
              >
                <span>WhatsApp Community</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 hover:text-[#23155B] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
              >
                <span>Enquiry: +91 83838 48516</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <p className="max-w-4xl border-t border-[#23155B]/12 pt-5 text-sm leading-relaxed text-[#3B2E70] dark:border-white/10 dark:text-[#D8D1F2]">
          Privacy note: On the Speaker Booth stage, microphone audio is read
          locally in your browser via the Web Audio API for spotlight volume and
          live waveform display only. Audio is never recorded, stored, or
          uploaded by this site, and the microphone is released when the timer
          ends or you leave the stage. Optional live transcription is off by
          default; if you opt in, your browser&apos;s built-in speech
          recognition service (en-IN) may send audio to that browser vendor to
          create text. Your theme preference, filters, Streak Simulator demo,
          LinkedIn post draft, Circle Finder answers, college/project enquiry
          drafts, and demo Member/Admin workspace state are saved only in this
          browser&apos;s local storage until you clear or reset them. There is
          no backend, database, real login, password handling, or Firebase
          connection. Fonts load from Google Fonts. External links (WhatsApp,
          Google Forms, Unstop, LinkedIn, and Instagram) take you outside this
          site; WhatsApp links open only the community invite or the pre-filled
          message you reviewed.
        </p>
        <div className="space-y-1.5 text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
          <p className="font-bold text-[#23155B] dark:text-white">
            Unofficial concept redesign for the InteractUp Nexus Hackathon
          </p>
          <p>Final terms, dates and fees to be confirmed by InteractUp</p>
          <p>
            © 2026 InteractUp Community. All rights reserved. Created for
            students and builders.
          </p>
        </div>
      </div>
    </footer>
  );
}
