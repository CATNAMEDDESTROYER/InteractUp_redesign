export const COMMUNITY_WHATSAPP_URL =
  'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0';

export const SPEAKER_BOOTH_SHARE_URL =
  'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t';

export const LINKEDIN_URL = 'https://www.linkedin.com/company/interactup/';

export const INSTAGRAM_URL = 'https://www.instagram.com/interactup/';

export const STARTUP_PITCH_FORM_URL = 'https://forms.gle/HYiU5XBBmQqhFTzx6';

export const MIND_NUTRIENTS_FORM_URL = 'https://forms.gle/HPDf9FKAobU9k91t7';

export const LOGO_URL = '/assets/aistudio/logo_4b33aa90.png';

export type GroupCategory =
  | 'Soft Skills & Stage'
  | 'Hard Skills & Careers'
  | 'Execution & Startups'
  | 'Wellness & Global';

export type GroupFilter = 'All' | GroupCategory;

export const GROUP_FILTERS: readonly GroupFilter[] = [
  'All',
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
];

export interface StudentGroup {
  id: string;
  name: string;
  kicker: string;
  category: GroupCategory;
  description: string;
}

export const STUDENT_GROUPS: readonly StudentGroup[] = [
  {
    id: 'core-student-community',
    name: 'Core Student Community',
    kicker: 'Mock Interviews & Contests',
    category: 'Soft Skills & Stage',
    description:
      'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
  },
  {
    id: 'interactup-professionals',
    name: 'InteractUp Professionals',
    kicker: 'Networking & Career Moves',
    category: 'Hard Skills & Careers',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
  },
  {
    id: 'fluency-weekend',
    name: 'Fluency & Weekend Sessions',
    kicker: 'Soft & Interpersonal Skills',
    category: 'Soft Skills & Stage',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    kicker: 'Valuations, AI & Strategy',
    category: 'Hard Skills & Careers',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    kicker: 'Audits, Research & Corporate',
    category: 'Execution & Startups',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
  },
  {
    id: 'inspire-talk',
    name: 'InspireTalk (Leadership)',
    kicker: 'Leaders & Founders',
    category: 'Hard Skills & Careers',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
  },
  {
    id: 'theatre-group',
    name: 'Theatre Group',
    kicker: 'Stage Acting & Expression',
    category: 'Soft Skills & Stage',
    description:
      'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn Personal Branding',
    kicker: 'Profile & Audience Growth',
    category: 'Hard Skills & Careers',
    description:
      'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    kicker: 'Build & Test New Ideas',
    category: 'Execution & Startups',
    description:
      'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
  },
  {
    id: 'startup-group',
    name: 'Start-Up Group',
    kicker: 'Funding Expos & Summits',
    category: 'Execution & Startups',
    description:
      'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    kicker: 'Friendships & Wellbeing',
    category: 'Wellness & Global',
    description:
      'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    kicker: 'Schools & Community Care',
    category: 'Wellness & Global',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
  },
  {
    id: 'interactup-international',
    name: 'InteractUp International',
    kicker: 'Global Delegates & Summits',
    category: 'Wellness & Global',
    description:
      'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
  },
];

export const SPEAKING_DURATION_SECONDS = 30;

export const SURPRISE_TOPICS: readonly string[] = [
  'The one street food you will defend with your whole heart.',
  'Chai, coffee, or something else—what gets your morning started?',
  'A small thing someone did recently that made your day better.',
  'Your favorite rainy-day plan when you have zero deadlines.',
  'A movie, show, or song you can recommend to literally anyone.',
  'The first time you figured something out completely on your own.',
  'If you could skip one everyday chore forever, which one goes?',
  'A place in your city or hometown that feels like a reset button.',
  'The best advice you have received from a friend or senior.',
  'One skill you would happily spend a free Sunday learning.',
  'Describe your ideal weekend without mentioning work or exams.',
  'A funny misunderstanding that actually turned into a good story.',
];

export type CircleGoalId = 'speak' | 'friends' | 'acting';

export interface CommunityCircle {
  id: CircleGoalId;
  goalLabel: string;
  circleName: string;
  description: string;
  whatHappens: string;
}

export const COMMUNITY_CIRCLES: readonly CommunityCircle[] = [
  {
    id: 'speak',
    goalLabel: 'Speak better',
    circleName: 'Fluency & Weekend Sessions',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    whatHappens:
      'Crush stage anxiety and speaking fear in small-group fluency sessions.',
  },
  {
    id: 'friends',
    goalLabel: 'Make friends',
    circleName: 'Connect Circle',
    description:
      'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    whatHappens:
      'Share stories, play bonding games, and connect with people who support your mental health and soft-skills goals.',
  },
  {
    id: 'acting',
    goalLabel: 'Try acting',
    circleName: 'Theatre Group',
    description:
      'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    whatHappens:
      'Volunteer for writing, script-reading, and live acting meetups.',
  },
];

export const ENQUIRY_WHATSAPP_NUMBER = '918383848516';

export const CAMPUS_FOCUS_AREAS: readonly string[] = [
  'Campus competitions',
  'Research and development',
  'Live projects',
  'Internships',
  'International exposure',
  'Immersion programmes',
];

export const COMPANY_PROJECT_TYPES: readonly string[] = [
  'Mystery audit',
  'Fixed asset audit',
  'Stock audit',
  'Market and youth research',
  'Campus activation',
  'Branded competition',
];

export interface CampusProposalInput {
  collegeName: string;
  city: string;
  contactName: string;
  focusAreas: string[];
}

export interface CompanyEnquiryInput {
  projectType: string;
  companyName: string;
  cities: string;
  description: string;
}

export function buildCampusProposalMessage(data: CampusProposalInput): string {
  const areasList = data.focusAreas.map((area) => `- ${area}`).join('\n');
  return [
    'Hello InteractUp, I would like to enquire about building a campus chapter.',
    '',
    `College: ${data.collegeName.trim()}`,
    `City: ${data.city.trim()}`,
    `Contact: ${data.contactName.trim()}`,
    'Selected areas:',
    areasList,
    '',
    'Please share how we can discuss this further.',
  ].join('\n');
}

export function buildCompanyEnquiryMessage(data: CompanyEnquiryInput): string {
  return [
    'Hello InteractUp, I would like to plan a project with you.',
    '',
    `Project type: ${data.projectType}`,
    `Company: ${data.companyName.trim()}`,
    `Cities: ${data.cities.trim()}`,
    `Description: ${data.description.trim()}`,
    '',
    'Please let us know how we can discuss this further.',
  ].join('\n');
}

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message,
  )}`;
}

export function pickRandomTopic(currentTopic?: string): string {
  const candidates = currentTopic
    ? SURPRISE_TOPICS.filter((topic) => topic !== currentTopic)
    : SURPRISE_TOPICS;
  const index = Math.floor(Math.random() * candidates.length);
  return candidates[index];
}
