import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/og";
import { SITE } from "@/lib/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <OgCard
        brand={SITE.title}
        title="Coding, startups, and life"
        description={SITE.description}
        brandUppercase
      />
    ),
    { ...size },
  );
}
