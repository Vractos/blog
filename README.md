# viniciusr.com

Personal blog for Paulo Vinicius — Next.js App Router, Tailwind CSS 4, TypeScript.

## Develop

```bash
pnpm install
pnpm dev
```

## Scripts

| Command | What it does |
|---------|--------------|
| `pnpm dev` | Dev server |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Vitest (post sorting, RSS, dates) |

## Content

- Posts: `content/posts/*.md` (frontmatter + Markdown)
- Projects: `content/projects.ts` (placeholders; gated by `SHOW_PROJECTS` in `lib/site.ts`)
- Experience: `content/experience.ts` (placeholders marked)
- CV: `public/cv/paulo-vinicius.pdf` (placeholder PDF)

## Stack notes

- System UI sans for all non-code text (no webfonts)
- Code blocks: Shiki `one-dark-pro` in both themes, filename bar + Copy
- Theme: `localStorage` + FOUC-safe inline script
