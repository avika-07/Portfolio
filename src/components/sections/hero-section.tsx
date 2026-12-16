import { ArrowRight, Download } from "lucide-react";

import { SocialIcon } from "@/components/icons/social-icon";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { contactData } from "@content/contact";
import { profileData } from "@content/profile";

export function HeroSection() {
  const heroSocials = contactData.socials.filter(
    (s) =>
      s.platform.toLowerCase() === "github" || s.platform.toLowerCase() === "linkedin"
  );

  return (
    <Section id="hero" reveal="fade-up" className="py-20 sm:py-28">
      <div className="max-w-3xl min-w-0">
        {profileData.statusIndicator.active && (
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 shadow-[var(--shadow-card)]">
            <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="min-w-0 font-mono text-xs break-words text-text-secondary">
              {profileData.statusIndicator.label}
            </span>
          </div>
        )}

        <p className="font-mono text-xs tracking-wider break-words text-accent uppercase">
          {profileData.headline}
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] break-words text-text-primary sm:text-5xl">
          {profileData.name}
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed break-words text-text-secondary sm:text-xl">
          {profileData.positioning}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button variant="default" size="lg" asChild>
            <a href="#projects">
              <span>View Projects</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </Button>

          <Button variant="outline" size="lg" asChild>
            <a href={profileData.resumePath} download>
              <Download className="size-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </Button>

          {heroSocials.length > 0 && (
            <div className="flex items-center gap-2 sm:ml-2">
              {heroSocials.map((social) => (
                <Button key={social.platform} variant="ghost" size="default" asChild>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.platform} profile`}
                  >
                    <SocialIcon name={social.icon} className="size-4" />
                    <span>{social.platform}</span>
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="max-w-full break-words whitespace-normal">
            {profileData.location}
          </Badge>
        </div>
      </div>
    </Section>
  );
}
