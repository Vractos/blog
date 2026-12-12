import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

export default async function TagPage({ params }: PageProps<"/tags/[tag]">) {
  const tag = await findTag((await params).tag);
  if (!tag) notFound();
  const posts = await getPostsByTag(tag.slug);
  return (
    <>
      <Link href="/tags" className="text-sm text-muted-foreground ink-link">
        All topics
      </Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-[-0.04em]">
        #{tag.name}
      </h1>
      <div className="mt-12">
        <PostList posts={posts} />
      </div>
    </>
  );
}
