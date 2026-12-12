import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    title: "Notes on code, startups and the stuff in between.",
    subtitle: site.description,
  });
}
