import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/Prose";
import { formatPostDate } from "@/lib/dates";
import { markdownToHtml } from "@/lib/markdown";
import { getAdjacentPosts, getAllPosts, getPostBySlug } from "@/lib/posts";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {};
  }

  const url = `${SITE.website}/posts/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.pubDatetime.toISOString(),
      authors: [SITE.author],
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const html = await markdownToHtml(post.content);
  const { previous, next } = getAdjacentPosts(slug);

  return (
    <>
      <div className="pb-8">
        <Link
          href="/posts"
          className="text-sm leading-[18px] text-muted transition-colors hover:text-accent"
        >
          ← Writing
        </Link>
      </div>

      <header className="flex flex-col gap-3 pb-9">
        <h1 className="text-[32px] font-bold tracking-tight leading-10 text-foreground">
          {post.title}
        </h1>
        <time
          dateTime={post.pubDatetime.toISOString()}
          className="text-[13px] leading-4 text-muted"
        >
          {formatPostDate(post.pubDatetime)}
        </time>
      </header>

      <Prose html={html} />

      {post.tags.length > 0 ? (
        <div className="mt-10 flex flex-wrap gap-3 border-t border-border py-10">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs leading-4 text-muted"
            >{`#${tag}`}</span>
          ))}
        </div>
      ) : null}

      <nav
        className="flex justify-between gap-3 pb-6"
        aria-label="Adjacent posts"
      >
        <div className="flex w-[48%] flex-col gap-1">
          {previous ? (
            <>
              <span className="text-[13px] leading-4 text-muted">
                ← Previous
              </span>
              <Link
                href={`/posts/${previous.slug}`}
                className="text-sm font-medium leading-[18px] text-foreground"
              >
                {previous.title}
              </Link>
            </>
          ) : null}
        </div>
        <div className="flex w-[48%] flex-col items-end gap-1 text-right">
          {next ? (
            <>
              <span className="text-[13px] leading-4 text-muted">Next →</span>
              <Link
                href={`/posts/${next.slug}`}
                className="text-sm font-medium leading-[18px] text-foreground"
              >
                {next.title}
              </Link>
            </>
          ) : null}
        </div>
      </nav>
    </>
  );
}
