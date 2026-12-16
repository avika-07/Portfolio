import { TechIcon } from "@/components/icons/tech-icon";
import { Section } from "@/components/layout/section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { skillsData } from "@content/skills";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow={skillsData.eyebrow}
      title={skillsData.title}
      description={skillsData.description}
      reveal="fade-up"
    >
      <div
        className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        data-reveal="fade-up"
        data-reveal-stagger="90"
      >
        {skillsData.groups.map((group) => (
          <Card key={group.id} className="flex min-w-0 flex-col">
            <CardHeader className="border-b border-border pb-4">
              <CardTitle className="text-lg">{group.name}</CardTitle>
              <CardDescription>{group.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-5">
              <ul className="space-y-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-border bg-surface-subtle/60 px-3 py-2.5 transition-colors hover:border-border-strong"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface">
                      <TechIcon icon={skill.icon} className="size-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text-primary">
                        {skill.name}
                      </p>
                      {skill.context && (
                        <p className="mt-0.5 text-xs leading-snug text-text-muted">
                          {skill.context}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
