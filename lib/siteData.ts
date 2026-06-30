import type { LucideIcon } from 'lucide-react';
import {
  Crown,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Linkedin,
  Github,
} from 'lucide-react';

export type Company = {
  name: string;
  description: string;
  category: string;
  color: string;
  icon: string;
  href: string;
};

export type HubItem = Company | null;

export type CoreValue = {
  title: string;
  icon: LucideIcon;
  description: string;
};

export type ContactMethod = {
  icon: LucideIcon;
  label: string;
  value: string;
};

export type FooterLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterLinkGroup = {
  title: string;
  items: FooterLinkItem[];
};

export type FormData = {
  name: string;
  email: string;
  message: string;
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#companies' },
  { label: 'Values', href: '#values' },
  { label: 'Contact', href: '#contact' },
];

export const heroTitle = 'JGIX';
export const heroHeadline = 'Connected Ventures. Exponential Impact.';
export const heroCopy =
  'JGIX architects, funds, and scales premium software ventures—connecting domain expertise, product craft, and growth to deliver market-leading outcomes.';

export const heroHighlights = [
  {
    title: 'Luxray Strategy',
    description: 'Signature parent-level vision for market-defining growth.',
  },
  {
    title: 'Premium Craft',
    description: 'Curated venture design, operations, and brand excellence.',
  },
  {
    title: 'Global Reach',
    description: 'A parent portfolio built across elite markets and sectors.',
  },
];

export const stats = [
  { value: '6+', label: 'Portfolio Companies', icon: '🏢' },
  { value: '500+', label: 'Elite Team Members', icon: '👥' },
  { value: '30+', label: 'Markets Served', icon: '🌍' },
  { value: '$1B+', label: 'Combined Valuation', icon: '💎' },
];

export const companies: Company[] = [
  {
    name: 'SoftwareOne',
    description:
      'Modern enterprise platforms that transform core operations with cloud-native architecture, workflow automation, and secure integrations.',
    category: 'Enterprise',
    color: 'from-blue-500 to-blue-600',
    icon: '🏢',
    href: '#contact',
  },
  {
    name: 'AI Nexus',
    description:
      'An enterprise AI platform for production ML, model orchestration, and real-time predictive analytics that unlocks data value.',
    category: 'AI/ML',
    color: 'from-purple-500 to-purple-600',
    icon: '🤖',
    href: '#contact',
  },
  {
    name: 'FinTech Flow',
    description:
      'Composable payments, banking APIs, and embedded finance infrastructure enabling fast, secure digital commerce and modern banking experiences.',
    category: 'FinTech',
    color: 'from-green-500 to-green-600',
    icon: '💰',
    href: '#contact',
  },
  {
    name: 'CyberShield',
    description:
      'Proactive threat detection, incident response, and compliance tooling that protects critical assets and reduces risk exposure.',
    category: 'Security',
    color: 'from-red-500 to-red-600',
    icon: '🛡️',
    href: '#contact',
  },
  {
    name: 'HealthTech Pro',
    description:
      'End-to-end clinical workflows, telehealth solutions, and patient engagement tools that improve outcomes and operational efficiency.',
    category: 'Healthcare',
    color: 'from-pink-500 to-pink-600',
    icon: '⚕️',
    href: '#contact',
  },
  {
    name: 'CloudWave',
    description:
      'Secure multi-cloud infrastructure, platform services, and orchestration to accelerate scalable, cost-effective enterprise transformation.',
    category: 'Cloud',
    color: 'from-cyan-500 to-cyan-600',
    icon: '☁️',
    href: '#contact',
  },
  {
    name: 'QuantumGrid',
    description:
      'A high-performance distributed compute and data fabric powering real-time analytics, streaming compute, and global-scale workloads.',
    category: 'Data',
    color: 'from-indigo-500 to-indigo-600',
    icon: '⚡',
    href: '#contact',
  },
  {
    name: 'DevStream Labs',
    description:
      'Developer tooling, CI/CD automation, and observability that accelerates delivery velocity and strengthens engineering reliability.',
    category: 'Platform',
    color: 'from-slate-500 to-slate-600',
    icon: '🛠️',
    href: '#contact',
  },
];

export const hubLayout: HubItem[] = [
  companies[0],
  companies[1],
  companies[2],
  companies[3],
  null,
  companies[4],
  companies[5],
  companies[6],
  companies[7],
];

export const aboutHighlights = [
  'Strategic Vision',
  'Global Network',
  'Operational Excellence',
  'Talent Development',
];

export const aboutStats = [
  { number: '18+', label: 'Years Experience', emoji: '📅' },
  { number: '150+', label: 'Successful Exits', emoji: '🎯' },
  { number: '45+', label: 'Industry Awards', emoji: '🏆' },
  { number: '99%', label: 'Success Rate', emoji: '⭐' },
];

export const coreValues: CoreValue[] = [
  {
    title: 'Innovation',
    icon: Lightbulb,
    description: 'Pioneering solutions that shape the future',
  },
  {
    title: 'Integrity',
    icon: ShieldCheck,
    description: 'Honest partnerships built on trust',
  },
  {
    title: 'Excellence',
    icon: Sparkles,
    description: 'Uncompromising quality in all endeavors',
  },
  {
    title: 'Impact',
    icon: Target,
    description: 'Meaningful contributions to global progress',
  },
];

export const contactMethods: ContactMethod[] = [
  { icon: Mail, label: 'Email', value: 'partnerships@jgix.global' },
  { icon: MapPin, label: 'Headquarters', value: 'San Francisco, California, USA' }, // VERIFY THIS ADDRESS
  { icon: Phone, label: 'Direct Line', value: '+1 (555) JGIX-123' }, // UPDATE TO REAL PHONE NUMBER
];

export const footerGroups: FooterLinkGroup[] = [
  {
    title: 'Company',
    items: [
      { label: 'About', href: '#about' },
      { label: 'Portfolio', href: '#companies' },
      { label: 'Values', href: '#values' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'News', href: '#about' }, // UPDATE TO REAL /news PAGE
      { label: 'Team', href: '#about' }, // UPDATE TO REAL /team PAGE
      { label: 'Case Studies', href: '#companies' }, // UPDATE TO REAL /case-studies PAGE
      { label: 'Reports', href: '#about' }, // UPDATE TO REAL /reports PAGE
    ],
  },
];

export const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/jgix_global', label: 'Twitter' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/jgix-global/', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/jgix-global', label: 'GitHub' },
];