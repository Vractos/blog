import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#F4F5F7",
          color: "#1A1D21",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "#1D4E89",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {SITE.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.15 }}>
            Coding, startups, and life
          </div>
          <div style={{ fontSize: 28, color: "#6B7280", lineHeight: 1.35 }}>
            {SITE.description}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
