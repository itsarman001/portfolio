# Handoff

## 1. Current Phase & Task
- **Phase:** Portfolio v2 (Phases 1–6) and subsequent refinements (PRs #12–#17) are merged into `develop`. `main` remains untouched.

## 2. What's Done / Partly Done
- **PR #12 — `feat/portfolio-v2` (merged `44eb768`):**
  - **Phase 1 (`26cda0a`):** Initial theme tokens, `data/site.ts`, `lib/age.ts`, route scaffolding, `app/not-found.tsx`.
  - **Phase 2 (`9b6143a`):** 3-state Dynamic Island `Header`, circular View Transition `ThemeToggle`.
  - **Phase 3 (`985b1cb`):** `GreetingOverlay`, theme-tokened `LinkPreview`, keyboard-pausing `OpenSourcePill`, URL-encoded `SITE_URL` ChatGPT CTA.
  - **Phase 4 (`5d9ea9a`):** Year-grouped `Experience` timeline, `Projects` Grid/List toggle + `<ViewTransition>` shared-element morph to `/projects/[slug]`, Hero Option 2 (`Frontend Developer`, no experience-length claims).
  - **Phase 5 (`971bfcb`):** `About` (daily-revalidated age, `"English Honours"`), `Skills` (grouped icon chips, `"Learning / familiar with"`), `Connect` (expandable profile cards), `Footer` (ASCII `"Thank You"`, `Asia/Kolkata`, daily-revalidated copyright year), `GreetingOverlay` hydration fix.
  - **Phase 6 (`8a9d64e`):** Agent Mode toggle + Copy/Exit markdown view, `/llms.txt`, `/index.md`, quality audit cleanup.
  - **Pre-PR Cleanup (`9f7f3c2`):** Removed `[Placeholder]` text and empty frames from `data/projects.ts`, `components/Projects.tsx`, `app/projects/[slug]/page.tsx`; added `noindex` and sitemap exclusion for projects lacking `caseStudy`; updated `JsonLd.tsx` (removed `worksFor`, added `address`); added `alternates.types["text/markdown"]` and `X-Robots-Tag: noindex` on `/index.md`; made `SITE_URL` overridable via `NEXT_PUBLIC_SITE_URL`.
- **PR #13 — `refactor/header-ui-and-config` (merged `df7e72a`):**
  - Eliminated Dynamic Island expand layout shift, added route hover pill glide, and smoothed spring/magnetic animations (`components/Magnetic.tsx`, `components/Header.tsx`, `components/beui/dynamic-island.tsx`).
  - Narrowed active themes to 2 (`light`, `dark`); `warm` commented out for potential future use.
  - Added `@aceternity` and `@skiper-ui` registries to `components.json`.
- **PR #14 — `feat/theme-personalities` (merged `a062de8`):**
  - Replaced Studio Stone & Sage with **Drafting Desk** light mode (`#fafaf7`, `#111111`, `#ffd84d` sticky note) and **Blueprint** dark mode (`#0b0c0f`, `#7aa2f7`, cursor-glow grid).
  - Added 5 local variable fonts in `app/fonts/` (`Geist`, `Geist Mono`, `Bricolage Grotesque`, `Instrument Sans`, `Caveat`) via `next/font/local`.
  - Added `components/desk/DeskAccents.tsx` and `components/desk/BlueprintGrid.tsx`.
- **PR #15 — `feat/animations` (merged `46a8b7f`):**
  - Replaced `/experience` and `/skills` dedicated routes with Home section anchors (`/#experience-section`, `/#skills`); updated `Header`, `Footer`, `sitemap.ts`, and `lib/agent-markdown.ts`.
  - Added `components/desk/GridLoader.tsx` (`GRID_LOADER_INIT_SCRIPT` + `@number-flow/react`) in `app/layout.tsx`.
  - Added `skiper26` theme toggle reveal (`variant: "rectangle"`, `start: "top-down"`, `blur: true`), `skiper58` `TextRoll` nav hover, `lucide-animated` icons (`bot-message-square`, `message-circle`, `moon`, `sun`), and `skiper101` border-arrow tooltips (with `components/ui/tooltip.tsx` re-added via `@radix-ui/react-tooltip`).

- **Unified Preloader (2026-12-26):**
  - Replaced `components/desk/GridLoader.tsx` and deleted unused `components/GreetingOverlay.tsx` with `components/Preloader.tsx` (`PRELOADER_INIT_SCRIPT` + Framer `Simple Preloader` blur-in `"Welcome to my"` / `"Portfolio"` curtain).
  - Simplified pre-hydration CSS in `app/globals.css` to a single `html[data-loader="pending"] body::before` rule.

- **Hero Refinements (2026-12-27, `feat/hero-refinements`):**
  - Updated `components/Hero.tsx` with `HeroImagePreview`, `EmailCopyLink` (copy icon at `-top-1`), `HeroSocialButtons`, and `skiper40` links (`Link001` for **Wiseboxs Softworks** LinkedIn & **ChatGPT**, `Link000` with `showArrow` for **Crewbase**).
  - Removed reserved inline space for `skiper40` hover arrows (`left-full -top-[0.1em] ml-[0.1em]`) and aligned `Link001` to `skiperUnderlineClass`.
  - Updated `components/OpenSourcePill.tsx` to resize dynamically per repo name, animate the whole chip (`layout` + `AnimatePresence mode="popLayout"`), and remove the arrow rotation animation; added `lib/github.ts` star fetching and narrowed `data/about.ts` `openSourceRepos` to `["learning-in-public"]`.
  - Added concise factual context after **Crewbase** (`", a team access management app,"`) to wrap `"and open sourcing"` onto the next line.
  - Added `skiper101` bottom tooltips to `components/HeroSocialButtons.tsx` (`Connect on X`, `Connect on LinkedIn`, `See more of my work on GitHub`).
  - Removed unused `public/kolkata-riverfront-in-colour.png` and `public/kolkata-waterfront-vintage-travel-stamp.png` (the `.webp` versions are in use).

- **PR #17 — `feat/projects-animations` (merged `b889e24`):**
  - Added `components/ScreenshotLightbox.tsx`, `components/TextLink.tsx`, and lightbox transition styles in `app/globals.css`.
  - Updated `components/Projects.tsx` with animated Grid/List toggle icons, directional vertical glide previews with parallax and vertical dot indicators, `@number-flow/react` star counter, `line-clamp-3` on grid descriptions, and preserved `<ViewTransition>`.
  - Restored `Crewbase` in `data/projects.ts` and ordered projects: Crewbase, Krafon, Commitopia, 9xm-morning.

- **About Page (2026-12-28, PR #18 merged `4f22010`):**
  - Added `components/AboutPageContent.tsx` and updated `app/about/page.tsx` with metadata (`description`, `canonical: "/about"`).
  - Transparent tilted `<figure>` image gallery (`grid max-w-2xl grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4`, max 4 per row, captions below, `loading="lazy"`, `useReducedMotion()`).
  - Meta ordered `Role · Location` (no age, no English Honours background); plain-language B2 copy, `At a glance` `<dl>`, and CTA row (`Email me`, `View resume`, `Browse projects`).
  - Trimmed home-page `components/About.tsx` to remove repeated `age · location · role` line, added concise plain-language summary and `More about me →` link to `/about`, using default `partialPrefetching: true` (no explicit `prefetch={true}`).

- **Projects Read More, Instant Nav & Connect Refinements (2026-12-28):**
  - Added inline `... Read more` link on the third line of `line-clamp-3` project summaries in `components/Projects.tsx` grid view (`bg-linear-to-l from-background`), linking to `/projects/[slug]` with screen-reader context.
  - Wrapped `await params` content in `<Suspense fallback={<ProjectDetailFallback />}>` inside `app/projects/[slug]/page.tsx` to satisfy Next.js instant navigation validation.
  - Updated `components/Connect.tsx`: removed **GitHub** button (keeping **X**, **LinkedIn**, **Email**), added attached **Email** (`h-[34px]`) + circular **Send** (`size-[34px]`) button pair using `-ml-px` and `.desk-chip-group` in `app/globals.css` so dark-mode border highlights both together on hover/focus.
  - Installed `lucide-animated` `send` (`components/ui/send.tsx`) and `useanimations` `twitter-x` (`components/animations/twitter-x.tsx`, `components/use-animation.tsx`); switched **LinkedIn** to animated `components/ui/linkedin.tsx` and wired `AnimatedTwitterX`'s `render` prop so hovering anywhere on the **X** button replays the animation.

- **Hero, Projects List & Merged Footer (2026-12-28):**
  - Changed the `<p>` wrapper around `<OpenSourcePill>` in `components/Hero.tsx` to `<div>` to fix nested `<div>`/`<ul>` hydration warnings.
  - Split the active chip in `components/OpenSourcePill.tsx` into a repo-name GitHub link (`<a>`) and a separate chevron dropdown toggle (`<button>`) with no divider.
  - Updated `ListProjectRow` in `components/Projects.tsx` to expand the summary (`line-clamp-none`) on hover/focus.
  - Merged `components/Connect.tsx` into `components/Footer.tsx` + new `components/FooterActions.tsx` (left-aligned `Let's work together`, `Email Arman` `mailto:` button, animated GitHub/LinkedIn/X icon buttons with tooltips, live 24-hour `Kolkata, West Bengal · HH:mm IST` status clock, footer routes replacing copyright, `Back to top ↑`, no border separators). Removed `<Connect />` from `app/page.tsx` and deleted `components/Connect.tsx`. WhatsApp button pending user's number/URL.

- **Experience Timeline Animation (2026-12-28):**
  - Added `components/ExperienceTimeline.tsx` (pure Tailwind, inspired by `RecordTimeline.tsx`) and wired it into `components/Experience.tsx`.
  - Features a fading vertical SVG rail that bends `14px` right along cubic Beziers (`evalSmoothOut`) on hover/focus, morphing dot-to-`Building2` circular badge, left-aligned year (`--rail: 72px` on `sm:+`, inline mobile fallback), stacked header order (`Company + location` → `Role · type` → `Duration`), clean hover background (no grey tint or shadow), sibling dim/blur, and reduced-motion/touch guards.

- **GitHub Contributions Landscape (2026-12-28):**
  - Added live server-side fetching (`lib/githubCalendar.ts`, `lib/githubStats.ts` with `"use cache"` + `cacheLife("hours")`, GraphQL with `GITHUB_TOKEN` or public calendar HTML fallback, and `app/api/github/contributions/route.ts`).
  - Added Canvas 2D morphing renderer (`components/github-contributions/`: `types.ts`, `calendar.ts`, `terrainCamera.ts`, `landscapeRenderer.ts`, `ContributionLandscape.tsx`) supporting **Terrain**, **Calendar**, and **Weekly** modes, drag-to-orbit, pinch-zoom, keyboard navigation, 5 light/dark-aware palettes, and `Less / More` legend. No Peak day button.
  - Wired `components/GithubContributions.tsx` (`<Suspense>` skeleton, `{total} contributions` headline with `start – end · X active days · @username ↗`, no section heading) into `app/page.tsx` between `<Skills />` and `<Footer />`.

## 3. Uncommitted / In-Progress Files
- None.

## 4. Next Steps (Waiting on User)
1. Provide project screenshots (`public/projects/<slug>/`) and bullet notes for `Crewbase`, `Krafon`, `Commitopia`, and `9xm-morning` to populate `caseStudy` sections and remove `noindex`.
2. Add more personal photos to `GALLERY` in `components/AboutPageContent.tsx` as needed.
3. Deferred sections for future iterations: Testimonials, Activity, Achievements, Writing, Cursor Trail.

## 5. Restore Context Commands & Branch
- **Current branch:** `develop` (PRs #17 and #18 merged)
- **Lint + Typecheck:** `./node_modules/.bin/eslint && ./node_modules/.bin/tsc --noEmit`
- **Build:** `./node_modules/.bin/next build`

## 6. Open Questions Waiting on User
- None.

## 7. Gotchas
- `NEXT_PUBLIC_SITE_URL` overrides `SITE_URL` in `data/site.ts` (defaults to `https://mdarman.in`).
- `/projects/[slug]` returns `noindex` and is excluded from `sitemap.xml` until `project.caseStudy` is populated.
- The `warm` theme is intentionally commented out in `app/layout.tsx`, `app/globals.css`, and `components/theme/theme-toggle.tsx`.
- Dedicated `/experience` and `/skills` routes were removed; links now target `/#experience-section` and `/#skills`.
- `Preloader` runs on every full page load (unless `prefers-reduced-motion: reduce`) via `PRELOADER_INIT_SCRIPT` in `<head>`, and does not replay on client-side navigation.
