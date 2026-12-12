import type { MetadataRoute } from "next";
import { getPosts, getTags } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, tags] = await Promise.all([getPosts(), getTags()]);
  return [
    { url: absoluteUrl("/") },
    { url: absoluteUrl("/posts") },
    { url: absoluteUrl("/about") },
    { url: absoluteUrl("/tags") },
    ...posts.map(post => ({
      url: absoluteUrl(post.path),
      lastModified: post.modDatetime ?? post.pubDatetime,
    })),
    ...tags.map(tag => ({ url: absoluteUrl(`/tags/${tag.slug}`) })),
  ];
}
