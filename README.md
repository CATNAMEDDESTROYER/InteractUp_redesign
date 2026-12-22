# InteractUp

> **"You don't have to be great to start, but you have to start to be great."**

A fast, accessible, client-side web experience for **InteractUp** — a free public-speaking, debate, and leadership community for students and young professionals in India.

- **Live link:** `[Add deployed live URL here]`

---

## Concept

InteractUp helps students and young professionals build confidence through speaking, debating, live industry projects, and leadership circles. The site opens directly on an interactive **30-second Speaker Booth stage** ("Your first 30 seconds start here") so a first-time visitor can immediately try speaking on a surprise topic without creating an account or feeling judged, then branch out into programmes, campus partnerships, the New Delhi University Immersion Program, interactive tools, and community pages.

---

## Design Decisions

- **Stage-first visual identity:** Deep indigo (`#23155B`, `#140B38`, `#1E124F`) paired with warm marigold (`#FFB000`, `#FFC43D`) across both light and dark modes, with a 600ms theme crossfade (View Transitions API with CSS fallback) and pre-paint theme initialization to prevent flashes.
- **Readable typography:** `Bricolage Grotesque` for display headings and `Atkinson Hyperlegible` for body copy and forms (loaded via Google Fonts).
- **Accessible by default:** Skip-to-main-content link, keyboard-only 3px marigold `focus-visible` outlines, per-route page titles and heading focus on navigation, semantic landmarks and form labels, `aria-live` announcements, portal-rendered pop-ups with focus trapping/`Escape` close/focus return, sticky `← Home` bar on every subpage, minimum 44px tap targets, swipe/arrow-key committee carousel controls, and `prefers-reduced-motion` support.
- **No hidden backend or fake logins:** Everything interactive runs locally in the browser with clear `DEMO` labels, a React error boundary with a Reload button, `try/catch`-wrapped `localStorage`, and a plain-language privacy note in the footer.
- **Fast static assets & code splitting:** Transparent committee portraits are resized to 384×384 optimized PNGs, opaque gallery posters are converted to progressive JPEGs, below-the-fold images use `loading="lazy"`, secondary routes are code-split with `React.lazy`, and the Core Committee 3D orbit view loads only when opened.

---

## Features

- **Home & Speaker Booth (`#/`):** Interactive 30-second surprise-topic speaking stage with a voice-reactive spotlight and waveform via Web Audio API (local volume only, released on route change or background tab), upfront timer-only fallback when microphone access is unavailable, optional opt-in browser speech-to-text (`en-IN`), WhatsApp share link builder, Quick apply row and floating `Apply` button (reusing existing forms inside pop-ups), Work Promise, and overview cards.
- **Students & Programmes (`#/programmes`):** Work Promise, all **13 initiatives** with category filters, active competitions, impact highlights, and 4 FAQs.
- **Colleges & Live Projects (`#/live-projects`):** Campus Chapter benefits with a printable A4 chapter proposal builder (isolated via `@media print`), Live Projects tracks with preview and `"Plan this project"`, and a project enquiry planner backed by WhatsApp.
- **University Immersion Program — New Delhi (`#/immersion`):** Pedagogy stages, competencies, workshop formats, Real Delhi Market Challenge, filterable 10 mind games, Delhi landmark showcase, extendable 2–7 day itinerary tabs, pinned `"Request Tailored Proposal"` action, Cohort Budget Estimator and Proposal Request modal (**20–200 students**, starting from ₹3,000/student/day; *"Final cohort size to be confirmed by InteractUp."*).
- **Interactive Tools (`#/tools`):** Local **Certificate Streak System & Simulator** (labelled *Demo badge*), **LinkedIn Portfolio Builder**, and **Circle Finder** quiz.
- **Community (`#/community`):** Filterable Experience Gallery with accessible lightbox, announcements, **National Core Committee** (animated looping carousel with swipe/arrow keys/fast-click lock, List view, and lazy-loaded matching **3D orbit view**), Startup Launchpad, Mind Nutrients, all 9 Centralized Application Portal cards, and Goodwill & Impact report (*Board Share* and *Community Fund* marked *"Terms to be confirmed by InteractUp"*).
- **Dedicated Section Routes:** **Announcements & Newsletters (`#/announcements`)** (past dates such as May 2026 automatically marked *Archive*), **Startup Launchpad (`#/startup-launchpad`)**, **Mind Nutrients (`#/mind-nutrients`)**, plus a friendly **Page not found** view for unknown hash paths.
- **Member & Admin Demo (`#/demo/member`, `#/demo/admin`):** Local-only sandbox with clearly fictional sample members, tasks, peer ratings, career vault, offer requests, recognition logs, and warnings. No real login, passwords, or database.
- **Global Footer:** States *"Unofficial concept redesign for the InteractUp Nexus Hackathon"* and *"Final terms, dates and fees to be confirmed by InteractUp"*, with LinkedIn, Instagram, WhatsApp links, and privacy note.

---

## Privacy

- Speaker Booth microphone audio is processed locally via the Web Audio API for volume and waveform display only. Audio is never recorded, stored, or uploaded by this site, and the microphone is released when the timer ends, when you switch to another tab, or when you leave the stage.
- Optional live transcription is **off by default**. If opted in, the browser's built-in Speech Recognition service (`en-IN`) may send audio to the browser vendor to produce text.
- Theme, filters, drafts, tools, and demo portal state are stored only in `localStorage` in the visitor's browser until cleared or reset.
- There is no backend server, database, real login, password handling, or Firebase connection.
- Fonts load from Google Fonts. External links (WhatsApp, Google Forms, Unstop, LinkedIn, Instagram) leave the site; WhatsApp links open only the community invite or a pre-filled message you reviewed.

---

## Known Limits

- **Static client-only concept:** Form submissions prepare pre-filled WhatsApp messages or printable PDFs rather than saving to a server.
- **Unused starter packages in `package.json`:** `@google/genai`, `express`, `dotenv`, and `@types/express` remain from the starter template. They are not imported in `src/` and are excluded from the production `dist/` bundle by Vite.
- **External links & dates:** External URLs (Google Forms, Unstop, WhatsApp invites, LinkedIn, Instagram) and real-world dates, fees, and programme terms should be confirmed by InteractUp before any public launch.
- **Browser speech recognition:** Optional live transcript depends on browser support (`en-IN`) and is unavailable in some browsers (such as Firefox and some mobile WebViews); timer-only mode always works as a fallback.

---

## Setup & Scripts

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Type-check with TypeScript
npm run lint

# Build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Tools & AI Used

- **Frameworks & tooling:** React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide icons, Web Audio API, Web Speech API (optional opt-in), ImageMagick (asset resizing and compression).
- **AI assistants used:** **Google AI Studio** and **Claude** were used for planning, UI/code implementation, content structuring, auditing, and documentation.
