# Decisions

Log of non-obvious architectural, design, and tooling decisions.

<!-- Format:
## YYYY-MM-DD — Short Title
- **Decision:** ...
- **Why:** ...
- **Alternatives rejected:** ...
-->

## 2026-12-19 — Routes and Scroll-Spy Architecture
- **Decision:** Support both dedicated routes (`/experience`, `/projects`, `/projects/[slug]`, `/about`, `/skills`) and a single-page scrollable Home (`/`) that composes the exact same reusable section components.
- **Why:** Allows direct linking/SEO per section while preserving the single-page scroll experience; the Dynamic Island label shows the route name on dedicated routes and updates via scroll-spy on `/`.
- **Alternatives rejected:** Single-page-only with hash anchors (breaks route-level navigation) or separate-routes-only (loses continuous scroll flow on Home).

## 2026-12-19 — Hero Content, Open-Sourcing List & Age Consolidation
- **Decision:** Set Hero "Currently building" to `Commitopia`, city chip to `Kolkata, India`, open-sourcing pill list in `/data` (`portfolio`, `crewbase`, `linkfolio`, `9xm-morning`, `learning-in-public`, `modern-frontend-extension-pack`), and keep `data/about.ts` as placeholder copy. Consolidate `getAge` from `lib/utils.ts` and `lib/getCurrentAge.ts` into `lib/age.ts` and delete the duplicate.
- **Why:** Single source of truth for age calculation (`lib/age.ts`) and `/data`-driven hero items so copy/repos are easy to update.
- **Alternatives rejected:** Keeping duplicate age helpers in `lib/utils.ts` and `lib/getCurrentAge.ts`.

## 2026-12-19 — Agent Mode Files & Site URL Constant
- **Decision:** Serve `/llms.txt` (short index with links) and `/index.md` (full portfolio in markdown), both generated from `/data`. Store `https://mdarman.in` in a single site config constant (`data/site.ts` or `lib/site.ts`). ChatGPT prompt points to `https://mdarman.in/llms.txt`.
- **Why:** Prevents drift between UI, markdown, and agent index files, and avoids hardcoded URLs across files.
- **Alternatives rejected:** Hand-maintained static text files or duplicated `SITE_URL` constants.

## 2026-12-19 — 3-Theme System & Palette Selection Gate
- **Decision:** Support `light`, `dark`, and `warm` (cream/paper tones) themes via CSS variables on `<html>` (`class` attribute) with zero-flash on load. Propose two complete palette options with contrast ratios for all three themes before finalizing tokens.
- **Why:** Ensures accessible contrast across all three themes and lets the user choose the exact aesthetic direction.
- **Alternatives rejected:** Hardcoding final warm/light/dark tokens without palette review.

## 2026-12-19 — Finalized Palette (Option B: Studio Stone & Sage) & Status Token
- **Decision:** Selected Option B ("Studio Stone & Sage") for all three themes (`light`: `#fafafa` / `#f2f2f3` / `#18181b` / `#575761` / `#e0e0e4` / `#0f766e`; `dark`: `#0e1012` / `#171a1e` / `#f1f3f5` / `#98a2b3` / `#262b31` / `#2dd4bf`; `warm`: `#f6f1e7` / `#ede5d5` / `#1f1b16` / `#63584a` / `#ddd3c0` / `#3f6212`). Added `--status-open` (`#15803d` in light/warm, `#4ade80` in dark) as a dedicated semantic green for the "open to new roles" indicator, distinct from the teal `--primary` accent. In the light theme, `--primary` (`#0f766e`) is reserved for underlined links, buttons, and large text (not small body text on surface).
- **Why:** High contrast across all three themes while keeping the "open to new roles" status dot/chip visually distinct from interactive teal accents.
- **Alternatives rejected:** Option A ("Editorial Paper & Ink" — Light: `#ffffff` / `#f7f7f8` / `#111113` / `#52525b` / `#e4e4e7` / `#1d4ed8`; Dark: `#0a0a0b` / `#141416` / `#fafafa` / `#a1a1aa` / `#27272a` / `#60a5fa`; Warm: `#fbf8f3` / `#f4efe6` / `#241e18` / `#6b5e50` / `#e5ddd0` / `#9a3412`).

## 2026-12-19 — Install Motion for Component-Level Animations
- **Decision:** Installed `motion` (`pnpm add motion`) and will import exclusively from `motion/react`.
- **Why:** Required for the 3-state Dynamic Island header, hover chips, carousels, marquee, and initial-load greeting where CSS alone cannot drive spring layout/shared-element transitions.
- **Alternatives rejected:** `framer-motion` (older package name) or CSS-only transitions for complex morphing states.

## 2026-12-19 — Verification, Styling, Commit Policy, and Flagging Rules
- **Decision:** Adopted explicit rules for: (1) Verification (one Playwright retry, max ~90s, else code-review fallback logged in `ISSUES.md`); (2) Styling (Tailwind utilities only, `app/globals.css` as single stylesheet, no new CSS/Sass files); (3) Commit policy (one conventional commit per passing checkpoint with docs bundled, no `wip` or unverified commits); (4) Flagging (`NEEDS INPUT:` when blocking, `SLOW:` before >60s commands, `No input needed` when unblocked).
- **Why:** Keeps verification predictable, styling unified in `app/globals.css`, git history clean, and user communication explicit.
- **Alternatives rejected:** Ad-hoc commits, multiple stylesheets, or silent long-running commands.

## 2026-12-19 — Hero Copy Selection (Option 1, No Age)
- **Decision:** Selected Hero Copy Option 1 ("Hi, I'm Md Arman, a Software Developer previously at Wiseboxs Softworks, based in Kolkata, India with nearly two years of production experience. Open to new roles. Currently building Commitopia and open sourcing ...") and omitted age from the Hero.
- **Why:** User preference for concise, past-tense accurate copy without displaying age (`lib/age.ts` remains consolidated in the codebase).
- **Alternatives rejected:** Option 2, Option 3, and rendering age in Hero.

## 2026-12-19 — Hero Option 2 ("Frontend Developer"), Age in About Only, and Featured Projects
- **Decision:** Updated Hero to Option 2 with "Frontend Developer" (no experience-length claims anywhere in UI or `/data`), omitted age from Hero (kept `lib/age.ts` for About, `/llms.txt`, and `/index.md`), and set `data/projects.ts` to feature `9xm-morning`, `Commitopia`, and `Krafon` (removing `Crewbase`, `Quick Links`, `linkfolio` until provided).
- **Why:** Matches user's resume/job search ("Frontend Developer"), avoids unverified experience-length phrasing, and keeps project copy strictly limited to public/verified facts.
- **Alternatives rejected:** Option 1, "Software Developer", and keeping unfeatured/placeholder projects in `data/projects.ts`.

## 2026-12-19 — Phase 5 Copy, Dynamic Age Strategy, Connect Cards, Tech Stack & Footer
- **Decision:**
  - **About:** Used Option B structure; replaced "English Literature" with "English Honours"; removed unbacked claims ("full product lifecycle", "secure backend design", "performance tuning", "relational databases", "authentication workflows", "modern web protocols", "Stack-agnostic problem solver...") from `data/about.ts`. Computed age via `getCurrentAge` (`"use cache"` + `cacheLife("days")` in `lib/age.ts`) so it revalidates daily on the server without freezing at build time and without hydration mismatch.
  - **Connect with me:** Option A structure using handles/URLs derived strictly from `data/about.ts` (`itsarman001`, `@mdarman_dev`, `in/mdarman-dev`), `about.location`, and plain CTAs (`Follow on GitHub`, `Follow on X`, `Connect on LinkedIn`) with no invented bios or stats.
  - **Tech Stack:** Grouped icon chips; moved backend/database items (`SQL`, `Node.js`, `PostgreSQL`, `Prisma`, `JWT`) into a separate "Learning / familiar with" row.
  - **Footer:** Computed copyright year via `"use cache"` (`cacheLife("days")`) to satisfy Next.js 16 `cacheComponents` while keeping the year dynamic, derived `@mdarman_dev` from `data/about.ts`, and included ASCII "Thank You", route links, static `Asia/Kolkata`, and Back to top.
- **Why:** Keeps every claim grounded, avoids build-time age/year staleness and hydration mismatches, and satisfies Next.js 16 `cacheComponents`.
- **Alternatives rejected:** Client-only age/year rendering (causes hydration flash/null SSR) or uncached `new Date()` in Server Components (blocked by `cacheComponents: true`).

## 2026-12-19 — Remove Hidden Skills & Phase 6 Agent Mode / Markdown Architecture
- **Decision:** Removed hidden "Currently Learning" items (`Express`, `Docker`, `AWS`) from `data/skills.ts`. For Phase 6, generate `/llms.txt`, `/index.md`, and the client Agent Mode markdown view from a single `lib/agent-markdown.ts` module backed by `/data` (`about`, `experience`, `projects`, `skills`, `site`) and `lib/age.ts`.
- **Why:** Eliminates hidden/aspirational data and guarantees zero drift between UI, `/llms.txt`, `/index.md`, and Agent Mode.
- **Alternatives rejected:** Maintaining separate static text files in `public/` or duplicating markdown strings in components.

## 2026-12-19 — Pre-PR Cleanup: Placeholder Hiding, JsonLd, Alternate Markdown Link, and `NEXT_PUBLIC_SITE_URL`
- **Decision:**
  - **Placeholder hiding:** Removed all `[Placeholder]` text and empty image frames from `data/projects.ts`, `components/Projects.tsx`, and `app/projects/[slug]/page.tsx`. Project detail pages without a `caseStudy` show only verified `features` and `technologies`, receive `robots: { index: false, follow: true }`, and are excluded from `app/sitemap.ts`.
  - **JsonLd:** Removed `worksFor` from `components/JsonLd.tsx` (tenure ended 1 Oct 2026); added `address` (`Kolkata`, `IN`) alongside `jobTitle` and `sameAs` from `data/about.ts`.
  - **Markdown discovery & indexing:** Removed `/llms.txt` and `/index.md` from `app/sitemap.ts`, added `alternates.types: { "text/markdown": "/index.md" }` in `app/layout.tsx` metadata, and added `X-Robots-Tag: noindex` to `app/index.md/route.ts` (prevents search SERP duplication without blocking AI agent fetches).
  - **SITE_URL env override:** `data/site.ts` reads `process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://mdarman.in"`.
  - **Cleanup & PR:** Deleted unused `components/ui/tooltip.tsx`; pushing `feat/portfolio-v2` and opening a draft PR against `develop` only (never touching `main`).
- **Why:** Keeps public pages free of placeholder text/noindex leaks, ensures accurate structured data, and supports Vercel preview testing.
- **Alternatives rejected:** Leaving `[Placeholder]` strings in public HTML or keeping `/llms.txt` and `/index.md` in `sitemap.xml`.

## 2026-12-23 — Dynamic Island Refinements, Magnetic Actions & 2-Theme Toggle (PR #13)
- **Decision:** Refined `components/Header.tsx` and `components/beui/dynamic-island.tsx` to eliminate expand layout shift, add a gliding route hover pill, and smooth spring animations. Added `components/Magnetic.tsx` for magnetic header action buttons. Narrowed active themes from 3 (`light`, `dark`, `warm`) to 2 (`light`, `dark`) by commenting out `warm` in `app/layout.tsx`, `app/globals.css`, and `components/theme/theme-toggle.tsx`. Added `@aceternity` and `@skiper-ui` registries alongside `@beui` in `components.json`.
- **Why:** Cleaner two-theme contrast between distinct visual modes while keeping `warm` easy to re-enable later, smoother header interactions without layout shift, and registry support for upcoming animated UI components.
- **Alternatives rejected:** Deleting `warm` theme code outright or keeping three themes active while redesigning visual personalities.

## 2026-12-24 — Theme Personalities (Drafting Desk Light & Blueprint Dark) & Local Fonts (PR #14)
- **Decision:** Replaced Studio Stone & Sage with two distinct theme personalities in `app/globals.css`:
  - **Light ("Drafting Desk"):** `#fafaf7` background, `#111111` foreground/border, `#ffd84d` sticky-note accent (`--sticky`), `#d6d3cb` paper dot (`--paper-dot`), `#f1efe8` muted, `#15803d` `--status-open`.
  - **Dark ("Blueprint"):** `#0b0c0f` background, `#111318` card, `#e8e8e6` foreground, `#7aa2f7` primary/`--bp-accent`, `#262a33` border, `#4ade80` `--status-open`.
  Loaded 5 local variable fonts via `next/font/local` in `app/layout.tsx` (`Geist`, `Geist Mono`, `Bricolage Grotesque`, `Instrument Sans`, `Caveat`) from `app/fonts/`. Added `components/desk/DeskAccents.tsx` and `components/desk/BlueprintGrid.tsx` (pointer-driven cursor glow in dark mode, gated by `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion`).
- **Why:** Gives light and dark modes cohesive, memorable personalities with zero external font network requests and accessible reduced-motion fallbacks.
- **Alternatives rejected:** Keeping near-identical neutral palettes across modes or loading fonts from Google Fonts CDN.

## 2026-12-24 — Replace `/experience` and `/skills` Routes with Home Section Anchors (PR #15)
- **Decision:** Deleted `app/experience/page.tsx` and `app/skills/page.tsx` and updated `components/Header.tsx`, `components/Footer.tsx`, `app/sitemap.ts`, and `lib/agent-markdown.ts` to link to `/#experience-section` and `/#skills` instead. Dedicated routes are now `/`, `/projects`, `/projects/[slug]`, and `/about`.
- **Why:** Avoids thin duplicate pages that only mirrored single Home sections while keeping full dedicated pages for `/projects`, `/projects/[slug]`, and `/about`.
- **Alternatives rejected:** Keeping separate `/experience` and `/skills` wrapper pages that duplicate Home content.

## 2026-12-25 — Skiper-UI Animations, Custom GridLoader & Nav Tooltips (PR #15)
- **Decision:**
  - **Page loader:** Replaced the active `GreetingOverlay` mount in `app/layout.tsx` with `components/desk/GridLoader.tsx`. Uses a synchronous inline `<head>` script (`GRID_LOADER_INIT_SCRIPT`) to set `data-loader="pending"` before first paint on full page loads (skipped when `prefers-reduced-motion: reduce`), counts 1→100 with `@number-flow/react`, and does not replay on client-side navigation.
  - **Theme toggle reveal:** Adopted `skiper26` (`components/ui/skiper-ui/skiper26.tsx`) in `components/theme/theme-toggle.tsx` with `variant: "rectangle"`, `start: "top-down"`, `blur: true` (instant `setTheme` under reduced motion).
  - **Nav hover & icons:** Added `skiper58` (`TextRoll`) hover animations on nav links and `lucide-animated` icons (`components/ui/bot-message-square.tsx`, `message-circle.tsx`, `moon.tsx`, `sun.tsx`) for email, agent mode, and theme buttons.
  - **Tooltips:** Re-added `components/ui/tooltip.tsx` (`@radix-ui/react-tooltip`) and added `components/ui/skiper-ui/skiper101.tsx` border-arrow tooltips on header action buttons and theme toggle.
- **Why:** Delivers cohesive, theme-aware motion (drafting sticky notes in light mode, blueprint monospace comments in dark mode) with reduced-motion guards and no flash before hydration.
- **Alternatives rejected:** Relying on client-only overlay mounting (causes initial flash) or keeping plain static nav icons without hover feedback/tooltips.

## 2026-12-26 — Consolidate Preloaders into Single Curtain Preloader
- **Decision:** Replaced both `components/desk/GridLoader.tsx` and the unused `components/GreetingOverlay.tsx` with a single `components/Preloader.tsx` modeled on Framer's `Simple Preloader`. Uses `PRELOADER_INIT_SCRIPT` in `<head>` to prevent first-paint flash (skipped under `prefers-reduced-motion: reduce`), renders a two-line `"Welcome to my"` / `"Portfolio"` greeting with per-character blur-in spring reveal (`blur(10px) → 0`), holds `2200ms`, and wipes the curtain straight up (`cubic-bezier(0.7, 0, 0.2, 1)`). Simplified `app/globals.css` to a single theme-adaptive `html[data-loader="pending"] body::before` rule.
- **Why:** Managing two separate preloaders and theme-specific loader CSS added unnecessary complexity. A single curtain using `bg-background` / `text-foreground` works cleanly in both light and dark modes.
- **Alternatives rejected:** Keeping both `GreetingOverlay` and `GridLoader`, or using Framer's `SmartPreloader` rising fill counter (tried and preferred the simpler text greeting curtain). Note: `@number-flow/react` is now unused and can be removed in a follow-up if desired.

## 2026-12-27 — Hero Refinements, Skiper40 Links & Dynamic OpenSourcePill
- **Decision:**
  - **OpenSourcePill:** Replaced the fixed-width invisible grid with dynamic sizing driven by the active repo name and star count (fetched via `lib/github.ts`). Animated the whole chip (`motion.button` with `AnimatePresence mode="popLayout"` + `layout` on the chip stack) rather than only the text label, and removed the `ChevronsUpDown` rotation animation. Narrowed `about.openSourceRepos` to `["learning-in-public"]`.
  - **Hero links (`skiper40`):** Adopted `Link001` (external, `target="_blank" rel="noopener noreferrer"`) for **Wiseboxs Softworks** (company LinkedIn URL from `data/experience.ts`) and **ChatGPT**, and added an optional `showArrow` prop to `Link000` for **Crewbase** (`/projects`). Positioned hover arrows absolutely (`left-full -top-[0.1em] ml-[0.1em]`) so punctuation sits flush against link text with zero layout shift on hover. Aligned `Link001` underline to `skiperUnderlineClass`.
  - **Hero copy & actions:** Added factual Crewbase context (`", a team access management app,"`) based on earlier `data/projects.ts` history so `"and open sourcing"` wraps cleanly to the next line. Moved `EmailCopyLink` floating copy icon from `-top-5` to `-top-1`. Added `skiper101` bottom tooltips to `HeroSocialButtons` (`Connect on X`, `Connect on LinkedIn`, `See more of my work on GitHub`). Removed unused Kolkata `.png` source images in `public/` in favor of `.webp`.
- **Why:** Keeps Hero links visually consistent with shared `skiper40` underline and hover-arrow motion, removes unnecessary inline punctuation gaps and layout shifts, and makes the open-source pill compact and tactile.
- **Alternatives rejected:** Reserving inline space for hover arrows (created awkward gaps before `.` and `,`), locking pill width to the widest repo name, and duplicating `skiperUnderlineClass` on a plain `<strong>` inside an outer `<a>` for ChatGPT.

## 2026-12-28 — Projects Animations, Crewbase & Dedicated About Page
- **Decision:**
  - **Projects (PR #17, merged into `develop`):** Added `ScreenshotLightbox`, `TextLink`, directional vertical glide previews with parallax and vertical indicator pills, animated Grid/List toggle icons with `useId()`-scoped `layoutId` pill, `@number-flow/react` star counter, `line-clamp-3` on grid descriptions, and restored `Crewbase` (order: Crewbase, Krafon, Commitopia, 9xm-morning). Preserved `<ViewTransition>` and `useReducedMotion()`.
  - **About page (`feat/about-page`):** Built `components/AboutPageContent.tsx` and updated `app/about/page.tsx` with a sidefolio-inspired tilted image gallery capped at 4 images per row (`grid-cols-2 md:grid-cols-4`, transparent `<figure>` with caption, `loading="lazy"`, currently 3 local `public/` images). Ordered header meta as `Frontend Developer · Kolkata, India` with age and English Honours background omitted. Rewrote body copy in plain, factual B2 English. Left the home-page `components/About.tsx` section unchanged.
- **Why:** Keeps the `/about` page concise, relatable, and scannable while using only verified local assets and ready to scale as more photos are added.
- **Alternatives rejected:** Keeping opaque card borders around gallery images, showing age or English Honours background on `/about`, or pulling external stock photos instead of local assets.

## 2026-12-28 — Home About Summary & Default Prefetching
- **Decision:** Trimmed the home-page `components/About.tsx` section (removed `age · location · role` line and repeated bio) to a single concrete summary sentence plus a `More about me →` link to `/about`. Removed explicit `prefetch={true}` on that link and kept default Next.js `partialPrefetching: true`.
- **Why:** Routes are lightweight, so default partial prefetching avoids unnecessary eager full-route fetches while keeping navigation fast.
- **Alternatives rejected:** Explicit `prefetch={true}` or custom hover `router.prefetch` handlers in `Header.tsx`.

## 2026-12-28 — Projects Inline Read More, Instant Nav Suspense & Connect Animated Buttons
- **Decision:**
  - **Projects:** Rendered `... Read more` inline at the bottom-right baseline of `line-clamp-3` grid summaries via a gradient fade (`bg-linear-to-l from-background`) instead of placing it on a separate line below.
  - **Instant navigation:** Extracted `ProjectDetailContent` and wrapped `await params` in `<Suspense fallback={<ProjectDetailFallback />}>` inside `app/projects/[slug]/page.tsx` while keeping the static `Projects` back link outside the boundary.
  - **Connect section:** Removed **GitHub** (kept **X**, **LinkedIn**, **Email**), paired **Email** (`h-[34px] rounded-lg`) flush with a circular **Send** icon link (`size-[34px] rounded-full`, `-ml-px`), added `.desk-chip-group:hover .desk-chip` / `:focus-within` in `app/globals.css` to override `html.dark .desk-chip` specificity so both parts highlight together, and used animated icons (`useanimations` `twitter-x` via `render` prop so full-button hover triggers replay, `components/ui/linkedin.tsx`, and `lucide-animated` `send`).
- **Why:** Keeps clamped cards scannable without extra line height, satisfies Next.js 16 `cacheComponents` / `partialPrefetching` instant navigation checks, and makes Connect hover states and icon motion cohesive.
- **Alternatives rejected:** Putting `Read more` inside the `line-clamp-3` `<p>` (clipped away on overflow), `export const instant = false` on `/projects/[slug]`, and `aspect-square self-stretch` on the circular `Send` button (collapsed to icon width in flex).

## 2026-12-28 — Hero Hydration Fix, Split OpenSourcePill & Merged Footer
- **Decision:**
  - **Hero & OpenSourcePill:** Changed the `<p>` wrapping `<OpenSourcePill>` in `components/Hero.tsx` to `<div>` so the dropdown menu does not nest `<div>`/`<ul>` inside `<p>`. Split the active pill into a repo-name `<a>` link and a chevron `<button>` dropdown trigger without a vertical divider.
  - **Merged Footer:** Replaced the separate `Connect` section and ASCII footer with a single left-aligned `Footer` (`id="connect-section"`) + `FooterActions` client component featuring `Let's work together`, `Email Arman`, animated GitHub/LinkedIn/X icon buttons, live 24-hour `Kolkata, West Bengal · HH:mm IST` clock (`hourCycle: "h23"`), route links in place of copyright, and `Back to top ↑` without horizontal border separators. Deferred the WhatsApp button until a verified number/URL is provided.
- **Why:** Eliminates hydration warnings, gives the pill direct repo navigation alongside dropdown access, removes duplicated bottom contact sections, and keeps claims/links strictly verified.
- **Alternatives rejected:** Portaling `OpenSourcePill`'s menu into `document.body`, fabricating a placeholder WhatsApp link, rendering an empty wireframe placeholder box for the future footer image, and keeping a separate copyright line.

## 2026-12-28 — Experience Bending SVG Timeline Animation
- **Decision:** Replaced the static `border-l` timeline in `components/Experience.tsx` with `components/ExperienceTimeline.tsx` using Tailwind utilities (no CSS module) and an inline SVG `<path>` driven by `requestAnimationFrame` + cubic-Bezier `evalSmoothOut`, shifting the hovered node `14px` right, morphing the dot into a `Building2` circular badge, placing the year to the left of the rail aligned with the dot via CSS `--rail` (`16px` mobile / `72px` `sm:+`), stacking `Company + location` → `Role · type` → `Duration`, and keeping hover backgrounds clean (no radial tint or box shadow).
- **Why:** Matches the tactile bending-rail timeline interaction from the reference portfolio while keeping the Drafting Desk / Blueprint background uncluttered and supporting 1 or more experience items.
- **Alternatives rejected:** Adding a separate `.module.css` file, requiring `points.length >= 2` (which would hide the rail with 1 item), keeping the radial grey hover wash or drop shadow, or porting the floating screenshot card without verified preview assets.

## 2026-12-28 — GitHub Contributions Landscape (Terrain / Calendar / Weekly)
- **Decision:** Built a dependency-free Canvas 2D renderer in `components/github-contributions/` morphing smoothly across **Terrain**, **Calendar**, and **Weekly** views, backed by cached live fetching in `lib/githubStats.ts` (`"use cache"` + `cacheLife("hours")`, GraphQL when `GITHUB_TOKEN` is set, public HTML parsing via `lib/githubCalendar.ts` otherwise). Exposed `GET /api/github/contributions`. Rendered `{total} contributions` as the section heading with `start – end · X active days · @username ↗` below and omitted the **Peak day** button.
- **Why:** Reuses the portfolio's existing `motion`, `lucide-react`, and Tailwind setup (no WebGL/`@ui-sdk`/`@tabler/icons-react`/`torph` dependencies), adapts automatically to `class="dark"` via `MutationObserver`, and avoids fabricated fallback numbers.
- **Alternatives rejected:** Adding a `.module.css` file, shipping static snapshot fallback counts, or requiring `GITHUB_TOKEN` for public profiles.
