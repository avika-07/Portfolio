import { Award, ExternalLink } from "lucide-react";

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { certificationsData } from "@content/certifications";

export function CertificationsSection() {
  return (
    <Section
      id="certifications"
      eyebrow={certificationsData.eyebrow}
      title={certificationsData.title}
      description={certificationsData.description}
      reveal="fade-up"
    >
      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
        data-reveal="fade-up"
        data-reveal-stagger="90"
      >
        {certificationsData.items.map((cert) => (
          <Card
            key={`${cert.title}-${cert.issuer}`}
            interactive
            className="flex min-w-0 flex-col justify-between"
          >
            <div>
              <CardHeader>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                    <Award className="size-3.5" aria-hidden="true" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="font-mono text-xs text-text-muted">
                    {cert.issueDate}
                    {cert.expiryDate ? ` — ${cert.expiryDate}` : ""}
                  </span>
                </div>
                <CardTitle className="text-lg">{cert.title}</CardTitle>
                {cert.credentialId && (
                  <CardDescription className="font-mono text-xs">
                    ID: {cert.credentialId}
                  </CardDescription>
                )}
              </CardHeader>

              {cert.skillsCovered.length > 0 && (
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsCovered.map((skill) => (
                      <Tag key={skill} size="sm">
                        {skill}
                      </Tag>
                    ))}
                  </div>
                </CardContent>
              )}
            </div>

            {cert.url && (
              <CardFooter className="border-t border-border pt-4">
                <Button variant="link" size="sm" className="h-auto px-0" asChild>
                  <a href={cert.url} target="_blank" rel="noopener noreferrer">
                    <span>Verify Credential</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </Button>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
