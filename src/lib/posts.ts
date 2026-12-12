import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import remarkToc from "remark-toc";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import type { Root, Element } from "hast";
import { z } from "zod";
import { site } from "@/lib/site";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** This heading is filled in by remark-toc and shown collapsed. */
const TOC_HEADING = "Table of contents";

/** Frontmatter schema. Kept compatible with the old Astro posts. */
const frontmatterSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDatetime: z.coerce.date(),
  modDatetime: z.coerce.date().nullish(),
  author: z.string().default(site.author),
  tags: z.array(z.string()).default(["others"]),
  draft: z.boolean().optional(),
  ogImage: z.string().optional(),
  canonicalURL: z.string().optional(),
});

export type PostMeta = z.infer<typeof frontmatterSchema> & {
  slug: string;
  /** Site-relative URL of the post. */
  path: `/posts/${string}`;
  /** Social card: the frontmatter image, or a generated one. */
  image: { url: string; generated: boolean };
  readingMinutes: number;
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const VIDEO_FILE = /\.(mp4|webm|mov|ogv)(?:[?#]|$)/i;
const YOUTUBE =
  /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/;
const VIMEO = /vimeo\.com\/(?:video\/)?(\d+)/;

/** Turns a Markdown image pointing at a video into a player. */
function toMedia(img: Element) {
  const src = String(img.properties.src ?? "");
  const label = String(img.properties.alt ?? "") || "Video";
  const youtube = src.match(YOUTUBE)?.[1];
  const vimeo = src.match(VIMEO)?.[1];
  if (youtube || vimeo) {
    img.tagName = "iframe";
    img.properties = {
      src: youtube
        ? `https://www.youtube-nocookie.com/embed/${youtube}`
        : `https://player.vimeo.com/video/${vimeo}`,
      title: label,
      loading: "lazy",
      allow: "autoplay; encrypted-media; fullscreen; picture-in-picture",
      allowFullScreen: true,
      referrerPolicy: "strict-origin-when-cross-origin",
    };
  } else if (VIDEO_FILE.test(src)) {
    img.tagName = "video";
    img.properties = {
      src,
      controls: true,
      playsInline: true,
      preload: "metadata",
      ariaLabel: label,
    };
  } else {
    img.properties.loading = "lazy";
    img.properties.decoding = "async";
  }
}

/**
 * Article elements:
 * - `![alt](src)` renders an image, or a player for YouTube, Vimeo and
 *   video files (.mp4, .webm, .mov, .ogv);
 * - `![alt](src "Caption")` alone on a line becomes a <figure> with a caption;
 * - external links open in a new tab.
 */
function rehypeArticleElements() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      const href = node.properties.href;
      if (
        node.tagName === "a" &&
        typeof href === "string" &&
        /^https?:/.test(href)
      ) {
        node.properties.target = "_blank";
        node.properties.rel = ["noopener", "noreferrer"];
        return;
      }
      if (node.tagName !== "p" || !parent || index === undefined) return;
      const elements = node.children.filter(
        c => !(c.type === "text" && !c.value.trim())
      );
      const img = elements[0];
      if (
        elements.length !== 1 ||
        img.type !== "element" ||
        img.tagName !== "img"
      )
        return;
      const caption = img.properties.title;
      delete img.properties.title;
      toMedia(img);
      parent.children[index] = {
        type: "element",
        tagName: "figure",
        properties: {},
        children: caption
          ? [
              img,
              {
                type: "element",
                tagName: "figcaption",
                properties: {},
                children: [{ type: "text", value: String(caption) }],
              },
            ]
          : [img],
      };
    });
    // Images inside running text.
    visit(tree, "element", (node: Element) => {
      if (node.tagName === "img") toMedia(node);
    });
  };
}

/** Wraps the table of contents heading and its list in a <details>. */
function rehypeCollapsibleToc() {
  return (tree: Root) => {
    const nodes = tree.children.filter(n => n.type === "element");
    const index = nodes.findIndex(
      n => n.tagName === "h2" && toString(n).trim() === TOC_HEADING
    );
    const list = nodes[index + 1];
    if (index === -1 || list?.tagName !== "ul") return;
    const summary: Element = {
      type: "element",
      tagName: "summary",
      properties: {},
      children: [{ type: "text", value: "Contents" }],
    };
    Object.assign(nodes[index], {
      tagName: "details",
      properties: { className: ["toc"] },
      children: [summary, list],
    });
    tree.children.splice(tree.children.indexOf(list), 1);
  };
}

const markdownProcessor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkToc, { heading: TOC_HEADING, tight: true })
  // Posts are written by the site owner, so raw HTML (e.g. an <iframe>) is allowed.
  .use(remarkRehype, { allowDangerousHtml: true })
  // Highlight before rehype-raw: re-parsing drops the code fence meta (title, {1-3}).
  .use(rehypePrettyCode, {
    theme: { light: "github-light", dark: "github-dark-dimmed" },
    keepBackground: false,
  })
  .use(rehypeRaw)
  .use(rehypeSlug)
  .use(rehypeCollapsibleToc)
  .use(rehypeArticleElements)
  .use(rehypeStringify);

async function readSource(slug: string) {
  return matter(await readFile(path.join(POSTS_DIR, `${slug}.md`), "utf8"));
}

async function readMeta(slug: string): Promise<PostMeta> {
  const { data, content } = await readSource(slug);
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in content/posts/${slug}.md:\n${z.prettifyError(parsed.error)}`
    );
  }
  const words = content.split(/\s+/).filter(Boolean).length;
  const { ogImage } = parsed.data;
  return {
    ...parsed.data,
    slug,
    path: `/posts/${slug}` as const,
    image: ogImage
      ? { url: ogImage, generated: false }
      : { url: `/og/${slug}`, generated: true },
    readingMinutes: Math.max(1, Math.round(words / 230)),
  };
}

function isPublished(meta: PostMeta) {
  if (meta.draft) return false;
  if (process.env.NODE_ENV === "development") return true;
  return meta.pubDatetime.getTime() <= Date.now();
}

/** All published posts (metadata only), newest first. */
export async function getPosts(): Promise<PostMeta[]> {
  "use cache";
  const slugs = (await readdir(POSTS_DIR))
    .filter(f => f.endsWith(".md") && !f.startsWith("_"))
    .map(f => f.slice(0, -3));
  const posts = await Promise.all(slugs.map(readMeta));
  return posts
    .filter(isPublished)
    .sort((a, b) => b.pubDatetime.getTime() - a.pubDatetime.getTime());
}

/** Rendered article HTML. Only the post page needs it. */
export async function getPostHtml(slug: string) {
  "use cache";
  const { content } = await readSource(slug);
  return String(await markdownProcessor.process(content));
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
