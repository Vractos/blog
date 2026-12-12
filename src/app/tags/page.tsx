import type { Metadata } from "next";
import Link from "next/link";
import { getTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Topics",
  description: "Posts grouped by topic.",
  alternates: { canonical: "/tags" },
};

export default async function TagsPage() {
  const tags = await getTags();
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-[-0.04em]">Topics</h1>
      <ul className="mt-10 divide-y divide-dotted divide-rule">
        {tags.map(tag => (
          <li
            key={tag.slug}
            className="flex items-baseline justify-between py-3"
          >
            <Link href={`/tags/${tag.slug}`} className="font-medium ink-link">
              {tag.name}
            </Link>
            <span className="font-mono text-sm text-muted-foreground">
              {tag.count} {tag.count === 1 ? "post" : "posts"}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
