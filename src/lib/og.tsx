import { ImageResponse } from "next/og";
import { palette, site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: plain paper, the title, and the site name. */
export function ogImage({
  title,
  subtitle,
  cta,
}: {
  title: string;
  subtitle?: string;
  cta?: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px 88px",
        background: palette.paper,
        color: palette.ink,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          fontWeight: 600,
          letterSpacing: "-0.03em",
        }}
      >
        {site.title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: title.length > 60 ? 60 : 72,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.04em",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 30, color: palette.muted, maxWidth: 960 }}>
            {subtitle}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: `2px dashed ${palette.rule}`,
          paddingTop: 28,
          fontSize: 26,
          color: palette.muted,
        }}
      >
        <span>{new URL(site.url).host}</span>
        {cta && <span style={{ color: palette.link }}>{cta}</span>}
      </div>
    </div>,
    ogSize
  );
}
