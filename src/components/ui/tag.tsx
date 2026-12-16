import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const tagVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border font-mono text-xs leading-none transition-colors",
  {
    variants: {
      variant: {
        default: "border-border bg-surface-subtle text-text-secondary",
        outline: "border-border bg-transparent text-text-muted",
        accent: "border-accent/25 bg-accent-soft text-accent",
        solid: "border-transparent bg-primary text-primary-foreground",
      },
      size: {
        sm: "px-2 py-1 text-[11px]",
        md: "px-2.5 py-1.5 text-xs",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface TagProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof tagVariants> {}

export function Tag({ className, variant, size, ...props }: TagProps) {
  return <span className={cn(tagVariants({ variant, size }), className)} {...props} />;
}

export { tagVariants };
