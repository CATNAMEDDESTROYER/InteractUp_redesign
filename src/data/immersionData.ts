import {ENQUIRY_WHATSAPP_NUMBER} from './interactUpData';

export const IMMERSION_STARTING_RATE = 3000;
export const IMMERSION_DEFAULT_STUDENTS = 20;
export const IMMERSION_MIN_STUDENTS = 20;
export const IMMERSION_MAX_STUDENTS = 200;
export const IMMERSION_STUDENTS_STEP = 5;
export const IMMERSION_DEFAULT_DAYS = 2;
export const IMMERSION_MIN_DAYS = 2;
export const IMMERSION_MAX_DAYS = 7;

export const IMMERSION_IMAGES = {
  heroWorkshop:
    '/assets/aistudio/immersion_01_university_students_collaborating_in_an_.jpg',
  pitchStage:
    '/assets/aistudio/immersion_02_student_delivering_a_persuasive_business.jpg',
  marketChallenge:
    '/assets/aistudio/immersion_03_students_strategizing_outdoors_during_th.jpg',
  mindGames:
    '/assets/aistudio/immersion_04_students_solving_strategic_mind_games_an.jpg',
  indiaGate: '/assets/aistudio/immersion_05_india_gate.jpg',
  qutubMinar: '/assets/aistudio/immersion_06_qutub_minar.jpg',
  humayunsTomb: '/assets/aistudio/immersion_07_humayun_s_tomb.jpg',
  lotusTemple: '/assets/aistudio/immersion_08_lotus_temple.jpg',
  redFort: '/assets/aistudio/immersion_09_red_fort_lal_qila.jpg',
  liveMusicEvening:
    '/assets/aistudio/immersion_10_university_students_at_an_acoustic_live_.jpg',
} as const;

export const IMMERSION_HERO_STATS: ReadonlyArray<{
  label: string;
  value: string;
}> = [
  {label: 'Duration', value: '2–7 Days (Flexible)'},
  {label: 'Cohort Size', value: '20+ Students'},
  {label: 'Location', value: 'New Delhi'},
  {label: 'Starting From', value: '₹3,000 / student / day'},
];

export interface PedagogyStage {
  step: string;
  title: string;
  description: string;
}

export const PEDAGOGY_STAGES: readonly PedagogyStage[] = [
  {
    step: '01',
    title: 'Applied Simulation',
    description:
      'Students navigate ambiguous briefs, live markets, and constrained resources.',
  },
  {
    step: '02',
    title: 'Facilitated Debrief',
    description:
      'External trainers dissect decision-making, biases, and team dynamics after each round.',
  },
  {
    step: '03',
    title: '360° Observation',
    description:
      'Continuous tracking of leadership, composure, and analytical clarity beyond grades.',
  },
  {
    step: '04',
    title: 'Faculty Insights',
    description:
      'Partner institutions receive a qualitative cohort summary of strengths and growth areas.',
  },
];

export const CORE_COMPETENCIES: readonly string[] = [
  'Leadership & Decision-Making',
  'Teamwork & Collaboration',
  'Critical Thinking & Logic',
  'Communication & Negotiation',
  'Creativity & Innovation',
  'Adaptability & Composure',
  'Entrepreneurial Initiative',
  'Analytical & Data Reasoning',
  'Digital & Technical Fluency',
  'Ethical Judgement',
  'Executive Stage Presence',
  'Crisis & Resource Management',
];

export interface WorkshopFormat {
  title: string;
  description: string;
}

export const WORKSHOP_FORMATS: readonly WorkshopFormat[] = [
  {
    title: 'Personality & Leadership Workshops',
    description:
      'Expert-led sessions with external trainers focused on self-awareness and executive presence.',
  },
  {
    title: 'AdMack',
    description:
      'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.',
  },
  {
    title: 'Business Pitch',
    description:
      'Convert a raw concept into a structured, defensible business pitch under time constraints.',
  },
  {
    title: 'The Spotlight Arena & Creative Showdown',
    description:
      'Spontaneous public speaking on stage alongside unconventional team execution challenges.',
  },
];

export const BEHAVIOURAL_TRACKING_DIMENSIONS: readonly string[] = [
  'Leadership & Ownership',
  'Confidence & Expression',
  'Initiative & Risk-Taking',
  'Emotional Intelligence',
  'Negotiation & Tact',
  'Pressure Decisions',
  'Team Accountability',
  'Final Standings & Awards',
];

export const MARKET_CHALLENGE_SKILLS: readonly string[] = [
  'Entrepreneurial Opportunity Spotting',
  'Quantitative Pricing & Margins',
  'Live Stakeholder Negotiation',
  'Resource & Capital Optimisation',
  'Customer & Market Discovery',
  'Digital & Pitch Analytics',
];

export type MindGameCategory = 'all' | 'strategy' | 'technical' | 'leadership';

export const MIND_GAME_CATEGORIES: ReadonlyArray<{
  id: MindGameCategory;
  label: string;
}> = [
  {id: 'all', label: 'All (10)'},
  {id: 'strategy', label: 'Strategy & Logic'},
  {id: 'technical', label: 'Technical & Market'},
  {id: 'leadership', label: 'Leadership & Ethics'},
];

export interface MindGameItem {
  title: string;
  category: Exclude<MindGameCategory, 'all'>;
  focus: string;
  fit: string;
  description: string;
}

export const MIND_GAMES: readonly MindGameItem[] = [
  {
    title: 'The Sealed Brief',
    category: 'strategy',
    focus: 'Information-Based Strategy',
    fit: 'All Disciplines',
    description:
      'Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy.',
  },
  {
    title: 'Blind Commander',
    category: 'leadership',
    focus: 'Communication & Coordination',
    fit: 'Management & Engineering',
    description:
      'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.',
  },
  {
    title: 'Survival Simulation',
    category: 'strategy',
    focus: 'Resource Management',
    fit: 'All Disciplines',
    description:
      'Forces rapid prioritisation of scarce assets when every allocation carries an immediate trade-off.',
  },
  {
    title: 'Build Under Pressure',
    category: 'technical',
    focus: 'Creative & Technical Execution',
    fit: 'Engineering & Design',
    description:
      'Combines rapid ideation with hands-on structural or workflow prototyping against a ticking clock.',
  },
  {
    title: 'The Great Negotiation',
    category: 'leadership',
    focus: 'Strategic Decision-Making',
    fit: 'Management, Law & Policy',
    description:
      'Multi-party negotiation where teams balance competition, alliances, and InteractUp Credits.',
  },
  {
    title: 'The Final Code',
    category: 'strategy',
    focus: 'Observation & Logic',
    fit: 'All Disciplines',
    description:
      'High-stakes analytical puzzle requiring sharp observation, pattern recognition, and teamwork.',
  },
  {
    title: 'The Market Pulse',
    category: 'technical',
    focus: 'Quantitative & Pricing',
    fit: 'Commerce & Management',
    description:
      'Data-driven market simulation testing unit economics, demand forecasting, and margin strategy.',
  },
  {
    title: 'Digital & Tech Sprint',
    category: 'technical',
    focus: 'Applied Technical Thinking',
    fit: 'Computer Science & STEM',
    description:
      'Teams architect a rapid digital workflow or AI-assisted solution for a real urban challenge.',
  },
  {
    title: 'Crisis Room Simulation',
    category: 'leadership',
    focus: 'Crisis Leadership',
    fit: 'Management & Media',
    description:
      'Simulated PR, operational, and stakeholder emergencies requiring calm, decisive action.',
  },
  {
    title: 'Boardroom Ethics Dilemma',
    category: 'leadership',
    focus: 'Ethical Judgement',
    fit: 'Law, Policy & MBA',
    description:
      'Evaluates principled decision-making when commercial incentives clash with stakeholder trust.',
  },
];

export interface DelhiMonument {
  name: string;
  tag: string;
  description: string;
  image: string;
}

export const FEATURED_MONUMENTS: readonly DelhiMonument[] = [
  {
    name: 'India Gate',
    tag: 'National Landmark',
    description:
      'Iconic civic monument along Kartavya Path offering historical context and evening reflection.',
    image: IMMERSION_IMAGES.indiaGate,
  },
  {
    name: 'Qutub Minar',
    tag: 'UNESCO World Heritage',
    description:
      "12th-century sandstone tower and archaeological complex showcasing Delhi's architectural evolution.",
    image: IMMERSION_IMAGES.qutubMinar,
  },
  {
    name: "Humayun's Tomb",
    tag: 'UNESCO World Heritage',
    description:
      'Celebrated Mughal garden-tomb architecture providing rich historical and design perspective.',
    image: IMMERSION_IMAGES.humayunsTomb,
  },
  {
    name: 'Lotus Temple',
    tag: 'Architectural Icon',
    description:
      'Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds.',
    image: IMMERSION_IMAGES.lotusTemple,
  },
  {
    name: 'Red Fort (Lal Qila)',
    tag: 'UNESCO World Heritage',
    description:
      "Historic Mughal citadel and national symbol of India's heritage (subject to itinerary timing).",
    image: IMMERSION_IMAGES.redFort,
  },
];

export interface DelhiDestination {
  name: string;
  tag: string;
  description: string;
}

export const MORE_DELHI_DESTINATIONS: readonly DelhiDestination[] = [
  {
    name: 'Connaught Place',
    tag: 'Commercial Hub',
    description:
      'Premier business, retail, and architectural centre in the heart of New Delhi.',
  },
  {
    name: 'Janpath Market',
    tag: 'Street Market',
    description:
      'Vibrant street-market environment ideal for real-world negotiation and observation.',
  },
  {
    name: 'Pradhanmantri Sangrahalaya',
    tag: 'Intellectual Hub',
    description:
      'Interactive national museum chronicling modern Indian governance and leadership.',
  },
  {
    name: 'National Museum',
    tag: 'Cultural Archive',
    description:
      'Curated galleries spanning five millennia of art, history, and civilisational heritage.',
  },
  {
    name: 'Dilli Haat',
    tag: 'Craft & Enterprise',
    description:
      'Open-air craft bazaar showcasing regional artisans, micro-enterprise, and culinary diversity.',
  },
  {
    name: 'Lodhi Garden',
    tag: 'Heritage Park',
    description:
      '15th-century architectural park suited to outdoor reflection and group engagement.',
  },
  {
    name: 'Purana Qila & Rajghat',
    tag: 'Historical Circuit',
    description:
      "Additional heritage and memorial destinations tailored to your department's focus.",
  },
];

export type ItineraryDayId = '1' | '2' | '3' | 'ext';

export interface ItineraryDay {
  id: ItineraryDayId;
  tabLabel: string;
  title: string;
  items: readonly string[];
}

export const ITINERARY_DAYS: readonly ItineraryDay[] = [
  {
    id: '1',
    tabLabel: 'Day 1',
    title: 'Day 1 — Arrival, Workshops & Market Kickoff',
    items: [
      'Early-morning arrival in New Delhi & accommodation check-in',
      'Orientation, icebreakers, and introductory team-building challenges',
      'Expert-led interactive workshop & personality-based activities',
      'Strategic competitions and initial Real Delhi Market Challenge',
      'Evening live singer performance with interactive jamming session',
    ],
  },
  {
    id: '2',
    tabLabel: 'Day 2',
    title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    items: [
      'Practical market-based challenge execution & team competitions',
      'Curated mind games, technical sprints, and decision-making arenas',
      'Guided Delhi sightseeing & city exposure across key landmarks',
      'Open-stage student talent showcase & fun performances',
      'Grand Finale closing ceremony with awards, prizes & InteractUp Credits',
    ],
  },
  {
    id: '3',
    tabLabel: 'Day 3 (Standard Check-Out)',
    title: 'Day 3 — Morning Check-Out (For 2-Day Cohorts)',
    items: [
      'Accommodation check-out by 11:00 AM',
      'Group departure with faculty cohort debrief and post-immersion pathways',
    ],
  },
  {
    id: 'ext',
    tabLabel: 'Extendable Days (Day 3–7+)',
    title: 'Extendable Days (Day 3 to Day 7+) — Deep Immersion Modules',
    items: [
      'Corporate, startup, or NCR industry visits tailored to your academic department',
      'Extended multi-round hackathons, policy debates, or quantitative case competitions',
      'Additional Delhi cultural & intellectual circuits (Pradhanmantri Sangrahalaya, National Museum, Dilli Haat)',
      'Final-day Grand Finale, faculty feedback debrief, and departure',
    ],
  },
];

export const PROGRAMME_INCLUSIONS: readonly string[] = [
  'Student accommodation arrangements',
  'Meals throughout the programme',
  'Structured immersion & market challenges',
  'Expert-led workshops & facilitators',
  'Behavioural tracking & InteractUp Credits',
  'Curated mind games & technical sprints',
  'Guided Delhi sightseeing itinerary',
  'On-ground coordination & all materials',
];

export const LEARNING_OUTCOMES: readonly string[] = [
  '01. Stronger confidence & public communication',
  '02. Practical teamwork & leadership',
  '03. Sharper analytical decision-making',
  '04. Adaptability in unfamiliar environments',
  '05. Entrepreneurial & quantitative thinking',
  '06. Clear awareness of personal strengths',
  '07. Cross-campus & metropolitan exposure',
  '08. Access to future summits & arenas',
];

export interface ImmersionProposalInput {
  universityName: string;
  coordinatorName: string;
  email: string;
  phone: string;
  cohortSize: number;
  days: number;
  preferredMonth: string;
}

export function buildImmersionProposalMessage(
  input: ImmersionProposalInput,
): string {
  const estimate = (
    input.cohortSize *
    input.days *
    IMMERSION_STARTING_RATE
  ).toLocaleString('en-IN');
  const month = input.preferredMonth.trim() || 'Upcoming Term';
  return [
    'New InteractUp Immersion Inquiry',
    `Institution: ${input.universityName.trim()}`,
    `Coordinator: ${input.coordinatorName.trim()} (${input.phone.trim()}, ${input.email.trim()})`,
    `Cohort: ${input.cohortSize} students | Duration: ${input.days} days`,
    `Preferred Month: ${month}`,
    `Starting Estimate: ₹${estimate}`,
  ].join('\n');
}

export function buildImmersionWhatsAppUrl(
  input: ImmersionProposalInput,
): string {
  const message = buildImmersionProposalMessage(input);
  return `https://api.whatsapp.com/send?phone=${ENQUIRY_WHATSAPP_NUMBER}&text=${encodeURIComponent(
    message,
  )}`;
}
