# Contributing to context.me

Thanks for your interest. context.me is early and moving fast — contributions are welcome but please read this first.

## What we need help with

- **Backend**: Supabase auth + context storage
- **MCP server**: The actual MCP endpoint implementation
- **Sync detection**: Real conversation history analysis
- **Connections**: OAuth flows for Calendar, GitHub, Notion, etc.
- **UI polish**: Responsive design, accessibility, dark mode

## How to contribute

1. **Check issues first** — see if there's an existing issue before opening a new one
2. **Open an issue** to discuss before writing large PRs
3. **Fork → branch → PR** — keep PRs focused on one thing
4. **Match the code style** — TypeScript strict, functional React, no Tailwind (custom CSS vars only)

## Dev setup

```bash
git clone https://github.com/ChrisJDiMarco/context-me
cd context-me
npm install
npm run dev
```

## Branch naming

- `feat/description` — new feature
- `fix/description` — bug fix
- `chore/description` — tooling, deps, refactors

## PR requirements

- TypeScript must compile (`npm run type-check`)
- No new `any` types
- Component files stay under 200 lines — split if needed
- New constants go in `lib/data.ts`

## Questions

Open a GitHub Discussion or reach out to [@ChrisJDiMarco](https://github.com/ChrisJDiMarco).
