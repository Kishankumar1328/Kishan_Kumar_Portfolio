export type ContactPlatformId =
  | 'email'
  | 'linkedin'
  | 'github'
  | 'gitlab'
  | 'phone';

export interface ContactLink {
  id: ContactPlatformId;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  iconSrc?: string;
}

export interface HeroSocialLink {
  id: 'github' | 'linkedin' | 'gitlab';
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  iconSrc?: string | string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export type ProjectFilterCategory =
  | 'All'
  | 'AI & Agentic'
  | 'Computer Vision & ML'
  | 'Data & Analytics'
  | 'Web & Fintech';

export interface ProjectItem {
  id: string;
  title: string;
  eyebrow: string;
  tagline: string;
  category: string;
  filterGroup: Exclude<ProjectFilterCategory, 'All'>;
  badgeType: string;
  bentoSpan: 4 | 6 | 8 | 12;
  cardBg: string;
  trimWhiteBorder?: boolean;
  summary: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  results: string[];
  link: string;
  demo?: string;
  image: string;
}

export interface TimelineEntry {
  step: string;
  kind: 'Experience' | 'Education';
  roleOrDegree: string;
  organization: string;
  duration: string;
  logo: string;
  isCurrent?: boolean;
  summary?: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
}

export interface VerifiedHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface ContactApiResponse {
  ok: boolean;
  mode: 'resend' | 'gmail-fallback';
  message: string;
  gmailUrl: string;
}
