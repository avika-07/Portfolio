"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { SocialIcon } from "@/components/icons/social-icon";
import { Badge } from "@/components/ui/badge";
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
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "@/types/content";

type FilterValue = "all" | ProjectCategory;

const CATEGORY_LABELS: Record<FilterValue, string> = {
  all: "All",
  "ai-ml": "AI / ML",
  web: "Web",
  data: "Data",
  software: "Software",
};

const CATEGORY_ORDER: ProjectCategory[] = ["ai-ml", "web", "data", "software"];

export function ProjectsFilterGrid({ items }: { items: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const availableCategories = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return CATEGORY_ORDER.filter((cat) => (counts.get(cat) ?? 0) > 0).map((cat) => ({
      id: cat,
      label: CATEGORY_LABELS[cat],
      count: counts.get(cat) ?? 0,
    }));
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const gridColsClass =
    filteredItems.length === 1
      ? "grid-cols-1 max-w-2xl"
      : filteredItems.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Projects Coming Soon</CardTitle>
          <CardDescription>
            Add project entries to content/projects.ts to populate this grid.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {availableCategories.length > 1 && (
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            aria-pressed={activeCategory === "all"}
            className={cn(
              "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
              activeCategory === "all"
                ? "border-accent bg-accent-soft text-accent"
                : "border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
            )}
          >
            <span>All</span>
            <span className="text-[11px]">({items.length})</span>
          </button>

          {availableCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              className={cn(
                "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                activeCategory === cat.id
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary"
              )}
            >
              <span>{cat.label}</span>
              <span className="text-[11px]">({cat.count})</span>
            </button>
          ))}
        </div>
      )}

      <div className={cn("grid gap-6", gridColsClass)}>
        {filteredItems.map((project) => {
          const visibleTags = project.tags.slice(0, 4);
          const extraTagCount = project.tags.length - visibleTags.length;

          return (
            <Card
              key={project.slug}
              interactive
              data-reveal="fade-up"
              className="flex min-w-0 flex-col justify-between overflow-hidden"
            >
              <div>
                {project.images.hero && (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block aspect-video w-full overflow-hidden border-b border-border bg-surface-subtle"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.images.hero}
                      alt=""
                      width={600}
                      height={338}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </Link>
                )}

                <CardHeader>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="outline">{CATEGORY_LABELS[project.category]}</Badge>
                      {project.featured && <Badge variant="accent">Featured</Badge>}
                    </div>
                    <span className="font-mono text-xs text-text-muted">
                      {project.date}
                    </span>
                  </div>

                  <CardTitle className="text-lg">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {project.summary}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {visibleTags.map((tag) => (
                      <Tag key={tag} size="sm">
                        {tag}
                      </Tag>
                    ))}
                    {extraTagCount > 0 && (
                      <Tag size="sm" variant="outline">
                        +{extraTagCount}
                      </Tag>
                    )}
                  </div>
                </CardContent>
              </div>

              <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <Button variant="link" size="sm" className="h-auto px-0" asChild>
                  <Link href={`/projects/${project.slug}`}>
                    <span>Case Study</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </Button>

                <div className="flex items-center gap-2">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface-subtle px-2.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                    >
                      <SocialIcon name="github" className="size-3.5" />
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex min-h-9 items-center gap-1 rounded-[var(--radius-sm)] border border-border bg-surface-subtle px-2.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                    >
                      <span>Demo</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
