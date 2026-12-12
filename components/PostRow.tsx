import Link from "next/link";
import { formatPostDate } from "@/lib/dates";
import type { PostMeta } from "@/lib/posts";

export function PostRow({ post }: { post: PostMeta }) {
  return (
    <article className="flex flex-col gap-2 border-t border-border py-7 sm:flex-row sm:gap-7">
      <time
        dateTime={post.pubDatetime.toISOString()}
        className="w-[118px] shrink-0 text-sm leading-[22px] text-muted-foreground tabular-nums"
      >
        {formatPostDate(post.pubDatetime)}
      </time>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Link
          href={`/posts/${post.slug}`}
          className="text-lg font-semibold tracking-[-0.01em] leading-6 text-foreground underline decoration-1 underline-offset-[3px]"
        >
          {post.title}
        </Link>
        <p className="text-[15px] leading-[22px] text-muted-foreground">{post.description}</p>
      </div>
    </article>
  );
}
