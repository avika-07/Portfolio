import { Trophy } from "lucide-react";

import { Section } from "@/components/layout/section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { achievementsData } from "@content/achievements";

export function AchievementsSection() {
  return (
    <Section
      id="achievements"
      eyebrow={achievementsData.eyebrow}
      title={achievementsData.title}
      description={achievementsData.description}
      reveal="fade-up"
    >
      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
        data-reveal="fade-up"
        data-reveal-stagger="90"
      >
        {achievementsData.items.map((item) => (
          <Card key={`${item.title}-${item.date}`} className="min-w-0">
            <CardHeader>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <Trophy className="size-3.5" aria-hidden="true" />
                  <span>{item.organization}</span>
                </span>
                <span className="font-mono text-xs text-text-muted">{item.date}</span>
              </div>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <CardDescription className="leading-relaxed">
                {item.summary}
              </CardDescription>
            </CardHeader>

            {item.tags && item.tags.length > 0 && (
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Tag key={tag} size="sm">
                      {tag}
                    </Tag>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
