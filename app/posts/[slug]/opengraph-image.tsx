import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/og";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const alt = "Post preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function PostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return new ImageResponse(
    (
      <OgCard
        brand={SITE.title}
        title={post?.title ?? SITE.title}
        description={post?.description ?? SITE.description}
        titleSize={52}
        brandSize={24}
        descriptionSize={26}
      />
    ),
    { ...size },
  );
}
