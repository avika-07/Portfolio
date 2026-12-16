import { ArrowUpRight, Mail } from "lucide-react";

import { SocialIcon } from "@/components/icons/social-icon";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { contactData } from "@content/contact";

export function ContactSection() {
  return (
    <Section
      id="contact"
      eyebrow={contactData.eyebrow}
      title={contactData.title}
      reveal="fade-up"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
        <Card className="min-w-0" data-reveal="fade-up">
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl">{contactData.heading}</CardTitle>
            <CardDescription className="pt-1 text-base leading-relaxed">
              {contactData.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              variant="default"
              size="lg"
              className="h-auto min-h-11 max-w-full py-2.5 text-left break-all whitespace-normal"
              asChild
            >
              <a href={`mailto:${contactData.email}`}>
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span>{contactData.email}</span>
              </a>
            </Button>
            <p className="font-mono text-xs text-text-muted">
              {contactData.availabilityNote}
            </p>
          </CardContent>
        </Card>

        <div
          className="grid min-w-0 grid-cols-1 gap-3"
          data-reveal="fade-up"
          data-reveal-stagger="70"
        >
          {contactData.socials.map((social) => {
            const isExternal = social.url.startsWith("http");
            return (
              <a
                key={social.platform}
                href={social.url}
                {...(isExternal && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="group flex min-h-16 items-center justify-between gap-4 rounded-[var(--radius-md)] border border-border bg-surface p-4 shadow-[var(--shadow-card)] transition-colors hover:border-border-strong"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface-subtle text-text-secondary transition-colors group-hover:text-accent">
                    <SocialIcon name={social.icon} className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text-primary">
                      {social.platform}
                    </p>
                    <p className="truncate font-mono text-xs text-text-muted">
                      {social.label}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-text-muted transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
