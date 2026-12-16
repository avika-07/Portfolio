import type { ProjectsData } from "@/types/content";

export const projectsData: ProjectsData = {
  title: "Featured Projects",
  eyebrow: "05 / SELECTED WORK",
  description:
    "Applied case studies spanning machine learning exploration, data pipelines, and software development.",
  items: [
    {
      slug: "ml-predictive-pipeline",
      title: "[PLACEHOLDER: Predictive Machine Learning Pipeline]",
      summary:
        "[PLACEHOLDER: End-to-end classification pipeline featuring exploratory data analysis, feature engineering, and cross-validated evaluation.]",
      category: "ai-ml",
      tags: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      status: "completed",
      featured: true,
      date: "2026-09",
      links: {
        github: "https://github.com/[PLACEHOLDER: username/project-one]",
        demo: "https://example.com/[PLACEHOLDER: project-one-demo]",
        notebook: "https://github.com/[PLACEHOLDER: username/project-one/notebooks]",
      },
      images: {
        hero: "/images/projects/project-one-hero.svg",
      },
      caseStudy: {
        problem:
          "[PLACEHOLDER: Problem statement describing the specific analytical or predictive challenge tackled by this project.]",
        dataset:
          "[PLACEHOLDER: Dataset origin, size, target distribution, and preprocessing considerations.]",
        approach:
          "[PLACEHOLDER: Technical approach including baseline models, hyperparameter optimization, and validation strategies.]",
        stack: ["Python 3.11", "scikit-learn", "Pandas", "Seaborn"],
        results: [
          {
            metric: "[PLACEHOLDER: Accuracy / F1-Score]",
            value: "[PLACEHOLDER: e.g. 91.4%]",
          },
          {
            metric: "[PLACEHOLDER: Inference Latency]",
            value: "[PLACEHOLDER: < 15ms]",
          },
        ],
        learnings: [
          "[PLACEHOLDER: Key technical insight gained about data distribution or regularization.]",
          "[PLACEHOLDER: Workflow improvement regarding reproducible feature transformations.]",
        ],
        nextSteps: [
          "[PLACEHOLDER: Future improvement such as model quantization or containerized serving.]",
        ],
      },
    },
    {
      slug: "tabular-data-analytics-engine",
      title: "[PLACEHOLDER: High-Throughput Tabular Analysis Engine]",
      summary:
        "[PLACEHOLDER: Automated exploratory data analysis toolkit designed to compute statistical profiles and detect distributional anomalies.]",
      category: "data",
      tags: ["Python", "Pandas", "SQL", "Statistical Testing"],
      status: "completed",
      featured: true,
      date: "2026-07",
      links: {
        github: "https://github.com/[PLACEHOLDER: username/project-two]",
      },
      images: {
        hero: "/images/projects/project-two-hero.svg",
      },
      caseStudy: {
        problem:
          "[PLACEHOLDER: Repetitive manual auditing required for high-dimensional tabular datasets.]",
        approach:
          "[PLACEHOLDER: Implemented structured profile generation with schema inference and outlier flagging.]",
        stack: ["Python", "SQLite", "Polars", "Pandas"],
        results: [
          {
            metric: "[PLACEHOLDER: Profile Time]",
            value: "[PLACEHOLDER: 4x speedup]",
          },
        ],
        learnings: [
          "[PLACEHOLDER: Memory efficiency trade-offs between Polars and Pandas on large partitions.]",
        ],
      },
    },
    {
      slug: "system-utility-application",
      title: "[PLACEHOLDER: Modular Software Tooling Utility]",
      summary:
        "[PLACEHOLDER: Clean command-line and API utility demonstrating modular architectural patterns, strict types, and unit testing.]",
      category: "software",
      tags: ["TypeScript", "Node.js", "Jest", "CLI"],
      status: "in-progress",
      featured: false,
      date: "2026-05",
      links: {
        github: "https://github.com/[PLACEHOLDER: username/project-three]",
      },
      images: {
        hero: "/images/projects/project-three-hero.svg",
      },
      caseStudy: {
        problem:
          "[PLACEHOLDER: Standardized configuration synchronization across local developer environments.]",
        approach:
          "[PLACEHOLDER: Designed a strictly validated CLI schema parser with atomic filesystem writes.]",
        stack: ["TypeScript", "Node.js", "Zod", "Vitest"],
        results: [
          {
            metric: "[PLACEHOLDER: Test Coverage]",
            value: "[PLACEHOLDER: 96%]",
          },
        ],
        learnings: [
          "[PLACEHOLDER: Handling cross-platform filesystem edge cases gracefully in Node.js.]",
        ],
      },
    },
  ],
};
