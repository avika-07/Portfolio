import { BookText } from "lucide-react";

import { Section } from "@/components/layout/section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { notesData } from "@content/notes";

export function NotesSection() {
  return (
    <Section
      id="notes"
      eyebrow={notesData.eyebrow}
      title={notesData.title}
      description={notesData.description}
      reveal="fade-up"
    >
      <div className="space-y-4" data-reveal="fade-up" data-reveal-stagger="80">
        {notesData.items.map((note) => (
          <Card key={note.slug}>
            <CardHeader>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <BookText className="size-3.5" aria-hidden="true" />
                  <span>{note.publishedDate}</span>
                </span>
                <span className="font-mono text-xs text-text-muted">
                  {note.readingTime}
                </span>
              </div>
              <CardTitle className="text-lg">{note.title}</CardTitle>
              <CardDescription className="leading-relaxed">
                {note.summary}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {note.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <Tag key={tag} size="sm">
                      {tag}
                    </Tag>
                  ))}
                </div>
              )}

              <details className="group rounded-[var(--radius-sm)] border border-border bg-surface-subtle/60 p-3">
                <summary className="cursor-pointer font-mono text-xs font-medium text-text-primary select-none">
                  Read Note
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {note.content}
                </p>
              </details>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
