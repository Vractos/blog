import { getPost, getPosts } from "@/lib/posts";
import { ogImage } from "@/lib/og";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export async function GET(_req: Request, ctx: RouteContext<"/og/[slug]">) {
  const { slug } = await ctx.params;
  const result = await getPost(slug);
  if (!result) return new Response("Not found", { status: 404 });
  return ogImage({ title: result.post.title, cta: "Read the post" });
}
