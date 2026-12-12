import type { MetadataRoute } from "next";
import { getPosts, getTags } from "@/lib/posts";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, tags] = await Promise.all([getPosts(), getTags()]);
  const url = (path: string) => new URL(path, site.url).href;
  return [
    { url: url("/") },
    { url: url("/posts") },
    { url: url("/about") },
    { url: url("/tags") },
    ...posts.map(post => ({
      url: url(`/posts/${post.slug}`),
      lastModified: post.modDatetime ?? post.pubDatetime,
    })),
    ...tags.map(tag => ({ url: url(`/tags/${tag.slug}`) })),
  ];
}
