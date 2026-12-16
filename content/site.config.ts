import type { SiteConfig } from "@/types/content";

export const siteConfig: SiteConfig = {
  meta: {
    title: "[PLACEHOLDER: Candidate Name] — Portfolio",
    titleTemplate: "%s | [PLACEHOLDER: Candidate Name]",
    description:
      "[PLACEHOLDER: Professional summary focused on AI/ML foundations, software development, and technical problem-solving.]",
    siteUrl: "https://[PLACEHOLDER: your-domain.com]",
    locale: "en_US",
    author: "[PLACEHOLDER: Candidate Name]",
  },
  accent: {
    name: "precision-blue",
    light: "#005fcc",
    dark: "#60a5fa",
  },
  sections: [
    {
      id: "hero",
      enabled: true,
      label: "Hero",
      navVisible: false,
      order: 1,
    },
    {
      id: "about",
      enabled: true,
      label: "About",
      navVisible: true,
      order: 2,
    },
    {
      id: "skills",
      enabled: true,
      label: "Skills",
      navVisible: true,
      order: 3,
    },
    {
      id: "learning",
      enabled: true,
      label: "Learning",
      navVisible: false,
      order: 4,
    },
    {
      id: "projects",
      enabled: true,
      label: "Projects",
      navVisible: true,
      order: 5,
    },
    {
      id: "education",
      enabled: true,
      label: "Education",
      navVisible: true,
      order: 6,
    },
    {
      id: "experience",
      enabled: true,
      label: "Experience",
      navVisible: true,
      order: 7,
    },
    {
      id: "certifications",
      enabled: true,
      label: "Certifications",
      navVisible: true,
      order: 8,
    },
    {
      id: "achievements",
      enabled: true,
      label: "Achievements",
      navVisible: false,
      order: 9,
    },
    {
      id: "notes",
      enabled: false,
      label: "Notes",
      navVisible: false,
      order: 10,
    },
    {
      id: "contact",
      enabled: true,
      label: "Contact",
      navVisible: true,
      order: 11,
    },
  ],
};
