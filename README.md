# viniciusr.com

Paulo Vinicius's personal blog. Built with [Next.js](https://nextjs.org) (App Router, Cache Components),
[shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com) primitives, Tailwind CSS v4 and
[Lucide](https://lucide.dev) icons.

## Development

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build
pnpm lint && pnpm format:check
```

## Writing a post

Add a Markdown file to `content/posts/`. The file name becomes the URL (`/posts/<file-name>`).
Files starting with `_` are ignored.

```md
---
title: My post
description: One or two sentences shown in lists and link previews.
pubDatetime: 2026-01-31T10:00:00-03:00
tags: [coding]
draft: false # optional
modDatetime: 2026-02-02T10:00:00-03:00 # optional
ogImage: /images/cover.jpg # optional, otherwise a card is generated
---

## Table of contents

## First section
```

- Put images in `public/images/` and reference them as `/images/<name>`. Add a caption with
  `![alt](/images/x.jpg "Caption")`.
- Videos use the same image syntax: a `.mp4`/`.webm`/`.mov` file plays in the page, and a YouTube
  or Vimeo link becomes an embedded player. Raw HTML (e.g. an `<iframe>`) also works.
- Code fences support a file name, highlighted lines and line numbers:
  ` ```ts title="file.ts" {2-3} showLineNumbers `.
- `content/posts/formatting-reference.md` shows every supported format.
- A `## Table of contents` heading is filled in automatically and shown collapsed.
- Posts with a future `pubDatetime` stay hidden until that time (rechecked every 15 minutes).

## Project layout

| Path                  | What it is                                                               |
| --------------------- | ------------------------------------------------------------------------ |
| `content/posts/`      | Blog posts (Markdown + frontmatter)                                      |
| `src/app/`            | Routes, RSS (`rss.xml`), sitemap, robots, OG images                      |
| `src/components/`     | Site header, footer, post list, theme toggle                             |
| `src/components/ui/`  | shadcn/ui components (add more with `pnpm dlx shadcn@latest add <name>`) |
| `src/lib/site.ts`     | Site title, description, nav and social links                            |
| `src/lib/posts.ts`    | Loads and renders posts (remark/rehype + Shiki)                          |
| `src/app/globals.css` | Design tokens (colors, fonts) and article typography                     |

## Prototyping with Paper

`.mcp.json` registers the [Paper](https://paper.design) MCP server so Claude Code can read and draw on
your Paper canvas. It runs locally: open Paper Desktop with a file loaded, start Claude Code in this
repo, approve the `paper` server, and check it with `/mcp`.
See [Paper's MCP docs](https://paper.design/docs/mcp).
