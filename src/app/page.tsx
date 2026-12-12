import Link from "next/link";
import { PostList } from "@/components/post-list";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

const RECENT = 5;

export default async function HomePage() {
  const posts = await getPosts();
  return (
    <>
      <section className="max-w-xl">
        <h1 className="page-title sm:text-4xl">{site.tagline}</h1>
        <p className="mt-5 text-lg leading-8 text-pretty text-muted-foreground">
          I’m Paulo Vinicius, a developer and indie hacker. I write here about
          building software, running small bets, and life.
        </p>
      </section>

      <section aria-labelledby="recent" className="mt-20">
        <div className="mb-6 flex items-baseline justify-between border-b border-dotted border-rule pb-3">
          <h2 id="recent" className="text-lg font-semibold tracking-tight">
            Recent writing
          </h2>
          {posts.length > RECENT && (
            <Link
              href="/posts"
              className="text-sm text-muted-foreground ink-link"
            >
              All posts
            </Link>
          )}
        </div>
        <PostList posts={posts.slice(0, RECENT)} />
      </section>
    </>
  );
}
