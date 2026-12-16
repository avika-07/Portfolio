/**
 * Core Content Schema Definitions
 *
 * Strict TypeScript interfaces for all data files located in `content/`.
 * Ensures total separation of career data and UI presentation.
 */

export type ProjectCategory = "ai-ml" | "web" | "data" | "software";
export type ProjectStatus = "completed" | "in-progress" | "prototyped" | "archived";

export interface ProjectMetric {
  metric: string;
  value: string;
}

export interface ProjectLinks {
  github?: string;
  demo?: string;
  notebook?: string;
  writeup?: string;
}

export interface ProjectCaseStudy {
  problem: string;
  dataset?: string;
  approach: string;
  stack: string[];
  results: ProjectMetric[];
  learnings: string[];
  nextSteps?: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  tags: string[];
  status: ProjectStatus;
  featured: boolean;
  date: string;
  links: ProjectLinks;
  images: {
    hero: string;
    gallery?: string[];
  };
  caseStudy: ProjectCaseStudy;
}

export interface ProjectsData {
  title: string;
  eyebrow: string;
  description: string;
  items: ProjectItem[];
}

export interface SectionConfig {
  id: string;
  enabled: boolean;
  label: string;
  navVisible: boolean;
  order: number;
}

export interface SiteConfig {
  meta: {
    title: string;
    titleTemplate: string;
    description: string;
    siteUrl: string;
    locale: string;
    author: string;
  };
  accent: {
    name: string;
    light: string;
    dark: string;
  };
  sections: SectionConfig[];
}

export interface ProfileData {
  name: string;
  headline: string;
  positioning: string;
  bio: string[];
  photo: {
    src: string;
    alt: string;
  };
  location: string;
  resumePath: string;
  statusIndicator: {
    active: boolean;
    label: string;
  };
}

export interface SkillItem {
  name: string;
  icon?: string;
  context?: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  description: string;
  skills: SkillItem[];
}

export interface SkillsData {
  title: string;
  eyebrow: string;
  description: string;
  groups: SkillGroup[];
}

export interface LearningItem {
  topic: string;
  category: string;
  status: "exploring" | "in-progress" | "queued";
  description: string;
}

export interface LearningData {
  title: string;
  eyebrow: string;
  description: string;
  items: LearningItem[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: {
    start: string;
    end: string;
  };
  currentSemester?: string;
  coursework: string[];
  honors?: string[];
}

export interface EducationData {
  title: string;
  eyebrow: string;
  description: string;
  items: EducationItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: {
    start: string;
    end: string;
  };
  type: "internship" | "full-time" | "part-time" | "contract" | "open-source";
  highlights: string[];
  technologies: string[];
}

export interface ExperienceData {
  title: string;
  eyebrow: string;
  description: string;
  emptyState: {
    title: string;
    message: string;
    callToAction?: {
      label: string;
      href: string;
    };
  };
  items: ExperienceItem[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
  skillsCovered: string[];
}

export interface CertificationsData {
  title: string;
  eyebrow: string;
  description: string;
  items: CertificationItem[];
}

export interface AchievementItem {
  title: string;
  organization: string;
  date: string;
  summary: string;
  tags?: string[];
}

export interface AchievementsData {
  title: string;
  eyebrow: string;
  description: string;
  items: AchievementItem[];
}

export interface NoteItem {
  slug: string;
  title: string;
  summary: string;
  publishedDate: string;
  tags: string[];
  readingTime: string;
  content: string;
}

export interface NotesData {
  title: string;
  eyebrow: string;
  description: string;
  items: NoteItem[];
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
  icon: string;
}

export interface ContactData {
  title: string;
  eyebrow: string;
  heading: string;
  description: string;
  email: string;
  socials: SocialLink[];
  availabilityNote: string;
}
