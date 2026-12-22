import {
  COMMUNITY_WHATSAPP_URL,
  MIND_NUTRIENTS_FORM_URL,
  STARTUP_PITCH_FORM_URL,
  buildWhatsAppEnquiryUrl,
} from './interactUpData';

export const HERO_BADGE =
  'GLOBAL & PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES';

export const HERO_SUBTITLE =
  'A 100% free global public speaking & leadership community built for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and founders to conquer stage fear, master impromptu speaking and debates, execute live industry projects, and connect worldwide.';

export const HERO_STATS: ReadonlyArray<{value: string; label: string}> = [
  {value: '6,000+', label: 'Community Members Pan-India'},
  {value: '45+', label: 'Campus Chapters & Reach'},
  {value: 'Live Projects', label: 'Field Audits, Research & Campus Drives'},
  {value: 'National', label: 'Competitions & Case Leagues'},
  {value: 'Internships', label: '& Freelancing Pathways'},
  {value: 'Global Meets', label: 'International Monthly Meets'},
  {value: 'Startup Lab', label: 'Pitching & Idea Testing Ground'},
  {value: 'AI & Career', label: 'AI Updates & Career Readiness'},
];

export interface WorkPromiseItem {
  audience: string;
  headline: string;
  description: string;
}

export const WORK_PROMISE: readonly WorkPromiseItem[] = [
  {
    audience: 'Students',
    headline: 'Leadership, Careers & Real Execution',
    description:
      'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
  },
  {
    audience: 'Working Professionals',
    headline: 'Domain Circles, Wealth & Meetups',
    description:
      'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
  },
  {
    audience: 'Startups & Builders',
    headline: 'Funding, Summits & Global Testing Ground',
    description:
      'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
  },
];

export interface CompetitionItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  url: string;
  ctaLabel: string;
}

export const ACTIVE_COMPETITIONS: readonly CompetitionItem[] = [
  {
    id: 'be-a-cofounder',
    badge: 'Active Competition',
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    description:
      "Be a Co-Founder: Build India's Next Social Experiences Brand is an experiential entrepreneurship competition by InteractUp, designed for aspiring entrepreneurs who want to move beyond business ideas and build a real, scalable venture in the social experiences industry. Participants will work on identifying market opportunities, developing innovative concepts, designing business models, planning operations, building customer acquisition strategies and solving real-world business challenges. Strongest performers may potentially join the venture as Co-Founders or founding-team leaders. An investment opportunity of up to ₹1,00,000 awaits the most promising venture, subject to evaluation and mutually agreed terms.",
    url: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
    ctaLabel: 'Apply Now & Register',
  },
  {
    id: 'nexus-hackathon',
    badge: 'Active Competition',
    title: 'InteractUp Nexus National Hackathon',
    description:
      "InteractUp NEXUS National Hackathon is a multi-round, project-based competition where innovation meets technology. Participants will redesign, develop and deploy a functional version of InteractUp's website, pushing the boundaries of creativity, UI/UX and technology using any tools, including AI. With a ₹50,000 prize pool, an additional ₹50,000 exceptional-work bonus and internship opportunities, NEXUS challenges aspiring innovators to turn bold ideas into real-world digital experiences.",
    url: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
    ctaLabel: 'Apply Now & Register',
  },
  {
    id: 'great-debate-delimitation',
    badge: 'Active Competition',
    title: 'The Great Debate: Delimitation and The Future of Political Representation',
    description:
      "A national-level debate competition inviting students and young professionals to explore the balance between population-based representation and federal fairness. Through assigned-side arguments, crossfire and surprise motions, participants test their critical thinking, research, public speaking, rebuttal and quick decision-making skills while engaging with opposing perspectives.",
    url: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490',
    ctaLabel: 'Apply Now & Register',
  },
  {
    id: 'valuation-vanguard-2026',
    badge: 'Active Competition',
    title:
      'Valuation Vanguard 2026 (live Mentorship: Financial Modelling and Valuation from Basics to Advanced)',
    description:
      'A finance-focused competition for students and finance enthusiasts interested in investment banking, financial modeling, company valuation, equity research, and corporate finance. Includes free live mentorship sessions followed by a practical research challenge where participants analyze a company and present findings through a concise research report.',
    url: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
    ctaLabel: 'Apply Now & Register',
  },
  {
    id: 'impromptu-stage-presence',
    badge: 'Active Competition',
    title: 'Impromptu debates & Stage Presence',
    description:
      'Ditch the stage fright! Register for this quick, fun impromptu speaking challenge. Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge. 100% friendly and supportive.',
    url: COMMUNITY_WHATSAPP_URL,
    ctaLabel: 'Apply Now & Register',
  },
  {
    id: 'connect-circle-mixer',
    badge: 'Live Workshop',
    title: 'Connect Circle Wellness Mixer',
    description:
      'Looking to make authentic friends? Jump into our next curated wellness session! Share stories, play bonding games, and connect with people who support your mental health and soft-skills goals.',
    url: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    ctaLabel: 'Apply Now & Register',
  },
  {
    id: 'soft-skills-casing',
    badge: 'Ongoing Challenge',
    title: 'Collaborative Soft Skills Casing Challenge',
    description:
      'Solve practical business and social problems in friendly groups of 3. Excellent for learning team leadership, building active communication skills, and gaining confident collaboration experience.',
    url: COMMUNITY_WHATSAPP_URL,
    ctaLabel: 'Apply Now & Register',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const PUBLIC_SPEAKING_FAQS: readonly FaqItem[] = [
  {
    question: 'How can I practice public speaking online for free on InteractUp?',
    answer:
      'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
  },
  {
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
  },
  {
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
  },
];

export const LIVE_PROJECT_CITIES: readonly string[] = [
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Kolkata',
  'Tier-2/3 Hubs',
];

export interface LiveProjectTrackInfo {
  title: string;
  tag: string;
  subtitle: string;
  spotlightDescription?: string;
}

export const LIVE_PROJECT_TRACKS: readonly LiveProjectTrackInfo[] = [
  {
    title: 'Mystery Audit',
    tag: 'Past Live Project',
    subtitle: 'Pan-India store, branch & customer experience audits',
    spotlightDescription:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
  },
  {
    title: 'Fixed Asset Audit',
    tag: 'Past Live Project',
    subtitle: 'Physical asset verification, tagging & location reconciliation',
  },
  {
    title: 'Stock Audit',
    tag: 'Past Live Project',
    subtitle: 'Warehouse & retail physical inventory verification',
  },
  {
    title: 'Pan-India Market & Youth Research',
    tag: 'Pan-India Track',
    subtitle: 'Primary field surveys, retail checks & youth consumer insights',
  },
  {
    title: 'Campus Activation & Youth Awareness',
    tag: 'Pan-India Track',
    subtitle: '45+ campus outreach, product launches & brand awareness drives',
  },
  {
    title: 'Corporate Collaborations & Competitions',
    tag: 'Pan-India Track',
    subtitle: 'Custom corporate collaborations, case leagues & managed competitions',
  },
];

export interface CollegeBenefit {
  kicker: string;
  title: string;
  description: string;
}

export const COLLEGE_BENEFITS: readonly CollegeBenefit[] = [
  {
    kicker: 'Skill & Leadership',
    title: 'Campus Competitions',
    description:
      'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
  },
  {
    kicker: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    description:
      'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
  },
  {
    kicker: 'Campus Impact',
    title: 'Campus Live Projects',
    description:
      'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
  },
  {
    kicker: 'Career Pathways',
    title: 'Campus Internships',
    description:
      'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
  },
  {
    kicker: 'Global Delegates',
    title: 'International Delegation Exposure',
    description:
      'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
  },
  {
    kicker: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    description:
      'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
  },
  {
    kicker: 'Disclosed to Partner Colleges',
    title: 'Many Other Evolving Benefits',
    description:
      'Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.',
  },
];

export interface CollaborationOption {
  title: string;
  description: string;
  whatsappMessage: string;
}

export const COLLABORATION_OPTIONS: readonly CollaborationOption[] = [
  {
    title: 'College Collaboration / Campus Chapter',
    description:
      'Host Immersion programs, speaking/casing cohorts & launch InteractUp on campus.',
    whatsappMessage:
      'Hello InteractUp! I would like to discuss a College Collaboration / Campus Chapter partnership.',
  },
  {
    title: 'Pan-India Live Project & Field Audits',
    description:
      'Mystery Audits, Fixed Asset Audits, Stock Audits & pan-India field research.',
    whatsappMessage:
      'Hello InteractUp! I would like to discuss a Pan-India Live Project & Field Audit collaboration.',
  },
  {
    title: 'Branded Competition & Youth Awareness',
    description:
      'End-to-end flagship competitions & authentic campus branding across India.',
    whatsappMessage:
      'Hello InteractUp! I would like to discuss a Branded Competition & Youth Awareness partnership.',
  },
];

export type GalleryCategory =
  | 'All Archive'
  | 'Leader Talks'
  | 'Debates & Battles'
  | 'Workshops & Meetups';

export const GALLERY_FILTERS: readonly GalleryCategory[] = [
  'All Archive',
  'Leader Talks',
  'Debates & Battles',
  'Workshops & Meetups',
];

export interface GalleryPhotoItem {
  id: string;
  category: Exclude<GalleryCategory, 'All Archive'>;
  title: string;
  description: string;
  image: string;
}

export const GALLERY_ITEMS: readonly GalleryPhotoItem[] = [
  {
    id: 'inspire_agam',
    category: 'Leader Talks',
    title: 'Inspire Talk: Agam Agarwal',
    description:
      'Tech Lead Agam Agarwal shares keys to scaling operations and cracking software mastermind frameworks.',
    image: '/assets/aistudio/inspire_agam_c0d208ea.jpg',
  },
  {
    id: 'inspire_rajeev',
    category: 'Leader Talks',
    title: 'Inspire Talk: Rajeev Tiwari',
    description:
      'VP-level strategic insights on leading teams, driving execution, and launching soft-skill growth hubs.',
    image: '/assets/aistudio/inspire_rajeev_26e994b4.jpg',
  },
  {
    id: 'cfa_talk',
    category: 'Leader Talks',
    title: 'Leader Talk: CA & CFA Elite',
    description:
      'An open masterclass exploring operational rigor and structured corporate problem-solving, welcoming learners across every stream.',
    image: '/assets/aistudio/cfa_talk_c0beff2f.jpg',
  },
  {
    id: 'volvo_talk',
    category: 'Leader Talks',
    title: 'Leader Talk: HR Lead, Volvo India',
    description:
      'Deep dive into recruitment psychology, resume casing reviews, and building corporate communication value.',
    image: '/assets/aistudio/volvo_talk_75987b87.jpg',
  },
  {
    id: 'paytm_talk',
    category: 'Leader Talks',
    title: 'Leader Talk: VP, Paytm',
    description:
      'Tech operations, scaling customer products, and starting up as early-stage Gen-Z builders.',
    image: '/assets/aistudio/paytm_talk_20224ab3.jpg',
  },
  {
    id: 'darpan_talk',
    category: 'Leader Talks',
    title: 'Leader Talk: Darpan Vashishtha',
    description:
      'Corporate career blueprints, imposter syndrome elimination, and structured personal branding strategies.',
    image: '/assets/aistudio/darpan_talk_1d1f0cce.jpg',
  },
  {
    id: 'bain_talk',
    category: 'Leader Talks',
    title: 'Leader Talk: VP, Bain & Company',
    description:
      'Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader.',
    image: '/assets/aistudio/bain_talk_7d320326.jpg',
  },
  {
    id: 'speaking_battle_intense',
    category: 'Debates & Battles',
    title: 'Intense Speaking Battle',
    description:
      'A high-energy impromptu debating tournament designed to help students eliminate speaking anxiety.',
    image: '/assets/aistudio/speaking_battle_intense_d01ddee9.jpg',
  },
  {
    id: 'speaking_battle',
    category: 'Debates & Battles',
    title: 'Weekly Speaking Battle',
    description:
      "Weekend active showcases where builders practice impromptu debates under Mrs. Shweta Shukla's coaching.",
    image: '/assets/aistudio/speaking_battle_9bc345b8.jpg',
  },
  {
    id: 'orators_arena',
    category: 'Debates & Battles',
    title: "The Orator's Arena Tournament",
    description:
      'Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.',
    image: '/assets/aistudio/orators_arena_03c297c6.jpg',
  },
  {
    id: 'turncoat',
    category: 'Debates & Battles',
    title: 'Turncoat Debate Challenge',
    description:
      'Impromptu turncoat round practice to boost mental agility and conquer stage fear in 3 days.',
    image: '/assets/aistudio/turncoat_3d7317aa.jpg',
  },
  {
    id: 'hustle_market',
    category: 'Workshops & Meetups',
    title: 'Hustle & Market Masterclass',
    description:
      'Interactive marketing strategies, brand cases, and collaborative startup ideation check sheets.',
    image: '/assets/aistudio/hustle_market_7194cb4d.jpg',
  },
  {
    id: 'cv_review',
    category: 'Workshops & Meetups',
    title: 'CV Review & Mock Interviews',
    description:
      'One-on-one resume feedback directories and casing nutrients to unlock top-tier jobs.',
    image: '/assets/aistudio/cv_review_5af3c3ea.jpg',
  },
  {
    id: 'meetup_bangalore',
    category: 'Workshops & Meetups',
    title: 'Professional Meetup Bangalore',
    description:
      'Offline city networking mixer bringing students and professionals from every academic and career stream together in Bangalore.',
    image: '/assets/aistudio/meetup_bangalore_ca46525b.jpg',
  },
  {
    id: 'startup_scaleup',
    category: 'Workshops & Meetups',
    title: 'StartUp to ScaleUp: Satya Mehta',
    description:
      'Founding operations checklists, minimum viable products, and pitch frameworks for early-stage builders.',
    image: '/assets/aistudio/startup_scaleup_c2562c8f.jpg',
  },
];

export interface AnnouncementItem {
  tag: string;
  date: string;
  title: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

export const ANNOUNCEMENTS: readonly AnnouncementItem[] = [
  {
    tag: 'ACTIVE SLOTS',
    date: 'May 2026',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    body: 'Mrs. Shweta Shukla has opened 2 remaining slot allocations for the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize diagnostics.',
    ctaLabel: 'BOOK SLOT ALLOCATION',
    ctaUrl: buildWhatsAppEnquiryUrl(
      "Hi InteractUp, I'd like to book slot allocation.",
    ),
  },
  {
    tag: 'COMMUNITY UPDATE',
    date: 'May 2026',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    body: 'Announcing the offline Bangalore Chapter mixer for students and professionals across all streams next weekend. Exchange zero-ego referrals, share CV diagnostics, and build real human support chapters.',
    ctaLabel: 'REQUEST INVITE',
    ctaUrl: buildWhatsAppEnquiryUrl(
      "Hi InteractUp, I'd like to request invite.",
    ),
  },
  {
    tag: 'GLOBAL ACHIEVEMENT',
    date: 'May 2026',
    title: 'InteractUp Crosses 5,000 Confident Builders',
    body: 'We are thrilled to celebrate reaching 5,000 active members in our virtual community! Together, we have solved over 400 business casing outlines and helped 300+ students conquer stage anxiety.',
  },
];

export interface CommitteeMember {
  name: string;
  role: string;
  traits: string;
  photo: string;
  photoIsFallback?: boolean;
}

// Tenure 2026 - 2027 visible public members only (hidden member excluded; zero private emails/logs/scores)
export const COMMITTEE_TENURE = 'Tenure 2026 - 2027';

export const CORE_COMMITTEE_MEMBERS: readonly CommitteeMember[] = [
  {
    name: 'Megha',
    role: 'President',
    traits: 'Energetic | People-oriented | Cultivated mind',
    photo: '/assets/aistudio/megha_2b5c0793.png',
  },
  {
    name: 'Nayna',
    role: 'General Secretary',
    traits: 'Stoic · Levelheaded optimistic voice · Resolute leader',
    photo: '/assets/aistudio/nayna_11dbfdfc.png',
  },
  {
    name: 'Farahan',
    role: 'Core Member',
    traits: 'Curious Initiator · Vocal Visionary',
    photo: '/assets/aistudio/farahan_592bd5fd.png',
  },
  {
    name: 'Nishita',
    role: 'Core Member',
    traits: 'Driven Dreamer · Articulate Organizer',
    photo: '/assets/aistudio/nishita_0c761b40.png',
  },
  {
    name: 'Indhuja',
    role: 'Core Member',
    traits: 'Dynamic Explorer · Tech Catalyst',
    photo: '/assets/aistudio/indhuja_14a6bf96.png',
  },
  {
    name: 'Deven',
    role: 'Core Member',
    traits: 'Resourceful Strategist · Inspiring Collaborator',
    photo: '/assets/aistudio/deven_175d3131.png',
  },
  {
    name: 'Sai',
    role: 'Core Member',
    traits: 'Meticulous Planner · Operational Anchor',
    photo: '/assets/aistudio/sai_b2bcaed4.png',
  },
  {
    name: 'Ananya',
    role: 'Core Member',
    traits: 'Eloquent Communicator · Community Builder',
    photo: '/assets/aistudio/ananya_75efe155.png',
  },
  {
    name: 'Somyaditya',
    role: 'Core Member',
    traits: 'Proactive Networker · Growth Catalyst',
    photo: '/assets/aistudio/somyaditya_ccfddcd5.png',
  },
  {
    name: 'Vedika',
    role: 'Core Member',
    traits: 'Empathetic Mentor · Creative Thinker',
    photo: '/assets/aistudio/vedika_7cdbb072.png',
  },
  {
    name: 'Ankur',
    role: 'Core Member',
    traits: 'Dedicated Student Leader · Empowering Peers',
    photo: '/assets/aistudio/logo_4b33aa90.png',
    photoIsFallback: true,
  },
  {
    name: 'Tauheed',
    role: 'Core Member',
    traits: 'Active Contributor · Youth Engagement Catalyst',
    photo: '/assets/aistudio/logo_4b33aa90.png',
    photoIsFallback: true,
  },
  {
    name: 'Dhruv',
    role: 'Core Member',
    traits: 'Strategic Thinker · Initiative Driver',
    photo: '/assets/aistudio/logo_4b33aa90.png',
    photoIsFallback: true,
  },
  {
    name: 'Shreenithi Shanmuganathan',
    role: 'Core Member',
    traits: 'New Energy',
    photo: '/assets/aistudio/shreenithi_extracted.jpg',
  },
  {
    name: 'Kritika',
    role: "Founder's Office",
    traits: 'Smart and Responsible',
    photo: '/assets/aistudio/kritika_extracted.jpg',
  },
];

export interface CommitteeBenefit {
  kicker: string;
  title: string;
  description: string;
  footnote?: string;
}

export const COMMITTEE_BENEFITS: readonly CommitteeBenefit[] = [
  {
    kicker: 'Onboarding Credential',
    title: 'Official Executive Offer Letter',
    description:
      'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, role, and community credentials.',
    footnote: 'Issued on formal corporate stationery',
  },
  {
    kicker: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    description:
      'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with verifiable verification code.',
    footnote: 'Includes verifiable credential code',
  },
  {
    kicker: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    description:
      'Bespoke executive reference letter for university admissions, venture grants, and leadership roles. Authored strictly based on your performance, initiative, and appreciation standing during tenure.',
    footnote: 'Signed by Founders & Board',
  },
  {
    kicker: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    description:
      'Lifetime VIP access to our closed executive alumni directory. Get access to all future Alum initiatives.',
    footnote: 'Post-tenure executive network',
  },
  {
    kicker: 'Milestone Unlocks',
    title: 'Many More Sovereign Privileges',
    description:
      'Classified institutional benefits will be unsealed as milestones are conquered.',
    footnote: 'Unlocked continuously with impact milestones',
  },
];

export const VOLUNTEER_WHATSAPP_MESSAGE =
  'I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.';

export interface PortalFormLink {
  title: string;
  description: string;
  url: string;
}

export const APPLICATION_PORTAL_FORMS: readonly PortalFormLink[] = [
  {
    title: 'InteractUp WhatsApp Official',
    description:
      'Main entry point to communicate, interact and join weekend debates.',
    url: COMMUNITY_WHATSAPP_URL,
  },
  {
    title: 'Connect Circle Registration',
    description: 'Join curated emotional wellness circles of 10-12 peers.',
    url: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  },
  {
    title: 'Certified Fluency Coaching',
    description:
      "Secure your place in Shweta Shukla's weekly 4-person coaching.",
    url: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  },
  {
    title: 'LinkedIn Personal Branding',
    description:
      'Paid lifetime access to accelerate reach and network selflessly.',
    url: 'https://lnkd.in/dD9iUi76',
  },
  {
    title: 'Mind Nutrients Peer Network',
    description:
      'Apply to the invite-only weekly hard-skills micro-sharing network.',
    url: MIND_NUTRIENTS_FORM_URL,
  },
  {
    title: 'Blueprint Syndicate Partners',
    description:
      'Apply to co-create business ideas and co-lead startup projects.',
    url: STARTUP_PITCH_FORM_URL,
  },
  {
    title: 'Weirdo Theatre Collective',
    description:
      'Volunteer for writing, script-reading and live acting meetups.',
    url: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  },
  {
    title: 'Professionals Network (City Meetups)',
    description:
      'Submit details to join local working-professional city networking meetups across all fields.',
    url: 'https://forms.gle/VrsZXdP883nYTSEh6',
  },
  {
    title: 'Professionals Network (Corporate & Referrals)',
    description:
      'Submit details to unlock cross-industry corporate chapters and referrals across every domain.',
    url: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
  },
];

export const IMPACT_METRICS: ReadonlyArray<{
  value: string;
  label: string;
  detail: string;
}> = [
  {
    value: '6,000+',
    label: 'Active Student Members',
    detail: 'Across 45+ premier institutions',
  },
  {
    value: '120+',
    label: 'National Showcases',
    detail: 'Impromptu & parliamentary formats',
  },
  {
    value: '45+',
    label: 'Campus Chapters',
    detail: 'Tier-1 B-schools to regional universities',
  },
  {
    value: '15,000+',
    label: 'Peer Connections',
    detail: 'Zero business-card transactional bias',
  },
  {
    value: '98%',
    label: 'Anxiety Reduction',
    detail: 'Reported within first 3 speaking cohorts',
  },
];

export const GOODWILL_PILLARS: ReadonlyArray<{title: string; body: string}> = [
  {
    title: 'Fearless Impromptu Expression',
    body: 'We throw away rehearsed scripts. Members practice spontaneous 2-minute table topics with instant, loving feedback, making fear on stage vanish forever.',
  },
  {
    title: 'Non-Transactional Fellowship',
    body: 'No corporate pretenses or resume bragging. First-year undergrads connect as genuine peers with top-tier MBA scholars and startup builders.',
  },
  {
    title: 'Placement & Corporate Edge',
    body: 'Members master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling that wins dream placements.',
  },
  {
    title: 'Mental Wellness & Sanctuary',
    body: 'Academic burnout and social isolation are real. Our weekly curated wellness mixers offer an empathetic space to de-stress and be heard.',
  },
];

export const LANDMARK_MILESTONES: ReadonlyArray<{
  kicker: string;
  title: string;
  body: string;
}> = [
  {
    kicker: 'Flagship Event',
    title: 'National Inter-College Impromptu Debate Championship',
    body: 'Over 1,200 delegates from across 35 campuses competed in spontaneous clash rounds, adjudicated by seasoned debate masters and corporate alumni.',
  },
  {
    kicker: 'Community Outreach',
    title: 'Tier-2 & Tier-3 Equal Expression Fellowship',
    body: 'Sponsored 100% free speech coaching and English fluency cohorts for over 850 students from small-town colleges seeking equal placement footing.',
  },
  {
    kicker: 'Executive Mentorship',
    title: 'Corporate Leaders Fireside & Casing Conclave',
    body: 'Partnered with industry directors and McKinsey/BCG alumni to deliver practical casing masterclasses and boardroom communication simulations.',
  },
];

export const TESTIMONIALS: ReadonlyArray<{
  quote: string;
  author: string;
  role: string;
}> = [
  {
    quote:
      'In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.',
    author: 'Arjun S.',
    role: 'MBA Student, Class of 2026',
  },
  {
    quote:
      'Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.',
    author: 'Rhea K.',
    role: 'Undergraduate Leader, Delhi Chapter',
  },
  {
    quote:
      'The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind you makes you unstoppable.',
    author: 'Tanvi M.',
    role: 'Core Committee Member',
  },
];

export const STREAK_LADDER_LEVELS: ReadonlyArray<{
  tier: string;
  subtitle: string;
}> = [
  {tier: 'Bronze 2', subtitle: 'Bronze Medal Level 2'},
  {tier: 'Bronze 1', subtitle: 'Bronze Medal Level 1'},
  {tier: 'Silver 2', subtitle: 'Silver Medal Level 2'},
  {tier: 'Silver 1', subtitle: 'Silver Medal Level 1'},
  {tier: 'Gold 2', subtitle: 'Gold Medal Level 2'},
  {tier: 'Gold 1', subtitle: 'Gold Medal Level 1 (Max)'},
];

export const CERTIFICATE_RULES: ReadonlyArray<{title: string; body: string}> = [
  {
    title: 'Pauses on Loss',
    body: 'Losing does NOT reset your rank! Your level is saved.',
  },
  {
    title: 'Resume Journey',
    body: 'Your next victory picks up exactly where your streak paused.',
  },
  {
    title: 'LinkedIn Verification',
    body: 'Every certificate includes a secure database verification ID for resumes and job applications.',
  },
];

export const LINKEDIN_ACCOMPLISHMENTS: ReadonlyArray<{
  id: string;
  label: string;
  opener: string;
  tags: string;
}> = [
  {
    id: 'fluency',
    label: 'Completed weekly Fluency Debate Session',
    opener: 'Completed a weekly Fluency Debate Session with InteractUp.',
    tags: '#PublicSpeaking #InteractUp #Fluency',
  },
  {
    id: 'streak',
    label: 'Unlocked verified Streak Rewards Certificate',
    opener: 'Unlocked a verified Streak Rewards Certificate on InteractUp.',
    tags: '#InteractUp #GrowthMindset #Communication',
  },
  {
    id: 'casing',
    label: 'Solved a corporate case study casing challenge',
    opener:
      'Solved a collaborative corporate case study challenge with InteractUp.',
    tags: '#CaseStudy #ProblemSolving #InteractUp',
  },
  {
    id: 'wellness',
    label: 'Shared a wellness milestone in Connect Circle',
    opener: 'Shared a meaningful milestone in InteractUp Connect Circle.',
    tags: '#ConnectCircle #Wellbeing #Community',
  },
  {
    id: 'startup',
    label: 'Pitched a co-created startup idea at Hub',
    opener: 'Pitched a co-created startup idea at InteractUp Startup Launchpad.',
    tags: '#Startups #Builders #InteractUp',
  },
];

export const LINKEDIN_DEFAULT_SENTENCE =
  'I finally conquered my stage fear and spoke for 2 minutes straight without hesitating!';
