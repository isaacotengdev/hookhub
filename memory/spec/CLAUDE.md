# HookHub — Product Specification (MVP)

## Overview

HookHub is a community-curated directory of open-source Claude Code hooks. It lets developers discover, browse, and link out to hooks they can copy into their own Claude Code setup.

Claude Code hooks are user-defined shell commands, HTTP endpoints, or LLM prompts that execute automatically at specific points in Claude Code's lifecycle (e.g. `PreToolUse`, `PostToolUse`, `SessionStart`, `Stop`). They give developers deterministic control over Claude's behaviour — enforcing rules, automating tasks, and integrating with external tools — without relying on prompts.

HookHub surfaces the best community hooks in one place.

---

## MVP Scope

The MVP focuses exclusively on **browsing and discovering hooks**. No user accounts, no submissions, no ratings — just a clean, fast grid of hooks.

### In scope

- Static homepage displaying all hooks in a responsive grid
- Each hook card shows: name, category, short description, and a link to its GitHub repo
- Category filter to narrow down the grid
- Basic search by name or description

### Out of scope (post-MVP)

- User authentication
- Hook submission / community contributions via UI
- Ratings, likes, or bookmarks
- Hook detail pages
- Versioning or changelogs
- Backend API or database
- Comments or discussion

---

## Data Model

Hooks are stored in a static TypeScript data file (`lib/hooks.ts`) for the MVP. Each hook has:

```ts
type HookCategory =
  | "safety"
  | "automation"
  | "notifications"
  | "security"
  | "testing"
  | "git"
  | "formatting"
  | "monitoring"
  | "other";

type Hook = {
  id: string;           // slug, e.g. "auto-lint-on-save"
  name: string;         // display name, e.g. "Auto Lint on Save"
  category: HookCategory;
  description: string;  // 1–2 sentences, plain text
  repoUrl: string;      // https://github.com/...
  author?: string;      // GitHub username
  event?: string;       // lifecycle event, e.g. "PostToolUse"
};
```

Seed data will cover ~15–20 hooks drawn from well-known public repos:
- `disler/claude-code-hooks-mastery`
- `karanb192/claude-code-hooks`
- `hesreallyhim/awesome-claude-code`
- `rohitg00/awesome-claude-code-toolkit`

---

## Pages & Routes

### `/` — Home (the only MVP page)

**Layout:**
```
[Header: HookHub logo + tagline]
[Search bar]
[Category filter chips]
[Hook grid — 3 columns desktop / 2 tablet / 1 mobile]
[Footer: link to contribute on GitHub]
```

**Hook card:**
```
┌──────────────────────────────┐
│ [Category badge]             │
│                              │
│ Hook Name                    │
│ Short description text that  │
│ wraps to two lines max.      │
│                              │
│ [event tag]  [→ View Repo]   │
└──────────────────────────────┘
```

- Clicking "View Repo" opens the GitHub link in a new tab
- Cards are not themselves clickable links (no detail page in MVP)
- No pagination — render all hooks; if count grows past ~50, add client-side pagination post-MVP

---

## UI & Design

- **Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4
- **Colour palette:** dark background (`zinc-950`), cards in `zinc-900`, accent in `violet-500`
- **Typography:** Geist (already loaded in root layout)
- **Category badges:** colour-coded pill per category
- **Responsive:** mobile-first, CSS grid with `auto-fill` columns

### Category badge colours

| Category      | Colour token  |
|---------------|---------------|
| safety        | `red-500`     |
| security      | `orange-500`  |
| automation    | `blue-500`    |
| notifications | `yellow-500`  |
| testing       | `green-500`   |
| git           | `purple-500`  |
| formatting    | `teal-500`    |
| monitoring    | `pink-500`    |
| other         | `zinc-500`    |

---

## File Structure

```
app/
  page.tsx            ← home page, composes grid
  layout.tsx          ← root layout (existing)
  globals.css         ← global styles + @theme tokens (existing)
components/
  HookCard.tsx        ← single hook card
  HookGrid.tsx        ← grid wrapper + filter/search state
  CategoryFilter.tsx  ← filter chip row
  SearchBar.tsx       ← search input
lib/
  hooks.ts            ← static hook data + Hook type
  categories.ts       ← category metadata (label, colour)
```

---

## Non-functional Requirements

- **Performance:** no server fetches on the home page — all data is static, enabling full static generation (`next build` produces a static HTML page)
- **Accessibility:** cards use semantic HTML (`article`), external links have `aria-label` and `rel="noopener noreferrer"`
- **SEO:** `<title>` and `<meta description>` set in root layout metadata export
- **No tracking / analytics** in MVP

---

## Success Criteria

The MVP is done when:

1. The home page renders all seeded hooks in a responsive grid
2. Category filter chips correctly narrow the visible hooks
3. Search filters hooks by name or description (client-side)
4. Every "View Repo" link opens the correct GitHub repo in a new tab
5. `npm run build` succeeds with zero errors and zero lint warnings
6. The page scores ≥ 90 on Lighthouse performance (static, no layout shift)

---

## Future Roadmap (post-MVP)

- MDX-based hook detail pages with code snippets and install instructions
- Community submission form (GitHub PR workflow or Supabase-backed form)
- Upvoting / saving hooks (Clerk auth + Neon DB)
- Hook compatibility tags (Claude Code version, OS)
- RSS feed of newly added hooks
- "Copy install snippet" button per hook
