import type { MetadataRoute } from "next";

import { getCanonicalUrl } from "@/lib/seo";
import { projectsData } from "@content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();

  const projectRoutes: MetadataRoute.Sitemap = projectsData.items.map((project) => ({
    url: getCanonicalUrl(`/projects/${project.slug}`),
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: getCanonicalUrl("/"),
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
