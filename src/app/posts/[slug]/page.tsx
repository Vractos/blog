import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts } from "@/lib/posts";
import { newsreader } from "@/lib/fonts";
import { ogSize } from "@/lib/og";
import { Post } from "./post";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const result = await getPost((await params).slug);
  if (!result) return {};
  const { post } = result;
  // Only the generated card has a known size.
  const image = {
    url: post.image.url,
    alt: post.title,
    ...(post.image.generated && ogSize),
  };
  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author }],
    alternates: { canonical: post.canonicalURL ?? post.path },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: post.path,
      publishedTime: post.pubDatetime.toISOString(),
      modifiedTime: post.modDatetime?.toISOString(),
      authors: [post.author],
      tags: post.tags,
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

// Only the back link is URL-independent, so it is the part of the shell every
// link to this route shares. The post itself reads `params` and must stay
// inside <Suspense> (see next/dist/docs/messages/instant-shell-url-data.md).
// Known slugs are still fully prerendered via generateStaticParams.
export default function PostPage({ params }: PageProps<"/posts/[slug]">) {
  return (
    <article className={newsreader.variable}>
      <Link
        href="/posts"
        className="group -ml-0.5 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft
          aria-hidden
          strokeWidth={1.5}
          className="size-4 transition-transform group-hover:-translate-x-0.5"
        />
        Posts
      </Link>

      <Suspense fallback={<PostSkeleton />}>
        <Post params={params} />
      </Suspense>
    </article>
  );
}

// Mirrors the header and first paragraphs of <Post> to avoid layout shift.
function PostSkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="mt-8 mb-12">
        <div className="h-9 w-4/5 rounded bg-muted sm:h-11" />
        <div className="mt-4 h-4 w-48 rounded bg-muted" />
      </div>
      <div className="space-y-3">
        <div className="h-4 rounded bg-muted" />
        <div className="h-4 rounded bg-muted" />
        <div className="h-4 w-11/12 rounded bg-muted" />
        <div className="h-4 w-3/4 rounded bg-muted" />
      </div>
    </div>
  );
}
