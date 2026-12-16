import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { learningData } from "@content/learning";

const STATUS_LABEL: Record<string, string> = {
  "in-progress": "In Progress",
  exploring: "Exploring",
  queued: "Queued",
};

export function LearningSection() {
  return (
    <Section
      id="learning"
      eyebrow={learningData.eyebrow}
      title={learningData.title}
      description={learningData.description}
      reveal="fade-up"
    >
      <div
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
        data-reveal="fade-up"
        data-reveal-stagger="80"
      >
        {learningData.items.map((item) => (
          <Card key={item.topic} className="flex min-w-0 flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <Tag size="sm">{item.category}</Tag>
                <Badge variant={item.status === "in-progress" ? "accent" : "outline"}>
                  {STATUS_LABEL[item.status] ?? item.status}
                </Badge>
              </div>
              <CardTitle className="text-base">{item.topic}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
