import { MapPin } from "lucide-react";

import { Section } from "@/components/layout/section";
import { Card, CardContent } from "@/components/ui/card";
import { profileData } from "@content/profile";

export function AboutSection() {
  return (
    <Section id="about" eyebrow="02 / ABOUT" title="Background & Focus" reveal="fade-up">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_280px] lg:gap-12">
        <div className="min-w-0 space-y-4">
          {profileData.bio.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed break-words text-text-secondary sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <Card
          className="min-w-0 overflow-hidden"
          data-reveal="fade-up"
          data-reveal-delay="100"
        >
          <div className="aspect-square w-full overflow-hidden border-b border-border bg-surface-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profileData.photo.src}
              alt={profileData.photo.alt}
              width={280}
              height={280}
              className="h-full w-full object-cover"
            />
          </div>
          <CardContent className="p-4">
            <p className="text-sm font-medium break-words text-text-primary">
              {profileData.name}
            </p>
            <p className="mt-1 flex min-w-0 items-center gap-1.5 font-mono text-xs text-text-muted">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">{profileData.location}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
