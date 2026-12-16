import { ImageResponse } from "next/og";

import { profileData } from "@content/profile";
import { siteConfig } from "@content/site.config";

export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

function getMonogram(name: string): string {
  const cleaned = name.trim();
  if (!cleaned || cleaned.startsWith("[PLACEHOLDER")) {
    return "P";
  }
  return cleaned.charAt(0).toUpperCase();
}

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#171717",
        color: "#ffffff",
        borderRadius: 7,
        fontSize: 18,
        fontWeight: 600,
        borderBottom: `3px solid ${siteConfig.accent.light}`,
        fontFamily: "sans-serif",
      }}
    >
      {getMonogram(profileData.name)}
    </div>,
    { ...size }
  );
}
