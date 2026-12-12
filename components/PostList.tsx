import { PostRow } from "@/components/PostRow";
import type { PostMeta } from "@/lib/posts";

export function PostList({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) {
    return (
      <p className="border-t border-border py-7 text-[15px] text-muted-foreground">
        No posts yet.
      </p>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <PostRow key={post.slug} post={post} />
      ))}
    </div>
  );
}
