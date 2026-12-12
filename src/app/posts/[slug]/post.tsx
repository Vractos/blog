import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPostHtml, slugify } from "@/lib/posts";
import { formatLongDate } from "@/lib/format";
import { absoluteUrl, site } from "@/lib/site";
import { cn } from "@/lib/utils";

function Separator() {
  return (
    <span className="mx-2" aria-hidden>
      /
    </span>
  );
}

export async function Post({
  params,
}: Pick<PageProps<"/posts/[slug]">, "params">) {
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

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

      <footer className="mt-10 space-y-10 text-sm">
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
    </>
  );
}
