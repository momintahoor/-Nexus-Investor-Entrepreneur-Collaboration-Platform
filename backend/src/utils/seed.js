import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import CollaborationRequest from '../models/CollaborationRequest.js';
import Meeting from '../models/Meeting.js';

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);

  await Promise.all([
    User.deleteMany({}),
    CollaborationRequest.deleteMany({}),
    Meeting.deleteMany({}),
  ]);

  const entrepreneur = await User.create({
    name: 'Sarah Johnson',
    email: 'sarah@techwave.io',
    password: 'Password123',
    role: 'entrepreneur',
    bio: 'Founder of TechWave AI - AI-driven financial analytics platform.',
    company: 'TechWave AI',
    title: 'Founder & CEO',
    fundingStage: 'Seed',
    fundingNeed: '$750K - $1.5M',
    interests: ['FinTech', 'SaaS & B2B', 'AI'],
    startupHistory: ['TechWave AI (2022)'],
  });

  const investors = await User.insertMany([
    {
      name: 'Michael Rodriguez',
      email: 'michael@vcinnovate.com',
      password: 'Password123',
      role: 'investor',
      bio: 'Early-stage investor with focus on B2B SaaS and fintech.',
      investmentRange: '$250K - $1.5M',
      interests: ['FinTech', 'SaaS & B2B'],
      investmentHistory: ['12 investments'],
    },
    {
      name: 'Jennifer Lee',
      email: 'jennifer@impactvc.org',
      password: 'Password123',
      role: 'investor',
      bio: 'Impact investor focused on climate tech and clean energy.',
      investmentRange: '$500K - $3M',
      interests: ['Climate Tech', 'Clean Energy'],
      investmentHistory: ['18 investments'],
    },
    {
      name: 'Robert Torres',
      email: 'robert@healthventures.com',
      password: 'Password123',
      role: 'investor',
      bio: 'Healthcare-focused investor with medical background.',
      investmentRange: '$1M - $5M',
      interests: ['HealthTech', 'Biotech'],
      investmentHistory: ['9 investments'],
    },
  ]);

  await CollaborationRequest.create({
    sender: investors[0]._id,
    receiver: entrepreneur._id,
    message: "I'd like to explore potential investment in TechWave AI.",
    status: 'pending',
  });

  const start = new Date();
  start.setDate(start.getDate() + 2);
  const end = new Date(start);
  end.setHours(end.getHours() + 1);

  await Meeting.create({
    title: 'Investment Discussion',
    description: 'Initial pitch meeting',
    organizer: entrepreneur._id,
    participant: investors[0]._id,
    startTime: start,
    endTime: end,
    status: 'Pending',
    roomId: 'demo-room-1',
  });

  console.log('Seed complete');
  console.log('Demo entrepreneur: sarah@techwave.io / Password123');
  console.log('Demo investor: michael@vcinnovate.com / Password123');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
