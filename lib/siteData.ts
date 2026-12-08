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

export type WorkItem = {
  name: string;
  description: string;
  category: string;
  color: string;
  icon: string;
  href: string;
  outcome: string;
};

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

export type Service = {
  title: string;
  description: string;
  icon: string;
  points: string[];
};

export type FormData = {
  name: string;
  email: string;
  message: string;
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Values', href: '#values' },
  { label: 'Contact', href: '#contact' },
];

export const heroTitle = 'JGIX';
export const heroHeadline = 'Build. Automate. Scale.';
export const heroCopy =
  'JGIX delivers practical digital solutions for real businesses—from Python automation and websites to API integrations, AI chatbots, and WordPress support.';

export const heroHighlights = [
  {
    title: 'Automation First',
    description: 'Save hours with scripts and workflows that handle repetitive work.',
  },
  {
    title: 'Fast Delivery',
    description: 'Clean, reliable builds focused on solving the problem quickly.',
  },
  {
    title: 'Practical Support',
    description: 'From setup to fixes, get hands-on help that keeps things running.',
  },
];

export const stats = [
  { value: '8+', label: 'Core Services', icon: '🧰' },
  { value: '24-72h', label: 'Typical Turnaround', icon: '⚡' },
  { value: '100%', label: 'Custom Solutions', icon: '🎯' },
  { value: 'End-to-End', label: 'Build to Support', icon: '🤝' },
];

export const services: Service[] = [
  {
    title: 'Python Automation',
    description: 'Automation solutions that save time and reduce manual work for growing businesses.',
    icon: '🐍',
    points: ['Data scraping scripts', 'Excel automation', 'Email automation', 'Simple bots'],
  },
  {
    title: 'Website Development',
    description: 'Modern, responsive websites built to launch fast and represent your business professionally.',
    icon: '🌐',
    points: ['Portfolio websites', 'Business landing pages', 'Simple e-commerce sites', 'Fast deployment & hosting setup'],
  },
  {
    title: 'Bug Fixing & Code Debugging',
    description: 'Quick diagnosis and fixes for errors so your product keeps running smoothly.',
    icon: '🛠️',
    points: ['Small bug fixes', 'Error troubleshooting', 'Performance issue checks', 'Code cleanup'],
  },
  {
    title: 'API Integration',
    description: 'Connect your product with the tools and platforms your business depends on.',
    icon: '🔌',
    points: ['Payment gateway integration', 'Third-party API setup', 'AI API integration (chatbots, assistants)'],
  },
  {
    title: 'Database Setup & Optimization',
    description: 'Reliable data foundations that keep your applications organized and scalable.',
    icon: '🗄️',
    points: ['MySQL, PostgreSQL, MongoDB setup', 'Schema & data organization', 'Basic optimization and cleanup'],
  },
  {
    title: 'AI Chatbot Setup',
    description: 'Practical chatbot solutions to handle customer questions and automate support.',
    icon: '🤖',
    points: ['Dialogflow setup', 'Botpress setup', 'Custom FAQ/chat flows', 'Website integration'],
  },
  {
    title: 'WordPress Setup & Fixes',
    description: 'Launch and maintain WordPress sites with the right setup, fixes, and improvements.',
    icon: '🧩',
    points: ['Theme installation', 'Error fixes', 'Plugin setup', 'Speed improvements'],
  },
  {
    title: 'Basic Web3 Services',
    description: 'Foundational Web3 features for websites and apps, from wallet connections to simple smart contract integrations.',
    icon: '⛓️',
    points: ['Wallet connect (MetaMask & Web3 wallets)', 'Basic smart contract deployment', 'Token/NFT showcase landing pages', 'Web3.js / Ethers.js integration'],
  },
];

export const works: WorkItem[] = [
  {
    name: 'Lead Scraping & Excel Reports',
    description: 'Automated data collection and clean Excel reporting to replace repetitive manual research.',
    category: 'Automation',
    color: 'from-emerald-500 to-teal-600',
    icon: '📊',
    href: '#contact',
    outcome: 'Saves hours of manual work',
  },
  {
    name: 'Email & Task Automation Bots',
    description: 'Simple Python bots that handle routine emails, file tasks, and scheduled workflows.',
    category: 'Automation',
    color: 'from-green-500 to-emerald-600',
    icon: '⚙️',
    href: '#contact',
    outcome: 'Faster, consistent operations',
  },
  {
    name: 'Business Landing Pages',
    description: 'Conversion-focused landing pages for services and products, built to load fast and look professional.',
    category: 'Web',
    color: 'from-blue-500 to-cyan-600',
    icon: '🖥️',
    href: '#contact',
    outcome: 'Launch-ready web presence',
  },
  {
    name: 'Portfolio & E-commerce Sites',
    description: 'Responsive portfolio and simple e-commerce websites with clean UI and easy deployment.',
    category: 'Web',
    color: 'from-cyan-500 to-blue-600',
    icon: '🛒',
    href: '#contact',
    outcome: 'Sell and showcase online',
  },
  {
    name: 'Bug Fixes & Debugging',
    description: 'Targeted troubleshooting to fix errors, improve stability, and clean up problematic code.',
    category: 'Support',
    color: 'from-amber-500 to-orange-600',
    icon: '🧪',
    href: '#contact',
    outcome: 'Stable, reliable apps',
  },
  {
    name: 'Payment & API Integrations',
    description: 'Secure third-party and payment gateway integrations, including AI API connections.',
    category: 'Integration',
    color: 'from-purple-500 to-violet-600',
    icon: '🔗',
    href: '#contact',
    outcome: 'Connected business tools',
  },
  {
    name: 'AI Chatbot Setup',
    description: 'Dialogflow/Botpress chatbot flows integrated into websites to answer FAQs and capture leads.',
    category: 'AI',
    color: 'from-pink-500 to-rose-600',
    icon: '💬',
    href: '#contact',
    outcome: '24/7 customer responses',
  },
  {
    name: 'WordPress & Database Setup',
    description: 'WordPress theme/plugin fixes, speed improvements, and organized MySQL/PostgreSQL/MongoDB setups.',
    category: 'Support',
    color: 'from-slate-500 to-slate-700',
    icon: '🗃️',
    href: '#contact',
    outcome: 'Solid site & data foundation',
  },
  {
    name: 'Wallet Connect Integration',
    description: 'Connect web apps to crypto wallets for authentication and basic blockchain interactions.',
    category: 'Web3',
    color: 'from-violet-500 to-indigo-600',
    icon: '👛',
    href: '#contact',
    outcome: 'Seamless wallet onboarding',
  },
  {
    name: 'Smart Contract & dApp Basics',
    description: 'Basic smart contract deployment and simple dApp interfaces for tokens, NFTs, or utility flows.',
    category: 'Web3',
    color: 'from-fuchsia-500 to-purple-600',
    icon: '📜',
    href: '#contact',
    outcome: 'Launch-ready Web3 basics',
  },
];

export const workCategories = ['Automation', 'Web', 'Integration', 'AI', 'Web3', 'Support'];

export const aboutHighlights = [
  'Practical, business-focused solutions',
  'Fast communication and delivery',
  'Clean, maintainable implementation',
  'Support from setup to fixes',
];

export const aboutStats = [
  { number: '8+', label: 'Core Services', emoji: '🧰' },
  { number: '24-72h', label: 'Typical Turnaround', emoji: '⚡' },
  { number: '100%', label: 'Tailored Work', emoji: '🎯' },
  { number: 'E2E', label: 'Build & Support', emoji: '🤝' },
];

export const coreValues: CoreValue[] = [
  {
    title: 'Innovation',
    icon: Lightbulb,
    description: 'Smart solutions that solve real problems',
  },
  {
    title: 'Integrity',
    icon: ShieldCheck,
    description: 'Honest communication and dependable delivery',
  },
  {
    title: 'Excellence',
    icon: Sparkles,
    description: 'Quality work with attention to detail',
  },
  {
    title: 'Impact',
    icon: Target,
    description: 'Results that save time and grow your business',
  },
];

export const contactMethods: ContactMethod[] = [
  { icon: Mail, label: 'Email', value: 'official.jgix@gmail.com' },
  { icon: MapPin, label: 'Location', value: 'India (Serving clients worldwide)' },
  { icon: Phone, label: 'Availability', value: 'Mon–Sat, 9:00 AM – 7:00 PM IST' },
];

export const footerGroups: FooterLinkGroup[] = [
  {
    title: 'Company',
    items: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Work', href: '#work' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Services',
    items: [
      { label: 'Python Automation', href: '#services' },
      { label: 'Website Development', href: '#services' },
      { label: 'API Integration', href: '#services' },
      { label: 'AI Chatbot Setup', href: '#services' },
    ],
  },
];

export const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/jgix_global', label: 'Twitter' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/jgix-global/', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/jgix-global', label: 'GitHub' },
];
