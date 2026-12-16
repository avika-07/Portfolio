import { GraduationCap } from "lucide-react";

import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { educationData } from "@content/education";

export function EducationSection() {
  return (
    <Section
      id="education"
      eyebrow={educationData.eyebrow}
      title={educationData.title}
      description={educationData.description}
      reveal="fade-up"
    >
      <div className="space-y-6" data-reveal="fade-up" data-reveal-stagger="100">
        {educationData.items.map((item) => (
          <Card key={`${item.degree}-${item.institution}`}>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <GraduationCap className="size-4 text-accent" aria-hidden="true" />
                    <CardTitle className="text-xl">{item.degree}</CardTitle>
                    {item.currentSemester && (
                      <Badge variant="accent">{item.currentSemester}</Badge>
                    )}
                  </div>
                  <CardDescription className="text-base text-text-secondary">
                    {item.field} &middot; {item.institution}
                  </CardDescription>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-mono text-xs text-text-primary">
                    {item.period.start} &ndash; {item.period.end}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-text-muted">
                    {item.location}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              {item.coursework.length > 0 && (
                <div>
                  <p className="mb-2.5 font-mono text-xs tracking-wider text-text-muted uppercase">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.coursework.map((course) => (
                      <Tag key={course} size="sm">
                        {course}
                      </Tag>
                    ))}
                  </div>
                </div>
              )}

              {item.honors && item.honors.length > 0 && (
                <div>
                  <p className="mb-2 font-mono text-xs tracking-wider text-text-muted uppercase">
                    Honors
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-text-secondary">
                    {item.honors.map((honor, idx) => (
                      <li key={idx}>{honor}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
