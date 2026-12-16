import { Section } from "@/components/layout/section";
import { ProjectsFilterGrid } from "@/components/projects/projects-filter-grid";
import { projectsData } from "@content/projects";

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      eyebrow={projectsData.eyebrow}
      title={projectsData.title}
      description={projectsData.description}
      reveal="fade-up"
    >
      <ProjectsFilterGrid items={projectsData.items} />
    </Section>
  );
}
