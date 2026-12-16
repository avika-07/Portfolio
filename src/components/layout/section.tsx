import type { ComponentProps, ReactNode } from "react";

import { Container } from "@/components/layout/container";
import type { RevealEffect } from "@/lib/motion/reveal";
import { cn } from "@/lib/utils";

export interface SectionProps extends ComponentProps<"section"> {
  id: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  containerSize?: "default" | "narrow" | "wide";
  reveal?: RevealEffect;
  revealDelay?: number;
  revealDuration?: number;
  revealStagger?: number;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  containerSize = "default",
  reveal = "fade-up",
  revealDelay,
  revealDuration,
  revealStagger,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      data-reveal={reveal}
      {...(revealDelay !== undefined && { "data-reveal-delay": revealDelay.toString() })}
      {...(revealDuration !== undefined && {
        "data-reveal-duration": revealDuration.toString(),
      })}
      {...(revealStagger !== undefined && {
        "data-reveal-stagger": revealStagger.toString(),
      })}
      className={cn(
        "scroll-mt-16 border-b border-border py-16 last:border-b-0 sm:py-24",
        className
      )}
      {...props}
    >
      <Container size={containerSize}>
        {(eyebrow || title || description) && (
          <div className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="mb-2 font-mono text-xs tracking-wider text-accent uppercase">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
