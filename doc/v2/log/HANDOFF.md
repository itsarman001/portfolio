# Handoff

## 1. Current Phase & Task
- **Phase:** Phase 1 (Foundation) — implemented and verified (`eslint`, `tsc --noEmit`, `next build` pass). Waiting on user to pick Palette Option A or Option B before finalizing CSS tokens and committing Phase 1.

## 2. What's Done / Partly Done
- Branched `feat/portfolio-v2` off `develop`.
- Logged Step 0 answers in `doc/v2/log/DECISIONS.md`.
- Created `data/site.ts` (`SITE_URL`, `SITE_NAME`, `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_TIMEZONE`) and wired it into `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, and `components/JsonLd.tsx`.
- Consolidated `getAge` and `getCurrentAge` into `lib/age.ts`, trimmed `lib/utils.ts`, and deleted `lib/getCurrentAge.ts`.
- Applied data corrections in `data/experience.ts` (`Wiseboxs Softworks Pvt Ltd`, `formerName: "Wiseboxs Technologies"`, `20 Jan 2025 – 1 Oct 2026`) and added Hero data (`location`, `currentlyBuilding`, `openSourceRepos`) to `data/about.ts`.
- Wired 3-theme support (`light`, `dark`, `warm`) in `app/layout.tsx` (`suppressHydrationWarning`, `themes={["light", "dark", "warm"]}`), `components/theme/mode-toggle.tsx`, and `app/globals.css` (provisional Option A tokens; `--font-sans` fixed to `--font-geist-sans`).
- Scaffolded routes: `/`, `/experience`, `/projects`, `/projects/[slug]`, `/about`, `/skills`, and updated `app/not-found.tsx` and `components/Header.tsx`.
- Verified `./node_modules/.bin/next typegen`, `./node_modules/.bin/eslint`, `./node_modules/.bin/tsc --noEmit`, and `./node_modules/.bin/next build` all pass with zero errors/warnings.

## 3. Uncommitted / In-Progress Files
- Modified: `app/globals.css`, `app/layout.tsx`, `app/not-found.tsx`, `app/page.tsx`, `app/robots.ts`, `app/sitemap.ts`, `components/Header.tsx`, `components/Hero.tsx`, `components/JsonLd.tsx`, `components/theme/mode-toggle.tsx`, `data/about.ts`, `data/experience.ts`, `lib/utils.ts`
- Added: `data/site.ts`, `lib/age.ts`, `app/about/page.tsx`, `app/experience/page.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `app/skills/page.tsx`, `doc/v2/log/HANDOFF.md`, `doc/v2/log/DECISIONS.md`, `doc/v2/log/ISSUES.md`
- Deleted: `lib/getCurrentAge.ts`

## 4. Next Steps
1. User picks **Option A** or **Option B** for the 3-theme palette.
2. Update `app/globals.css` if Option B is chosen (Option A is already wired), re-run lint/typecheck/build, and commit Phase 1 + logs.
3. Ask user before installing `motion` for **Phase 2 (Header: 3-state Dynamic Island + View Transition circular theme reveal)**.

## 5. Restore Context Commands & Branch
- **Current branch:** `feat/portfolio-v2`
- **Typegen + Lint + Typecheck (sandboxed):** `./node_modules/.bin/next typegen && ./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build (needs network for Google Fonts):** `./node_modules/.bin/next build`
- **Note:** `pnpm` fails inside offline sandbox due to `ERR_PNPM_PNPM_ENGINE_IDENTITY_UNVERIFIABLE` (`packageManager` check). Use `./node_modules/.bin/*` inside sandbox or `BypassSandbox: true` for `pnpm`.

## 6. Open Questions Waiting on User
- **Palette choice:** Option A ("Editorial Paper & Ink") vs Option B ("Studio Stone & Sage") for Light, Dark, and Warm themes.

## 7. Gotchas
- `next.config.ts` has `cacheComponents: true` and `partialPrefetching: true`.
- `app/layout.tsx` wraps `<Header />`, `<main>`, and `<Footer />` once for all routes; individual pages should not re-wrap them.
- `MyAvatar` already renders a `<Link href="/">`, so do not wrap `<MyAvatar />` in another `<Link>`.
