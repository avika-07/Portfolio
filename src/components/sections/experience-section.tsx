import { ArrowRight, Briefcase } from "lucide-react";

import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { experienceData } from "@content/experience";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow={experienceData.eyebrow}
      title={experienceData.title}
      description={experienceData.description}
      reveal="fade-up"
    >
      {experienceData.items.length === 0 ? (
        <Card className="border-dashed bg-surface-subtle/50" data-reveal="fade-up">
          <CardHeader>
            <div className="mb-2 flex size-10 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface">
              <Briefcase className="size-4 text-accent" aria-hidden="true" />
            </div>
            <CardTitle className="text-lg">{experienceData.emptyState.title}</CardTitle>
            <CardDescription className="max-w-2xl text-sm leading-relaxed">
              {experienceData.emptyState.message}
            </CardDescription>
          </CardHeader>
          {experienceData.emptyState.callToAction && (
            <CardContent>
              <Button variant="outline" size="sm" asChild>
                <a href={experienceData.emptyState.callToAction.href}>
                  <span>{experienceData.emptyState.callToAction.label}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </Button>
            </CardContent>
          )}
        </Card>
      ) : (
        <div className="space-y-6" data-reveal="fade-up" data-reveal-stagger="100">
          {experienceData.items.map((item) => (
            <Card key={`${item.role}-${item.company}-${item.period.start}`}>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-lg">{item.role}</CardTitle>
                      <Badge variant="outline">{item.type}</Badge>
                    </div>
                    <CardDescription className="text-sm text-text-secondary">
                      {item.company} &middot; {item.location}
                    </CardDescription>
                  </div>
                  <span className="font-mono text-xs text-text-muted">
                    {item.period.start} &ndash; {item.period.end}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {item.highlights.length > 0 && (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-text-secondary">
                    {item.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
                {item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <Tag key={tech} size="sm">
                        {tech}
                      </Tag>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
}
