import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatShortDate } from "@/lib/format";

type Props = {
  posts: PostMeta[];
  showDescription?: boolean;
};

/** Date in a fixed column, title beside it, optional summary underneath. */
export function PostList({ posts, showDescription = true }: Props) {
  if (posts.length === 0) {
    return <p className="text-muted-foreground">Nothing published here yet.</p>;
  }
  return (
    <ul className="divide-y divide-dotted divide-rule">
      {posts.map(post => (
        <li key={post.slug} className="py-5 first:pt-0 last:pb-0">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
            <time
              dateTime={post.pubDatetime.toISOString()}
              className="shrink-0 font-mono text-[0.8125rem] tracking-tight text-muted-foreground sm:w-28"
            >
              {formatShortDate(post.pubDatetime)}
            </time>
            <div className="min-w-0">
              <Link
                href={`/posts/${post.slug}`}
                className="font-medium tracking-tight text-balance ink-link"
              >
                {post.title}
              </Link>
              {showDescription && (
                <p className="mt-1.5 text-sm leading-6 text-pretty text-muted-foreground">
                  {post.description}
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
