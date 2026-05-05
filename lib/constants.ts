import type { Stat, SkillGroup, Project, TimelineEntry, Certification, SocialLink } from './types';

export const SITE = {
  name: 'Sarthak S. Surshetwar',
  shortName: 'sarthak',
  email: 'sarthaksurshetwar@gmail.com',
  phone: '+91 8779678150',
  location: 'Mumbai, Maharashtra',
  github: 'https://github.com/sarthak20062007',
  linkedin: 'https://www.linkedin.com/in/sarthak-surshetwar-215483366/',
  navLogo: '~/sarthak.sh',
  status: 'Open to Internship',
} as const;

export const ROLES = [
  'Full Stack Developer',
  'Cybersecurity Researcher',
  'AI Integration Enthusiast',
] as const;

export const HERO_JSON_LINES = [
  '  "name": "Sarthak S. Surshetwar",',
  '  "role": "IT Diploma Student & Developer",',
  '  "location": "Mumbai, Maharashtra",',
  '  "education": "Vidyalankar Polytechnic (2026)",',
  '  "aggregate": "87.28%",',
  '  "status": "available for internship",',
  '  "focus": ["Cybersecurity", "Full Stack Dev", "AI Integration"]',
] as const;

export const BADGE_TAGS = ['Python', 'JavaScript', 'HTML/CSS', 'Cybersecurity', 'AI/ML'] as const;

export const ABOUT_PARAGRAPHS = [
  {
    text: "I'm an <hl>IT Diploma student</hl> at <hl>Vidyalankar Polytechnic, Mumbai</hl> (expected 2026), maintaining an aggregate of <hl>87.28%</hl> up to Semester 5. My core focus areas include <hl>Networking</hl>, <hl>Software Development</hl>, and <hl>Information Security</hl>.",
  },
  {
    text: "I'm passionate about building tangible <hl>real-world projects</hl> ranging from <hl>cybersecurity solutions</hl> to <hl>full-stack web applications</hl>. I completed a remote cybersecurity research internship with <hl>Secure Cyber Future Ltd., London UK</hl> — gaining hands-on experience in threat research and vulnerability assessments.",
  },
  {
    text: "I'm enthusiastic about the synergy between <hl>AI and cybersecurity</hl>, and I'm ready to make valuable contributions within a <hl>team environment</hl>. When I'm not coding, I'm exploring data visualization tools, contributing to open-source ideas, or diving deeper into machine learning concepts.",
  },
] as const;

export const INTERESTS = [
  'AI + Cybersecurity',
  'Full Stack Projects',
  'Data Visualization',
  'Open Source',
] as const;

export const LANGUAGES = [
  { lang: 'English', level: 'Professional' },
  { lang: 'Hindi', level: 'Native' },
  { lang: 'Marathi', level: 'Native' },
] as const;

export const STATS: Stat[] = [
  { value: 2, suffix: '', label: '// projects built' },
  { value: 1, suffix: '', label: '// internship completed' },
  { value: 87, suffix: '%', label: '// diploma aggregate' },
  { value: 4, suffix: '+', label: '// certifications earned' },
];

export const EDUCATION: TimelineEntry[] = [
  {
    period: '2023 — Present (Expected 2026)',
    role: 'Diploma in Information Technology',
    company: 'Vidyalankar Polytechnic · Mumbai',
    details: ['Aggregate: 87.28% (up to Semester 5)', 'Focus: Networking, Software Development, Information Security'],
    active: true,
  },
  {
    period: 'Completed 2023',
    role: 'SSC — 10th Standard',
    company: 'I.E.S. New English School · Mumbai',
    details: ['Score: 82.20%'],
    active: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', pct: 85 },
      { name: 'JavaScript', pct: 88 },
      { name: 'HTML', pct: 92 },
      { name: 'CSS', pct: 90 },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'GitHub', pct: 85 },
      { name: 'Figma', pct: 78 },
      { name: 'VS Code', pct: 90 },
      { name: 'Tableau', pct: 72 },
      { name: 'Power BI', pct: 70 },
    ],
  },
  {
    title: 'Domains',
    skills: [
      { name: 'Cybersecurity', pct: 80 },
      { name: 'Web Development', pct: 88 },
      { name: 'AI / ML', pct: 75 },
      { name: 'Data Analysis', pct: 74 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    num: '01',
    label: 'featured',
    title: 'Spentree — Personal Finance Web Application',
    description:
      'Developed a full-stack web application using HTML, CSS, and JavaScript that combines personal finance tracking with engagement mechanics — XP points, achievement badges, streaks, and savings milestones. Built an AI-driven benchmarking module powered by rule-based financial logic to evaluate user savings performance, displaying real-time metrics including growth rate, volatility risk, and savings rate. Integrated data visualization dashboards for spending trends, category breakdowns, and transaction history to support informed financial decision-making.',
    tags: ['HTML', 'CSS', 'JavaScript', 'AI Logic', 'Data Visualization', 'Gamification'],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    num: '02',
    label: 'group project',
    title: 'HealthGuard AI — AI-Driven Public Health Chatbot',
    description:
      'Collaborated in a team to build a cross-platform mobile health application with an AI-powered chatbot for symptom checking, medication reminders, disease awareness, and medicine scanning. Integrated live health news feeds from WHO and CDC, a multilingual interface supporting multiple languages, and emergency response features including a hospital locator, first aid guide, and Medical ID. Implemented offline support for the Disease Encyclopedia, First Aid Guide, and Medical ID, ensuring full app functionality in low-connectivity environments.',
    tags: ['AI Chatbot', 'Mobile App', 'WHO/CDC API', 'Multilingual', 'Offline Support', 'Healthcare'],
    liveUrl: '#',
    sourceUrl: '#',
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    period: 'Jun 2025 — Aug 2025 (Completed)',
    role: 'Cybersecurity Research Intern',
    company: 'Secure Cyber Future Ltd. · London, UK (Remote)',
    bullets: [
      'Independently researched a wide range of new and emerging cybersecurity threats across domains including network security, application vulnerabilities, social engineering, and malware. Produced a minimum of 12 comprehensive, professionally structured threat reports — each detailing the nature of the threat, its potential impact on businesses and individuals, and a concrete set of remedial actions and mitigation strategies that security teams could act on immediately.',
      'Actively assisted the security operations team in monitoring live security alerts across systems and platforms, contributing to real-time incident management workflows. Played a supporting role in performing root cause analysis on flagged incidents — tracing the origin and behavior of threats — and was responsible for maintaining thorough, well-organized documentation of all incident responses for audit trails and future reference.',
      'Participated hands-on in penetration testing exercises and vulnerability assessment activities targeting both network infrastructure and web application layers. Helped identify, reproduce, and report exploitable weaknesses and security misconfigurations, providing detailed findings to the senior security team to support patch prioritization and risk reduction efforts.',
    ],
    active: true,
  },
];

export const ACHIEVEMENT = {
  header: '> Industrial Hackathon — Team Lead',
  description:
    'Represented as a Team Lead in a high-pressure Industrial Hackathon where the problem statement was issued by Codeterna — a real-world industry challenge requiring teams to ideate, architect, and deliver a fully functional software product within a strict timeframe. Led a multidisciplinary team from the initial brainstorming phase all the way through to final product delivery, making critical decisions around technical architecture, task delegation, and feature prioritization under time constraints. The team successfully designed and built a Gamified Expense Tracking System — a full-stack web application that transformed the traditionally dry experience of personal finance management into an engaging, game-like interface. The system incorporated XP points for financial milestones, achievement badges for savings goals, streak tracking for consistent budgeting behavior, and a leaderboard to encourage healthy financial competition. The project was recognized for its innovation, completeness, and real-world applicability within the hackathon evaluation.',
  tags: ['Team Lead', 'Industrial Hackathon', 'Gamification', 'Codeterna', 'Full Stack', 'Finance Tech', 'Product Delivery'],
} as const;

export const CERTIFICATIONS: Certification[] = [
  { name: 'Deloitte Cyber & Data Analytics Job Simulation', issuer: 'Forage', domain: 'Cybersecurity + Analytics', dotColor: '#58d4e8' },
  { name: 'Prompt Engineering & Multimodal Techniques', issuer: 'LinkedIn Learning', domain: 'AI / Prompt Design', dotColor: '#c084fc' },
  { name: 'AI & Machine Learning Foundations', issuer: 'LinkedIn Learning', domain: 'Machine Learning', dotColor: '#39d353' },
  { name: 'Data Analytics, Tableau & Power BI', issuer: 'Imarticus Learning', domain: 'Data Analytics', dotColor: '#f0c040' },
  { name: 'Figma & Web Development (HTML/CSS/JavaScript)', issuer: 'LinkedIn Learning', domain: 'UI/UX + Frontend', dotColor: '#79c0ff' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { icon: '✉', label: 'email', href: 'mailto:sarthaksurshetwar@gmail.com' },
  { icon: '⊕', label: 'github', href: 'https://github.com/sarthak20062007', external: true },
  { icon: '◈', label: 'linkedin', href: 'https://www.linkedin.com/in/sarthak-surshetwar-215483366/', external: true },
  { icon: '⤓', label: 'resume.pdf', href: '#' },
];

export const NAV_LINKS = [
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'projects', href: '#projects' },
  { label: 'experience', href: '#experience' },
  { label: 'contact', href: '#contact' },
] as const;
