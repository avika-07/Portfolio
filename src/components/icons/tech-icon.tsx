import { Code2 } from "lucide-react";

import { cn } from "@/lib/utils";

const KNOWN_DEVICONS = new Set([
  "python",
  "scikitlearn",
  "pandas",
  "numpy",
  "matplotlib",
  "postgresql",
  "cplusplus",
  "java",
  "typescript",
  "html5",
  "git",
  "linux",
  "vscode",
  "jupyter",
]);

export function TechIcon({ icon, className }: { icon?: string; className?: string }) {
  const key = icon?.toLowerCase().trim();

  if (!key || !KNOWN_DEVICONS.has(key)) {
    return (
      <Code2
        className={cn("size-4 shrink-0 text-text-muted", className)}
        aria-hidden="true"
      />
    );
  }

  const maskUrl = `url(/icons/tech/${key}.svg)`;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-4 shrink-0 bg-current text-text-secondary",
        className
      )}
      style={{
        WebkitMaskImage: maskUrl,
        maskImage: maskUrl,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
