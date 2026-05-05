export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Skill {
  name: string;
  pct: number;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface Project {
  num: string;
  label: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  sourceUrl: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  company: string;
  bullets?: string[];
  details?: string[];
  active: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  domain: string;
  dotColor: string;
}

export interface SocialLink {
  icon: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface HeroJsonLine {
  key: string;
  value: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'comment';
}
