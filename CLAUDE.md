# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The personal site heymousa.dev: Next.js (App Router) with `@next/mdx`, Tailwind CSS v4 and TypeScript. It is modeled on [rauchg/blog](https://github.com/rauchg/blog). Today it has one page (`/about`); a posts overview comes later.

## Commands

```bash
npm run dev     # http://localhost:3000
npm run build   # production build; also type-checks
npm run start   # serve the build
npm run lint    # ESLint (eslint-config-next)
```

There is no test suite. Verify changes with `lint`, `build`, and a look in the browser.

Next.js 16 differs from older versions. Before using a Next.js API, read its page in `node_modules/next/dist/docs/` (MDX: `app/guides/mdx.md`). `next.config.ts` sets `agentRules: false` and `experimental.agentUpgrade: false` so Next doesn't write an `AGENTS.md`. The second flag also turns off Next's security-advisory reminders during `next dev` and `next build`, so check Next.js security releases when upgrading.

## Architecture

- **Content is MDX.** A route is `app/<route>/page.mdx`. It can export `metadata` and import React components or images that sit next to it (see `app/about/page.mdx`, which imports `./profile.jpg` for `next/image`). The 404 page is `app/not-found.mdx`.
- **`mdx-components.tsx`** is required by `@next/mdx`. It styles Markdown elements (`h1`, `p`, `a`) for every MDX file. Add elements here when content starts using them.
- **`app/layout.tsx`** wraps every page: `Header` (name + `ThemeToggle`), `<main>`, `Footer` (name + hand-updated "last updated" date). It also sets the site metadata.
- **Theme:** `next-themes` puts `dark` on `<html>` (storage key `theme`), and `globals.css` maps Tailwind's `dark:` variant to that class. `ThemeToggle` is the only client component.
- **The look matches rauchg.com.** Fonts are Geist and Geist Mono via `next/font/google`. The page background is `#fcfcfc`/`#1c1c1c`, set on `<html>` in `globals.css`. Text is black/`gray-100`, muted text `gray-500`/`gray-400`, and hover backgrounds `neutral-200`/`neutral-700`. Sizes and spacing copy rauchg/blog's classes: `max-w-2xl` body, `p-6 pt-3 md:pt-6` main, header `mb-5 md:mb-10`, `h1` `text-2xl mb-1`, `p` `my-5`, and a 192px photo floated right from `sm`. Keep new styles consistent with his, and always pair a color with its `dark:` counterpart.
- **Motion:** page content fades in (`animate-fade-in`, defined in `globals.css`) only under `motion-safe:`.
- `/` redirects to `/about` (307, in `next.config.ts`) until the home page lists posts.

## Hosting

Netlify, configured by `netlify.toml` (build command, `.next` output, Node 22). Nothing else is Netlify-specific, so moving to Vercel means deleting that file.

## Git workflow

Branch from `develop` as `<type>/<kebab-description>` (`feature/`, `fix/`, `chore/`, `refactor/`, `design/`). PRs go into `develop`, then `develop` into `main`, which deploys. Commit messages are short imperative sentences ("Add header, footer and theme toggle").
