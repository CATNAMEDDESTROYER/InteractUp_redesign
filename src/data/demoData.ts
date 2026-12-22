export interface DemoMember {
  id: string;
  name: string;
  circle: string;
  points: number;
  demerits: number;
  active: boolean;
}

export interface DemoTask {
  id: string;
  title: string;
  circle: string;
  points: number;
  completedByMemberIds: string[];
}

export interface DemoPeerRating {
  id: string;
  fromName: string;
  toMemberId: string;
  score: number;
  note: string;
  createdAt: string;
}

export interface DemoRecognitionLog {
  id: string;
  memberId: string;
  reason: string;
  issuedBy: string;
  date: string;
}

export interface DemoWarning {
  id: string;
  memberId: string;
  tier: string;
  reason: string;
  resolved: boolean;
  date: string;
}

export interface DemoVaultItem {
  id: string;
  title: string;
  category: string;
  linkOrNote: string;
}

export interface DemoOfferRequest {
  id: string;
  memberId: string;
  roleTitle: string;
  note: string;
  status: 'Pending' | 'Approved' | 'Declined';
  date: string;
}

export interface DemeritTier {
  tier: string;
  range: string;
  action: string;
}

export const DEMO_DEMERIT_TIERS: readonly DemeritTier[] = [
  {
    tier: 'Tier 1 (Base)',
    range: '1 to 10 points',
    action: '2x Multiplier — 1 demerit reduces 2 appreciation points · Normal Active.',
  },
  {
    tier: 'Tier 2 (Elevated)',
    range: '11 to 15 points',
    action: '3x Multiplier — 1 demerit reduces 3 appreciation points · Advisory Watch.',
  },
  {
    tier: 'Tier 3 (Critical)',
    range: '16 to 31 points',
    action: '4x+ Multiplier — 1 demerit reduces 4+ appreciation points (accelerated) · Strict Probation.',
  },
  {
    tier: 'Tier 4 (Actionable)',
    range: '32+ points',
    action: 'Disciplinary Review — Full standing suspension · Subject to Termination.',
  },
];

export interface DemoState {
  activeMemberId: string;
  members: DemoMember[];
  tasks: DemoTask[];
  peerRatings: DemoPeerRating[];
  recognitionLogs: DemoRecognitionLog[];
  warnings: DemoWarning[];
  careerVault: DemoVaultItem[];
  offerRequests: DemoOfferRequest[];
}

export function createInitialDemoState(): DemoState {
  return {
    activeMemberId: 'demo-1',
    members: [
      {
        id: 'demo-1',
        name: 'Sample Member A',
        circle: 'Fluency & Weekend Sessions',
        points: 140,
        demerits: 0,
        active: true,
      },
      {
        id: 'demo-2',
        name: 'Sample Member B',
        circle: 'Core Student Community',
        points: 115,
        demerits: 1,
        active: true,
      },
      {
        id: 'demo-3',
        name: 'Sample Member C',
        circle: 'Blueprint Syndicate',
        points: 95,
        demerits: 0,
        active: true,
      },
      {
        id: 'demo-4',
        name: 'Sample Member D',
        circle: 'Theatre Group',
        points: 80,
        demerits: 3,
        active: true,
      },
      {
        id: 'demo-5',
        name: 'Sample Member E',
        circle: 'Connect Circle',
        points: 65,
        demerits: 0,
        active: false,
      },
    ],
    tasks: [
      {
        id: 'task-1',
        title: 'Share a 30-second practice topic reflection (sample)',
        circle: 'Fluency & Weekend Sessions',
        points: 20,
        completedByMemberIds: ['demo-1'],
      },
      {
        id: 'task-2',
        title: 'Review one peer draft inside the circle (sample)',
        circle: 'Core Student Community',
        points: 25,
        completedByMemberIds: ['demo-2'],
      },
      {
        id: 'task-3',
        title: 'Add a concise project summary to your vault (sample)',
        circle: 'Blueprint Syndicate',
        points: 30,
        completedByMemberIds: [],
      },
    ],
    peerRatings: [
      {
        id: 'rate-1',
        fromName: 'Sample Member B',
        toMemberId: 'demo-1',
        score: 5,
        note: 'Clear pacing and welcoming feedback during practice.',
        createdAt: 'Sample entry',
      },
    ],
    recognitionLogs: [
      {
        id: 'rec-1',
        memberId: 'demo-1',
        reason: 'Hosted a practice icebreaker smoothly (sample log).',
        issuedBy: 'Sample Admin',
        date: 'Sample date',
      },
      {
        id: 'rec-2',
        memberId: 'demo-3',
        reason: 'Shared structured notes after a brainstorming session (sample log).',
        issuedBy: 'Sample Admin',
        date: 'Sample date',
      },
    ],
    warnings: [
      {
        id: 'warn-1',
        memberId: 'demo-4',
        tier: 'Tier 2 (Elevated)',
        reason: 'Missed two consecutive sample check-ins without notice.',
        resolved: false,
        date: 'Sample date',
      },
    ],
    careerVault: [
      {
        id: 'vault-1',
        title: 'Sample Resume Template Checklist',
        category: 'Document notes',
        linkOrNote: 'Keep bullets action-oriented and concise (demo placeholder).',
      },
      {
        id: 'vault-2',
        title: 'Sample Mock Interview Prompts',
        category: 'Interview prep',
        linkOrNote: 'Walk through one challenge, your action, and what you learned.',
      },
    ],
    offerRequests: [
      {
        id: 'offer-1',
        memberId: 'demo-1',
        roleTitle: 'Sample Coordinator Role',
        note: 'Demo request preview — not a real certificate or offer letter.',
        status: 'Pending',
        date: 'Sample date',
      },
    ],
  };
}
