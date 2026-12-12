import { SITE } from "@/lib/site";
import type { PostMeta } from "@/lib/posts";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/** Builds an RSS 2.0 document from published posts (newest first expected). */
export function buildRssXml({ posts }: { posts: PostMeta[] }): string {
  const items = posts
    .map((post) => {
      const link = `${SITE.website}/posts/${post.slug}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${post.pubDatetime.toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE.title)}</title>
    <link>${escapeXml(SITE.website)}</link>
    <description>${escapeXml(SITE.description)}</description>
    <language>${SITE.lang}</language>
${items}
  </channel>
</rss>
`;
}
