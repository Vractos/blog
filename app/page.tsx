import Link from "next/link";
import { FindMeOn } from "@/components/SocialIcons";
import { PostList } from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts().slice(0, SITE.postsPerHome);

  return (
    <>
      <section className="flex flex-col gap-5 pb-14">
        <p className="text-xs font-medium tracking-wide text-primary uppercase">
          Coding, startups, and life
        </p>
        <h1 className="text-[40px] font-bold tracking-tight leading-12 text-foreground">
          I write about building software when the tools keep shifting.
        </h1>
        <p className="text-[17px] leading-7 text-foreground">
          I&apos;m Paulo Vinicius — engineer and indie hacker. This is where I
          think in public about coding, startups, and the parts of the craft
          that don&apos;t show up in a changelog.
        </p>
        <FindMeOn />
      </section>

      <section>
        <h2 className="pb-5 text-xl font-semibold tracking-tight text-foreground">
          Writing
        </h2>
        <PostList posts={posts} />
        <div className="pt-7">
          <Link
            href="/posts"
            className="text-[15px] font-medium leading-[18px] text-primary underline decoration-1"
          >
            All writing →
          </Link>
        </div>
      </section>
    </>
  );
}
