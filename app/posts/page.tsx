import type { Metadata } from "next";
import { PostList } from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and notes on coding, startups, and life.",
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="flex flex-col gap-3 pb-10">
        <p className="text-xs font-medium tracking-wide text-primary uppercase">
          Writing
        </p>
        <h1 className="text-[40px] font-bold tracking-tight leading-12 text-foreground">
          Newest first.
        </h1>
        <p className="max-w-[540px] text-[17px] leading-7 text-muted-foreground">
          Notes on building software, shipping quietly, and keeping judgment
          when the tools keep shifting.
        </p>
      </section>
      <PostList posts={posts} />
    </>
  );
}
