import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts, slugify } from "@/lib/posts";
import { formatLongDate } from "@/lib/format";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPost(slug);
  if (!result) return {};
  const { post } = result;
  const image = post.ogImage ?? `/og/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author }],
    alternates: { canonical: post.canonicalURL ?? `/posts/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/posts/${post.slug}`,
      publishedTime: post.pubDatetime.toISOString(),
      modifiedTime: post.modDatetime?.toISOString(),
      authors: [post.author],
      tags: post.tags,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const { slug } = await params;
  const result = await getPost(slug);
  if (!result) notFound();
  const { post, newer, older } = result;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.pubDatetime.toISOString(),
    ...(post.modDatetime && { dateModified: post.modDatetime.toISOString() }),
    image: new URL(post.ogImage ?? `/og/${post.slug}`, site.url).href,
    url: new URL(`/posts/${post.slug}`, site.url).href,
    author: [{ "@type": "Person", name: post.author, url: site.url }],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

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

      <header className="mt-8 mb-12">
        <h1 className="text-3xl leading-tight font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem]">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          <time dateTime={post.pubDatetime.toISOString()}>
            {formatLongDate(post.pubDatetime)}
          </time>
          <span className="mx-2" aria-hidden>
            /
          </span>
          {post.readingMinutes} min read
          {post.modDatetime && (
            <>
              <span className="mx-2" aria-hidden>
                /
              </span>
              Updated{" "}
              <time dateTime={post.modDatetime.toISOString()}>
                {formatLongDate(post.modDatetime)}
              </time>
            </>
          )}
        </p>
      </header>

      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

      <footer className="mt-16 space-y-10 text-sm">
        {post.tags.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-muted-foreground">
            {post.tags.map(tag => (
              <li key={tag}>
                <Link href={`/tags/${slugify(tag)}`} className="ink-link">
                  #{tag}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {(newer || older) && (
          <nav
            aria-label="More posts"
            className="grid gap-6 border-t border-dotted border-rule pt-6 sm:grid-cols-2"
          >
            {older ? (
              <Link href={`/posts/${older.slug}`} className="group">
                <span className="text-muted-foreground">Previous</span>
                <span className="mt-1 block font-medium text-balance group-hover:underline">
                  {older.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link
                href={`/posts/${newer.slug}`}
                className="group sm:text-right"
              >
                <span className="text-muted-foreground">Next</span>
                <span className="mt-1 block font-medium text-balance group-hover:underline">
                  {newer.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </footer>
    </article>
  );
}
