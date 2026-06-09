export const DEMO_USERS = {
  'sarah@techwave.io': {
    id: 'demo-entrepreneur',
    name: 'Sarah Johnson',
    email: 'sarah@techwave.io',
    role: 'entrepreneur',
    company: 'TechWave AI',
    title: 'Founder & CEO',
    bio: 'Founder of TechWave AI - AI-driven financial analytics platform.',
    fundingStage: 'Seed',
    fundingNeed: '$750K - $1.5M',
    interests: ['FinTech', 'SaaS & B2B', 'AI'],
  },
  'michael@vcinnovate.com': {
    id: 'demo-investor',
    name: 'Michael Rodriguez',
    email: 'michael@vcinnovate.com',
    role: 'investor',
    bio: 'Early-stage investor with focus on B2B SaaS and fintech.',
    investmentRange: '$250K - $1.5M',
    interests: ['FinTech', 'SaaS & B2B'],
    investmentHistory: ['12 investments'],
  },
};

export const DEMO_PASSWORD = 'Password123';

export const isDemoCredentials = (email, password) =>
  DEMO_USERS[email] && password === DEMO_PASSWORD;

export const createDemoSession = (email) => {
  const user = DEMO_USERS[email];
  localStorage.setItem('demoEmail', email);
  return {
    accessToken: `demo-token-${user.role}`,
    refreshToken: `demo-refresh-${user.role}`,
    user,
    demoMode: true,
  };
};

export const getDemoUserFromStorage = () => {
  const email = localStorage.getItem('demoEmail');
  return email ? DEMO_USERS[email] : null;
};

export const isDemoMode = () => localStorage.getItem('demoMode') === 'true';
