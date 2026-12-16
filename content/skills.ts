import type { SkillsData } from "@/types/content";

export const skillsData: SkillsData = {
  title: "Technical Skills",
  eyebrow: "03 / CAPABILITIES",
  description:
    "Curated technical competencies organized by domain. Focused on foundational mechanics rather than superficial proficiency scores.",
  groups: [
    {
      id: "machine-learning",
      name: "Machine Learning & Data",
      description: "Data modeling, statistical analysis, and applied ML workflows.",
      skills: [
        {
          name: "Python",
          icon: "python",
          context: "Primary language for computation and ML",
        },
        {
          name: "scikit-learn",
          icon: "scikitlearn",
          context: "Classical ML algorithms & pipelines",
        },
        {
          name: "Pandas",
          icon: "pandas",
          context: "Data manipulation and cleaning",
        },
        {
          name: "NumPy",
          icon: "numpy",
          context: "Vectorized numerical operations",
        },
        {
          name: "Matplotlib / Seaborn",
          icon: "matplotlib",
          context: "Exploratory data visualization",
        },
        {
          name: "SQL",
          icon: "postgresql",
          context: "Relational queries and data aggregation",
        },
      ],
    },
    {
      id: "software-engineering",
      name: "Software Development",
      description: "Core programming languages, architecture, and engineering practices.",
      skills: [
        {
          name: "C / C++",
          icon: "cplusplus",
          context: "Core academic programming & data structures",
        },
        {
          name: "Java",
          icon: "java",
          context: "Object-oriented software design",
        },
        {
          name: "TypeScript / JavaScript",
          icon: "typescript",
          context: "Modern web and scripting",
        },
        {
          name: "Data Structures & Algorithms",
          context: "Algorithmic problem solving",
        },
        {
          name: "HTML5 & CSS3",
          icon: "html5",
          context: "Semantic web and accessibility standards",
        },
      ],
    },
    {
      id: "tools-workflow",
      name: "Tools & Environment",
      description: "Developer tooling, version control, and Unix foundations.",
      skills: [
        {
          name: "Git & GitHub",
          icon: "git",
          context: "Version control & collaboration",
        },
        {
          name: "Linux / Bash",
          icon: "linux",
          context: "Shell scripting & command-line navigation",
        },
        {
          name: "VS Code",
          icon: "vscode",
          context: "Primary development environment",
        },
        {
          name: "Jupyter Notebooks",
          icon: "jupyter",
          context: "Interactive data exploration",
        },
      ],
    },
  ],
};
