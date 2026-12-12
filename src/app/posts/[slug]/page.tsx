import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, getPostHtml, getPosts, slugify } from "@/lib/posts";
import { formatLongDate } from "@/lib/format";
import { newsreader } from "@/lib/fonts";
import { ogSize } from "@/lib/og";
import { absoluteUrl, site } from "@/lib/site";
import { cn } from "@/lib/utils";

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

function Separator() {
  return (
    <span className="mx-2" aria-hidden>
      /
    </span>
  );
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const result = await getPost((await params).slug);
  if (!result) notFound();
  const { post, newer, older } = result;
  const html = await getPostHtml(post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.pubDatetime.toISOString(),
    ...(post.modDatetime && { dateModified: post.modDatetime.toISOString() }),
    image: absoluteUrl(post.image.url),
    url: absoluteUrl(post.path),
    author: [{ "@type": "Person", name: post.author, url: site.url }],
  };

  const siblings = [
    { label: "Previous", post: older, className: "" },
    { label: "Next", post: newer, className: "sm:col-start-2 sm:text-right" },
  ];

  return (
    <article className={newsreader.variable}>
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
        <h1 className="page-title leading-tight sm:text-[2.5rem]">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          <time dateTime={post.pubDatetime.toISOString()}>
            {formatLongDate(post.pubDatetime)}
          </time>
          <Separator />
          {post.readingMinutes} min read
          {post.modDatetime && (
            <>
              <Separator />
              Updated{" "}
              <time dateTime={post.modDatetime.toISOString()}>
                {formatLongDate(post.modDatetime)}
              </time>
            </>
          )}
        </p>
      </header>

      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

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
            {siblings.map(
              ({ label, post: sibling, className }) =>
                sibling && (
                  <Link
                    key={label}
                    href={sibling.path}
                    className={cn("group", className)}
                  >
                    <span className="text-muted-foreground">{label}</span>
                    <span className="mt-1 block font-medium text-balance group-hover:underline">
                      {sibling.title}
                    </span>
                  </Link>
                )
            )}
          </nav>
        )}
      </footer>
    </article>
  );
}
