import { ArrowLeft, BookOpen, ExternalLink, FileText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SocialIcon } from "@/components/icons/social-icon";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { projectsData } from "@content/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.items.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.items.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
      publishedTime: project.date,
      tags: project.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectsData.items.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const { caseStudy, links, images } = project;
  const hasDataset = Boolean(caseStudy.dataset && caseStudy.dataset.trim().length > 0);
  const hasResults = Boolean(caseStudy.results && caseStudy.results.length > 0);
  const hasLearnings = Boolean(caseStudy.learnings && caseStudy.learnings.length > 0);
  const hasNextSteps = Boolean(caseStudy.nextSteps && caseStudy.nextSteps.length > 0);
  const hasGallery = Boolean(images.gallery && images.gallery.length > 0);

  return (
    <main className="py-12 sm:py-20">
      <Container size="narrow">
        <div className="mb-8">
          <Button variant="ghost" size="sm" className="-ml-3" asChild>
            <Link href="/#projects">
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
          </Button>
        </div>

        <article className="space-y-10">
          <header className="space-y-4 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{project.category}</Badge>
              <Badge variant="outline">{project.status}</Badge>
              <span className="font-mono text-xs text-text-muted">{project.date}</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              {project.title}
            </h1>

            <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
              {project.summary}
            </p>

            {(links.github || links.demo || links.notebook || links.writeup) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {links.github && (
                  <Button variant="default" size="sm" asChild>
                    <a href={links.github} target="_blank" rel="noopener noreferrer">
                      <SocialIcon name="github" className="size-4" />
                      <span>Source Code</span>
                    </a>
                  </Button>
                )}
                {links.demo && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={links.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="size-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  </Button>
                )}
                {links.notebook && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={links.notebook} target="_blank" rel="noopener noreferrer">
                      <BookOpen className="size-4" aria-hidden="true" />
                      <span>Notebook</span>
                    </a>
                  </Button>
                )}
                {links.writeup && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={links.writeup} target="_blank" rel="noopener noreferrer">
                      <FileText className="size-4" aria-hidden="true" />
                      <span>Write-up</span>
                    </a>
                  </Button>
                )}
              </div>
            )}

            {project.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tags.map((tag) => (
                  <Tag key={tag} size="sm">
                    {tag}
                  </Tag>
                ))}
              </div>
            )}
          </header>

          {images.hero && (
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface-subtle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.hero}
                alt={`${project.title} preview`}
                width={1200}
                height={675}
                fetchPriority="high"
                decoding="sync"
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          {hasResults && (
            <section
              aria-labelledby="case-study-results"
              className="space-y-4"
              data-reveal="fade-up"
            >
              <h2
                id="case-study-results"
                className="font-mono text-xs tracking-wider text-accent uppercase"
              >
                Results &amp; Outcomes
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {caseStudy.results.map((result) => (
                  <Card key={result.metric}>
                    <CardHeader className="pb-2">
                      <CardTitle className="font-mono text-xs font-normal text-text-muted">
                        {result.metric}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xl font-semibold tracking-tight text-text-primary">
                        {result.value}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          <section
            aria-labelledby="case-study-problem"
            className="space-y-3"
            data-reveal="fade-up"
          >
            <h2
              id="case-study-problem"
              className="text-xl font-semibold tracking-tight text-text-primary"
            >
              Problem Statement
            </h2>
            <p className="text-base leading-relaxed text-text-secondary">
              {caseStudy.problem}
            </p>
          </section>

          {hasDataset && (
            <section
              aria-labelledby="case-study-dataset"
              className="space-y-3"
              data-reveal="fade-up"
            >
              <h2
                id="case-study-dataset"
                className="text-xl font-semibold tracking-tight text-text-primary"
              >
                Dataset &amp; Inputs
              </h2>
              <p className="text-base leading-relaxed text-text-secondary">
                {caseStudy.dataset}
              </p>
            </section>
          )}

          <section
            aria-labelledby="case-study-approach"
            className="space-y-3"
            data-reveal="fade-up"
          >
            <h2
              id="case-study-approach"
              className="text-xl font-semibold tracking-tight text-text-primary"
            >
              Technical Approach
            </h2>
            <p className="text-base leading-relaxed text-text-secondary">
              {caseStudy.approach}
            </p>
          </section>

          {caseStudy.stack.length > 0 && (
            <section
              aria-labelledby="case-study-stack"
              className="space-y-3"
              data-reveal="fade-up"
            >
              <h2
                id="case-study-stack"
                className="text-xl font-semibold tracking-tight text-text-primary"
              >
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {caseStudy.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </section>
          )}

          {hasLearnings && (
            <section
              aria-labelledby="case-study-learnings"
              className="space-y-3"
              data-reveal="fade-up"
            >
              <h2
                id="case-study-learnings"
                className="text-xl font-semibold tracking-tight text-text-primary"
              >
                Key Learnings
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-text-secondary">
                {caseStudy.learnings.map((learning, index) => (
                  <li key={index}>{learning}</li>
                ))}
              </ul>
            </section>
          )}

          {hasNextSteps && (
            <section
              aria-labelledby="case-study-next-steps"
              className="space-y-3"
              data-reveal="fade-up"
            >
              <h2
                id="case-study-next-steps"
                className="text-xl font-semibold tracking-tight text-text-primary"
              >
                Next Steps
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-text-secondary">
                {caseStudy.nextSteps?.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </section>
          )}

          {hasGallery && (
            <section
              aria-labelledby="case-study-gallery"
              className="space-y-3"
              data-reveal="fade-up"
            >
              <h2
                id="case-study-gallery"
                className="text-xl font-semibold tracking-tight text-text-primary"
              >
                Gallery
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {images.gallery?.map((src, index) => (
                  <div
                    key={src}
                    className="overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface-subtle"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`${project.title} gallery image ${index + 1}`}
                      width={600}
                      height={338}
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      </Container>
    </main>
  );
}
