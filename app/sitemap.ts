import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { NAV, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${SITE.website}/posts/${post.slug}`,
    lastModified: post.updatedDatetime ?? post.pubDatetime,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE.website,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...NAV.map((item) => ({
      url: `${SITE.website}${item.href}`,
      lastModified: new Date(),
      changeFrequency:
        item.href === "/posts" ? ("weekly" as const) : ("monthly" as const),
      priority: item.href === "/posts" ? 0.9 : 0.6,
    })),
    ...posts,
  ];
}
