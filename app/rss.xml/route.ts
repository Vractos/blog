import { buildRssXml } from "@/lib/feed";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

export function GET() {
  const xml = buildRssXml({ posts: getAllPosts() });
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
