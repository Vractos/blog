import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostList } from "@/components/post-list";
import { getPostsByTag, getTags } from "@/lib/posts";

export async function generateStaticParams() {
  const tags = await getTags();
  return tags.map(tag => ({ tag: tag.slug }));
}

async function findTag(slug: string) {
  const tags = await getTags();
  return tags.find(t => t.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: PageProps<"/tags/[tag]">): Promise<Metadata> {
  const tag = await findTag((await params).tag);
  if (!tag) return {};
  return {
    title: `Posts about ${tag.name}`,
    description: `Everything I’ve written about ${tag.name}.`,
    alternates: { canonical: `/tags/${tag.slug}` },
  };
}

// Only the back link is URL-independent, so it is the part of the shell every
// link to this route shares. Anything that reads `params` must stay inside
// <Suspense> (see next/dist/docs/messages/instant-shell-url-data.md).
// Known tags are still fully prerendered via generateStaticParams.
export default function TagPage({ params }: PageProps<"/tags/[tag]">) {
  return (
    <>
      <Link href="/tags" className="text-sm text-muted-foreground ink-link">
        All topics
      </Link>
      <Suspense fallback={<TagPostsSkeleton />}>
        <TagPosts params={params} />
      </Suspense>
    </>
  );
}

async function TagPosts({ params }: Pick<PageProps<"/tags/[tag]">, "params">) {
  const tag = await findTag((await params).tag);
  if (!tag) notFound();
  const posts = await getPostsByTag(tag.slug);
  return (
    <>
      <h1 className="mt-6 page-title">#{tag.name}</h1>
      <div className="mt-12">
        <PostList posts={posts} />
      </div>
    </>
  );
}

// Mirrors the heading and first rows of <PostList> to avoid layout shift.
function TagPostsSkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="mt-6 h-9 w-40 rounded bg-muted" />
      <ul className="mt-12 space-y-10">
        {[0, 1, 2].map(i => (
          <li key={i} className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <div className="h-4 w-24 shrink-0 rounded bg-muted sm:w-28" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="h-3.5 w-full rounded bg-muted" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
