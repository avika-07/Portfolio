import type { ContactData } from "@/types/content";

export const contactData: ContactData = {
  title: "Contact",
  eyebrow: "11 / GET IN TOUCH",
  heading: "Let's connect and discuss technical opportunities.",
  description:
    "[PLACEHOLDER: I am actively seeking student internship roles, research projects, and collaborative engineering opportunities in AI/ML and software systems.]",
  email: "[PLACEHOLDER: candidate.email@example.com]",
  availabilityNote:
    "[PLACEHOLDER: Typically responds within 24–48 hours for academic and engineering inquiries.]",
  socials: [
    {
      platform: "GitHub",
      label: "github.com/[PLACEHOLDER: username]",
      url: "https://github.com/[PLACEHOLDER: username]",
      icon: "github",
    },
    {
      platform: "LinkedIn",
      label: "linkedin.com/in/[PLACEHOLDER: username]",
      url: "https://linkedin.com/in/[PLACEHOLDER: username]",
      icon: "linkedin",
    },
    {
      platform: "Email",
      label: "[PLACEHOLDER: candidate.email@example.com]",
      url: "mailto:[PLACEHOLDER: candidate.email@example.com]",
      icon: "mail",
    },
  ],
};
