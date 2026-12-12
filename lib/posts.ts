import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const postsDirectory = path.join(process.cwd(), "content/posts");

const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  pubDatetime: z.coerce.date(),
  updatedDatetime: z.coerce.date().optional(),
  draft: z.boolean().optional().default(false),
  tags: z.array(z.string()).optional().default([]),
  ogImage: z.string().optional(),
});

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  pubDatetime: Date;
  updatedDatetime?: Date;
  draft: boolean;
  tags: string[];
  ogImage?: string;
};

export type Post = PostMeta & {
  content: string;
};

function parsePostFile(filename: string): Post {
  const slug = filename.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(postsDirectory, filename), "utf8");
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.parse(data);

  return {
    slug,
    title: parsed.title,
    description: parsed.description,
    pubDatetime: parsed.pubDatetime,
    updatedDatetime: parsed.updatedDatetime,
    draft: parsed.draft,
    tags: parsed.tags,
    ogImage: parsed.ogImage,
    content,
  };
}

function listPostFilenames(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((name) => name.endsWith(".md") || name.endsWith(".mdx"));
}

/** Newest published posts first. Drafts excluded unless includeDrafts. */
export function sortPosts({
  posts,
  includeDrafts = false,
}: {
  posts: PostMeta[];
  includeDrafts?: boolean;
}): PostMeta[] {
  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.pubDatetime.getTime() - a.pubDatetime.getTime());
}

export function getAllPosts({
  includeDrafts = false,
}: {
  includeDrafts?: boolean;
} = {}): Post[] {
  const posts = listPostFilenames().map(parsePostFile);
  return sortPosts({ posts, includeDrafts }) as Post[];
}

export function getPostBySlug(slug: string): Post | undefined {
  const mdPath = path.join(postsDirectory, `${slug}.md`);
  const mdxPath = path.join(postsDirectory, `${slug}.mdx`);
  const filename = fs.existsSync(mdPath)
    ? `${slug}.md`
    : fs.existsSync(mdxPath)
      ? `${slug}.mdx`
      : null;

  if (!filename) {
    return undefined;
  }

  const post = parsePostFile(filename);
  if (post.draft) {
    return undefined;
  }
  return post;
}

export function getAdjacentPosts(slug: string): {
  previous: PostMeta | undefined;
  next: PostMeta | undefined;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) {
    return { previous: undefined, next: undefined };
  }

  return {
    // Sorted newest-first: previous chronologically is newer (lower index)
    previous: posts[index + 1],
    next: posts[index - 1],
  };
}
