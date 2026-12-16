import { ImageResponse } from "next/og";

import { profileData } from "@content/profile";
import { siteConfig } from "@content/site.config";

export const dynamic = "force-static";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

function getMonogram(name: string): string {
  const cleaned = name.trim();
  if (!cleaned || cleaned.startsWith("[PLACEHOLDER")) {
    return "P";
  }
  return cleaned.charAt(0).toUpperCase();
}

export default function AppleIcon() {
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
        borderRadius: 36,
        fontSize: 96,
        fontWeight: 600,
        borderBottom: `12px solid ${siteConfig.accent.light}`,
        fontFamily: "sans-serif",
      }}
    >
      {getMonogram(profileData.name)}
    </div>,
    { ...size }
  );
}
