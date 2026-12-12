import { THEME_LIGHT } from "@/lib/site";

export function OgCard({
  brand,
  title,
  description,
  titleSize = 56,
  brandSize = 28,
  descriptionSize = 28,
  brandUppercase = false,
}: {
  brand: string;
  title: string;
  description: string;
  titleSize?: number;
  brandSize?: number;
  descriptionSize?: number;
  brandUppercase?: boolean;
}) {
  const brandStyle: Record<string, string | number> = {
    fontSize: brandSize,
    fontWeight: 600,
    color: THEME_LIGHT.accent,
  };
  if (brandUppercase) {
    brandStyle.letterSpacing = "0.08em";
    brandStyle.textTransform = "uppercase";
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        backgroundColor: THEME_LIGHT.background,
        color: THEME_LIGHT.foreground,
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div style={brandStyle}>{brand}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.15 }}>
          {title}
        </div>
        <div
          style={{
            fontSize: descriptionSize,
            color: THEME_LIGHT.muted,
            lineHeight: 1.35,
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
}
