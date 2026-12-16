import { ImageResponse } from "next/og";

import { profileData } from "@content/profile";
import { siteConfig } from "@content/site.config";

export const dynamic = "force-static";

export const alt = siteConfig.meta.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#fafafa",
        color: "#171717",
        padding: "72px 80px",
        borderTop: `8px solid ${siteConfig.accent.light}`,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 20,
          color: siteConfig.accent.light,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <span>{profileData.headline}</span>
        <span style={{ color: "#595959" }}>{profileData.location}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "#171717",
          }}
        >
          {profileData.name}
        </div>
        <div
          style={{
            fontSize: 28,
            lineHeight: 1.4,
            color: "#404040",
            maxWidth: "960px",
          }}
        >
          {profileData.positioning}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #e4e4e7",
          paddingTop: 24,
          fontSize: 20,
          color: "#595959",
        }}
      >
        <span>{siteConfig.meta.siteUrl}</span>
        <span style={{ color: "#171717", fontWeight: 500 }}>Portfolio</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
