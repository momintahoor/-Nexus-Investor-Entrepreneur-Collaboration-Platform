export const demoCollaborationRequests = [
  {
    _id: 'req-1',
    status: 'pending',
    message: "I'd like to explore potential investment in TechWave AI. Your AI-driven financial analytics platform aligns well with my investment thesis.",
    sender: { _id: 'inv-1', name: 'Michael Rodriguez', role: 'investor' },
    receiver: { _id: 'demo-entrepreneur', name: 'Sarah Johnson' },
  },
];

export const demoInvestors = [
  {
    id: 'inv-1',
    name: 'Michael Rodriguez',
    role: 'investor',
    bio: 'Early-stage investor with focus on B2B SaaS and fintech.',
    investmentRange: '$250K - $1.5M',
    investmentHistory: ['12 investments'],
  },
  {
    id: 'inv-2',
    name: 'Jennifer Lee',
    role: 'investor',
    bio: 'Impact investor focused on climate tech and clean energy.',
    investmentRange: '$500K - $3M',
    investmentHistory: ['18 investments'],
  },
  {
    id: 'inv-3',
    name: 'Robert Torres',
    role: 'investor',
    bio: 'Healthcare-focused investor with medical background.',
    investmentRange: '$1M - $5M',
    investmentHistory: ['9 investments'],
  },
];

export const demoEntrepreneurs = [
  {
    id: 'ent-1',
    name: 'Sarah Johnson',
    company: 'TechWave AI',
    role: 'entrepreneur',
    bio: 'AI-driven financial analytics platform.',
    fundingStage: 'Seed',
    fundingNeed: '$750K - $1.5M',
  },
  {
    id: 'ent-2',
    name: 'David Chen',
    company: 'GreenLife Solutions',
    role: 'entrepreneur',
    bio: 'Sustainable agriculture technology.',
    fundingStage: 'Pre-seed',
    fundingNeed: '$500K - $1M',
  },
];
