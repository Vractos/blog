@AGENTS.md

## Project notes

- Personal blog on Next.js 16 (App Router, `cacheComponents`), shadcn/ui (`base-nova` style, Base UI primitives), Tailwind v4, Lucide icons.
- Posts live in `content/posts/*.md`; loading and rendering is in `src/lib/posts.ts` (`"use cache"`).
- Design is intentionally minimal: one narrow column (`max-w-2xl`), Geist for UI, Newsreader serif for article text, Geist Mono for dates and code, a single violet `--link` accent. Keep new UI within these tokens (`src/app/globals.css`).
- Icons: Lucide only, `strokeWidth={1.5}`.
- Paper MCP (`.mcp.json`) is available when Paper Desktop is running locally; use it to prototype layouts before coding them.
- Run `pnpm lint`, `pnpm typecheck`, `pnpm format:check` and `pnpm build` before committing.
