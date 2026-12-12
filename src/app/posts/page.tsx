import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/post-list";
import { getPosts, getTags } from "@/lib/posts";
import { getYear } from "@/lib/format";

export const metadata: Metadata = {
  title: "Posts",
  description: "Everything I’ve written, newest first.",
  alternates: { canonical: "/posts" },
};

export default async function PostsPage() {
  const [posts, tags] = await Promise.all([getPosts(), getTags()]);

  const byYear = new Map<string, typeof posts>();
  for (const post of posts) {
    const year = getYear(post.pubDatetime);
    byYear.set(year, [...(byYear.get(year) ?? []), post]);
  }

  return (
    <>
      <h1 className="text-3xl font-semibold tracking-[-0.04em]">Posts</h1>
      <p className="mt-3 text-muted-foreground">
        Everything I’ve written, newest first.
      </p>

      <div className="mt-14 space-y-14">
        {[...byYear].map(([year, items]) => (
          <section key={year} aria-labelledby={`y-${year}`}>
            <h2
              id={`y-${year}`}
              className="mb-6 border-b border-dotted border-rule pb-3 font-mono text-sm text-muted-foreground"
            >
              {year}
            </h2>
            <PostList posts={items} />
          </section>
        ))}
      </div>

      {tags.length > 0 && (
        <section aria-labelledby="topics" className="mt-20">
          <h2 id="topics" className="text-sm font-medium">
            Browse by topic
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {tags.map(tag => (
              <li key={tag.slug}>
                <Link href={`/tags/${tag.slug}`} className="ink-link">
                  {tag.name}
                </Link>
                <span className="ml-1 font-mono text-xs">{tag.count}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
