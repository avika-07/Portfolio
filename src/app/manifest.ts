import type { MetadataRoute } from "next";

import { profileData } from "@content/profile";
import { siteConfig } from "@content/site.config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.meta.title,
    short_name: profileData.name.includes("[PLACEHOLDER")
      ? "Portfolio"
      : profileData.name,
    description: siteConfig.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: siteConfig.accent.light,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
