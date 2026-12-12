import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import remarkToc from "remark-toc";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import type { Root, Element } from "hast";
import { z } from "zod";
import { site } from "@/lib/site";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** Frontmatter schema. Kept compatible with the old Astro posts. */
const frontmatterSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDatetime: z.coerce.date(),
  modDatetime: z.coerce.date().nullish(),
  author: z.string().default(site.author),
  tags: z.array(z.string()).default(["others"]),
  featured: z.boolean().optional(),
  draft: z.boolean().optional(),
  ogImage: z.string().optional(),
  canonicalURL: z.string().optional(),
});

export type PostMeta = z.infer<typeof frontmatterSchema> & {
  slug: string;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Lazy-load images inside articles. */
function rehypeLazyImages() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName === "img") {
        node.properties.loading = "lazy";
        node.properties.decoding = "async";
      }
    });
  };
}

/** Open external links in a new tab. */
function rehypeExternalLinks() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      const href = node.properties?.href;
      if (
        node.tagName === "a" &&
        typeof href === "string" &&
        /^https?:/.test(href)
      ) {
        node.properties.target = "_blank";
        node.properties.rel = ["noopener", "noreferrer"];
      }
    });
  };
}

/**
 * A "## Table of contents" heading (filled by remark-toc) becomes a
 * collapsed <details> so it doesn't push the article down.
 */
function rehypeCollapsibleToc() {
  return (tree: Root) => {
    const children = tree.children;
    for (let i = 0; i < children.length; i++) {
      const node = children[i];
      if (
        node.type !== "element" ||
        node.tagName !== "h2" ||
        !/^table of contents$/i.test(toString(node).trim())
      )
        continue;
      let j = i + 1;
      while (j < children.length && children[j].type === "text") j++;
      const list = children[j];
      if (list?.type !== "element" || list.tagName !== "ul") continue;
      const details: Element = {
        type: "element",
        tagName: "details",
        properties: { className: ["toc"] },
        children: [
          {
            type: "element",
            tagName: "summary",
            properties: {},
            children: [{ type: "text", value: "Contents" }],
          },
          list,
        ],
      };
      children.splice(i, j - i + 1, details);
    }
  };
}

async function renderMarkdown(markdown: string) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkToc, { heading: "table of contents", tight: true })
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypePrettyCode, {
      theme: { light: "github-light", dark: "github-dark-dimmed" },
      keepBackground: false,
    })
    .use(rehypeCollapsibleToc)
    .use(rehypeLazyImages)
    .use(rehypeExternalLinks)
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

function isPublished(meta: PostMeta) {
  if (meta.draft) return false;
  if (process.env.NODE_ENV === "development") return true;
  return meta.pubDatetime.getTime() <= Date.now();
}

async function readPost(filename: string): Promise<Post> {
  const raw = await readFile(path.join(POSTS_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in content/posts/${filename}:\n${z.prettifyError(parsed.error)}`
    );
  }
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    ...parsed.data,
    slug: filename.replace(/\.mdx?$/, ""),
    readingMinutes: Math.max(1, Math.round(words / 230)),
    html: await renderMarkdown(content),
  };
}

/** All published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  const files = (await readdir(POSTS_DIR)).filter(
    f => /\.mdx?$/.test(f) && !f.startsWith("_")
  );
  const posts = await Promise.all(files.map(readPost));
  return posts
    .filter(isPublished)
    .sort((a, b) => b.pubDatetime.getTime() - a.pubDatetime.getTime());
}

export async function getPost(slug: string) {
  const posts = await getPosts();
  const index = posts.findIndex(p => p.slug === slug);
  if (index === -1) return null;
  return {
    post: posts[index],
    newer: posts[index - 1] ?? null,
    older: posts[index + 1] ?? null,
  };
}

export async function getTags() {
  const posts = await getPosts();
  const tags = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) {
    for (const name of post.tags) {
      const slug = slugify(name);
      const tag = tags.get(slug) ?? { name, slug, count: 0 };
      tag.count += 1;
      tags.set(slug, tag);
    }
  }
  return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getPostsByTag(tagSlug: string) {
  const posts = await getPosts();
  return posts.filter(p => p.tags.some(t => slugify(t) === tagSlug));
}
