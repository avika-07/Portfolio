import { siteConfig } from "@content/site.config";
import { skillsData } from "@content/skills";

const FALLBACK_SITE_ORIGIN = "https://example.com";

/**
 * Resolves the canonical site origin URL from `content/site.config.ts`.
 * Falls back to RFC 2606 `https://example.com` while `siteUrl` contains a placeholder.
 */
export function getSiteOrigin(): URL {
  const raw = siteConfig.meta.siteUrl?.trim() ?? "";
  if (!raw || raw.includes("[PLACEHOLDER")) {
    return new URL(FALLBACK_SITE_ORIGIN);
  }
  try {
    return new URL(raw);
  } catch {
    return new URL(FALLBACK_SITE_ORIGIN);
  }
}

export function getCanonicalUrl(pathname: string): string {
  return new URL(pathname, getSiteOrigin()).toString();
}

export function getSeoKeywords(): string[] {
  const skillNames = skillsData.groups.flatMap((group) =>
    group.skills.map((skill) => skill.name)
  );
  return Array.from(new Set(skillNames));
}
