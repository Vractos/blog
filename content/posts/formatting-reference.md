---
title: "Formatting reference: everything a post can do"
description: A sample post that shows every format the blog supports, from text and lists to code, tables, images and video.
pubDatetime: 2026-12-12T10:00:00-03:00
tags:
  - meta
---

This post is a living style guide. It uses every format the blog supports, so you can see how each one looks in light and dark mode. Text can be **bold**, _italic_, **_both_**, ~~struck through~~, <mark>highlighted</mark> or `inline code`. Links look [like this](https://nextjs.org), keyboard keys like <kbd>⌘</kbd> + <kbd>K</kbd>, and footnotes like this one.[^1]

## Table of contents

## Headings

Use `##` for sections. Deeper levels are for structure inside a long section.

### A third-level heading

Paragraph text under a third-level heading.

#### A fourth-level heading

Paragraph text under a fourth-level heading. Every heading gets an id, so you can link to it, like [this link back to Headings](#headings).

## Quotes

> Simplicity is prerequisite for reliability.
>
> — Edsger W. Dijkstra

## Lists

An unordered list, with a nested level:

- Write the first draft
- Cut it in half
  - Remove adjectives
  - Remove the second example
- Publish

An ordered list:

1. Read the error message
2. Read it again, slowly
3. Search for the exact text

A task list:

- [x] Move the blog to Next.js
- [x] Add video embeds
- [ ] Write the next post

## Code

A plain block, with no language:

```
$ pnpm build
✓ Compiled successfully
```

A shell command:

```bash
pnpm dlx shadcn@latest add dialog
```

A block with a file name, highlighted lines (`{4-6}`) and line numbers (`showLineNumbers`):

```ts title="src/lib/format.ts" {4-6} showLineNumbers
import { site } from "@/lib/site";

/** "3 Apr 2025", used in post lists. */
const short = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: site.timezone,
});

export const formatShortDate = (date: Date) => short.format(date);
```

Highlighted words, with `/getPosts/`:

```tsx /getPosts/
export default async function HomePage() {
  const posts = await getPosts();
  return <PostList posts={posts.slice(0, 5)} />;
}
```

A diff:

```diff
- const theme = "github-dark";
+ const theme = { light: "github-light", dark: "github-dark-dimmed" };
```

## Tables

| Format    | Markdown            | Notes                  |
| :-------- | :------------------ | ---------------------: |
| Bold      | `**text**`          |                Any text |
| Video     | `![alt](file.mp4)`  |      mp4, webm, mov, ogv |
| YouTube   | `![alt](youtu.be/…)`|  Privacy-enhanced mode |

## Images

An image with a caption. The caption comes from the text in quotes: `![alt](src "Caption")`.

![A meme about vibe coding](/images/vibe-coding.jpg "Images can have a caption underneath.")

The same syntax without quotes gives an image with no caption:

![It ain't much, but it's honest work](/images/aint-much.jpg)

## Video

A video file uses the image syntax: `![Description](/videos/clip.mp4 "Caption")`. It plays in the page with native controls.

![A flower opening, time-lapse](https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4 "A video file, played in the page (CC0 sample from MDN).")

A YouTube link with the same syntax becomes an embedded player, in YouTube's privacy-enhanced mode:

![Big Buck Bunny, by the Blender Foundation](https://www.youtube.com/watch?v=aqz-KE-bpKQ "YouTube: Big Buck Bunny, Blender Foundation.")

Vimeo works the same way:

![The New Vimeo Player](https://vimeo.com/76979871)

Anything else can be embedded with raw HTML, for example an `<iframe>` from another site.

## Collapsible sections

<details>
<summary>Click to expand</summary>

Hidden content goes here. It can hold any Markdown: **bold**, `code`, lists and links.

</details>

## Dividers

Three dashes on their own line make a divider:

---

That's everything. The footnotes collect at the end of the post.

[^1]: Footnotes are written as `[^1]` in the text, with the note itself anywhere in the file.
