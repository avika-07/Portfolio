import type { ComponentType } from "react";

import { AboutSection } from "@/components/sections/about-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LearningSection } from "@/components/sections/learning-section";
import { NotesSection } from "@/components/sections/notes-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import type { SectionConfig } from "@/types/content";
import { siteConfig } from "@content/site.config";

export const SECTION_REGISTRY: Record<string, ComponentType> = {
  hero: HeroSection,
  about: AboutSection,
  skills: SkillsSection,
  learning: LearningSection,
  projects: ProjectsSection,
  education: EducationSection,
  experience: ExperienceSection,
  certifications: CertificationsSection,
  achievements: AchievementsSection,
  notes: NotesSection,
  contact: ContactSection,
};

export interface RegisteredSection {
  config: SectionConfig;
  Component: ComponentType;
}

export function getEnabledSections(): RegisteredSection[] {
  return [...siteConfig.sections]
    .filter((section) => section.enabled && Boolean(SECTION_REGISTRY[section.id]))
    .sort((a, b) => a.order - b.order)
    .map((config) => ({
      config,
      Component: SECTION_REGISTRY[config.id]!,
    }));
}
