import { aiData } from './ai.js';
import { biData } from './bi.js';
import { cnipData } from './cnip.js';
import { patentData } from './patent.js';

export const COURSES = [
  {
    id: 'ai',
    name: 'Artifical Intelligence (AI) For Management ',
    shortName: 'AI Strategy',
    tag: 'AI',
    weeks: 12,
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.1)',
    data: aiData,
  },
  {
    id: 'bi',
    name: 'Business Intelligence & Analytics',
    shortName: 'BI & Analytics',
    tag: 'BI',
    weeks: 12,
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.1)',
    data: biData,
  },
  {
    id: 'cnip',
    name: 'Computer Networks & Internet Protocols',
    shortName: 'CNIP',
    tag: 'CNIP',
    weeks: 11,
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.1)',
    data: cnipData,
  },
  {
    id: 'patent',
    name: 'Patent Law & Intellectual Property',
    shortName: 'Patent Law',
    tag: 'IPR',
    weeks: 12,
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
    data: patentData,
  },
];
