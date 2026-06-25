# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint (eslint-config-next/core-web-vitals + typescript)
```

No test runner is configured yet.

## Stack

- **Next.js 16** with App Router — see `node_modules/next/dist/docs/` for current API reference before writing any code; APIs may differ significantly from prior versions
- **React 19** — new hooks and APIs (e.g. `use`, `useOptimistic`, `useFormStatus`) are available
- **Tailwind CSS v4** — CSS-first configuration via `@theme` blocks in `globals.css`; there is no `tailwind.config.js`. Extend the theme with `@theme` inside CSS files, not a JS config
- **TypeScript** with strict mode; path alias `@/*` maps to the repo root

## Architecture

Entry points:
- `app/layout.tsx` — root layout; loads Geist fonts via `next/font/google`, applies CSS variables
- `app/globals.css` — Tailwind import (`@import "tailwindcss"`) and global CSS variables; theme tokens defined with `@theme inline`
- `app/page.tsx` — home route (`/`)

Route files live under `app/` following Next.js App Router conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts` for API routes).

## Key conventions

- Tailwind v4 custom tokens belong in `app/globals.css` under `@theme inline { ... }`, not in a config file
- `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` are both active; the ESLint config uses the flat config format (`eslint.config.mjs`)
