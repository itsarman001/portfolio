# Task: Build Portfolio v2 (core first, polish later)

You're working in my existing portfolio repo (Next.js 16, pnpm, Turbopack, React + TypeScript, Tailwind CSS, ShadCN UI, lucide-react). It's deployed on Vercel at mdarman.in. Work on a new branch off `develop`.

## Step 0: Read before writing any code

Read all of these, in order, and summarize back to me what you understood in under 15 lines before you start:

1. `doc/v2/brainstorm.md`
2. `doc/v2/portfolio-v2-design-inspiration.md`
3. `doc/v2/wireframes/WIREFRAME.md` (the written spec for the hand-drawn wireframes)
4. The wireframe images in `doc/v2/wireframes/`
5. The reference screenshots in `doc/v2/images/`. Each filename names the portfolio it came from and the idea I borrowed (for example `nexvyn-*` for Selected Work, `palak-*` for the project detail page, `browser-company-cursor-trail.png` for the cursor).
6. The existing code: `data/` (experience.ts, projects.ts), `components/`, and `app/`.

If the docs and the wireframe images conflict, the docs win. If anything is ambiguous or undecided, list it as an open question. Don't silently invent a design.

## Locked decisions

### Routes

- Home (not shown in the top bar), Experience, Projects, About, Skills.
- Project detail pages are article-style (inspired by Palak).

### Header (3 states)

1. Expanded bar: name, email/contact, agent mode, theme switcher.
2. On scroll, it collapses into a dynamic-island pill showing the current route.
3. Clicking the island expands it into a card with avatar, name, role, route list and stacked icon buttons.

### Themes

- Dark, light and warm, switched from the header.

### Page-load animation

- Plays only on the initial page load, never on route transitions.
- Two candidates: the macOS-style multilingual "Hello", or the dot-grid 001→100 counter.
- Build the "Hello" one first behind a clean component boundary so the other can be swapped in.

### Page transitions

- Card-expand to full page.

### Hero

- "Hi, I'm {name}, a {profession}" with inline hover-preview chips: company, city, open-to-new-roles (green), and an open-sourcing pill that auto-cycles a repo list and also works as a dropdown.
- Three link previews and three connection CTAs:
  - "Ask ChatGPT about me": opens ChatGPT with a prefilled prompt telling it to visit the site and read two text files about me.
  - GitHub.
  - X / LinkedIn / Email.
- Age is computed dynamically from my date of birth via `lib/age.ts` (`getAge`).

### Agent mode

- A toggle that switches the site to a plain markdown view so AI agents don't need to scrape the full UI.
- Also generate the two text files that the ChatGPT prompt points to.

### Selected Work

- Grid/list toggle.
- Grid: hovering a card shows an image carousel.
- List: images are stacked and fan out on hover.

### Other sections

- **Experience:** timeline layout.
- **Tech Stack:** grouped icon chips.
- **Connect with me:** chips that expand into a profile card on hover.
- **Footer:** ASCII "Thank You", routes, a static "Asia/Kolkata" timezone line, copyright, and back-to-top.

### Deferred (don't build yet, but leave clean extension points)

- Testimonials (two opposite-direction marquee rows, hover pauses both and shows a quote mark). Waiting on coworkers to write some.
- Achievements.
- Writing.
- Activity (weekly/daily GitHub-style contribution views with counts and tooltips).
- Custom cursor trail (inspired by The Browser Company).

## Stack and libraries

### Animation engine

- **Page transitions and card-expand:** React `<ViewTransition>` (stable in React 19.3, shipped with Next.js 16.4, no config). Use shared-element morphs for card → project page. Do not use `AnimatePresence` for route exit animations, as it is unreliable with the App Router.
- **Component-level motion:** Motion (`motion/react`) for the header island, hover chips, carousels, marquee, the load greeting and the SVG signature (`pathLength`).
- **Theme switch:** circular-reveal transition using the View Transitions API (`document.startViewTransition` with a `clip-path` circle growing from the toggle). Respect `prefers-reduced-motion`.
- **Not now:** GSAP and Lenis. Propose them only if Motion or View Transitions can't do something specific, and tell me before adding either.

### Packages

Check `package.json` first and only install what's missing. Tell me before adding anything not on this list.

| Package                                                              | Purpose                                                                                             |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `motion` (import from `motion/react`)                                | The one animation library for component-level motion                                                |
| `next-themes`                                                        | Theme switching for dark / light / warm (optional; skip it if a small custom provider is simpler)   |
| `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority` | Already part of the ShadCN setup                                                                    |
| Per-component extras                                                 | Whatever a copied beUI / Aceternity / Skiper component imports. List them for me before installing. |

No separate page-transition package is needed, because `<ViewTransition>` comes from `react`.

**Version check before Phase 1:** confirm Next.js is 16.4+ and React is 19.3+. If not, upgrade, or fall back to enabling `experimental.viewTransition` in `next.config` and tell me which you chose.

### Component sources (copy-paste, I own the code)

- **Primary: beUI** (beui.dev), MIT, installed via `npx shadcn@latest add @beui/<component>`. Use it first for the dynamic-island header, marquee, tabs and tooltips.
- **Selective: Aceternity UI.** Link Preview for the hero chips. Free components only.
- **Selective: Skiper UI.** Animated dark mode (skiper4), image cursor trail (later), dynamic island if beUI's doesn't fit. **Free components only.** This repo is public, so do not commit paid or premium components. If a component's license is unclear, ask me.
- Keep copied components out of ShadCN's `components/ui` so the CLI can't overwrite them. Use `components/beui/`, `components/aceternity/`, `components/skiper/`, or a similar split.
- Before copying any component, check its dependencies (some Aceternity effects pull in Three.js). Don't add heavy dependencies for one effect.

### Wireframe element → source

| Element                                                       | Source                                                                                         |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Dynamic-island header (3 states)                              | beUI dynamic island first, else Skiper; Eren Can as visual reference                           |
| Hero hover-preview chips                                      | Aceternity Link Preview                                                                        |
| Theme switcher and transition                                 | Skiper4 as reference, custom View Transition circle reveal; Bidyut pull-cord is a stretch idea |
| Load greeting                                                 | Custom, with Motion                                                                            |
| Selected Work grid/list toggle, hover carousel, fan-out stack | Custom, with Motion layout animations; Nexvyn and Y. Sameed Erol as references                 |
| Project detail page                                           | Custom, editorial case-study layout (Palak); consider MDX per project                          |
| Testimonials marquee (deferred)                               | beUI marquee (pause on hover)                                                                  |
| Cursor trail (deferred)                                       | Custom, Browser Company reference; Skiper has an image-based trail                             |
| Agent mode and ChatGPT button                                 | Custom; follow Nexvyn's `llms.txt` pattern (a `/llms.txt` route plus a markdown view)          |
| Footer signature (optional)                                   | Animated SVG path with Motion                                                                  |

## Skills to install (read each SKILL.md before trusting it)

- `frontend-design` (Anthropic).
- `vercel-react-view-transitions` (vercel-labs/agent-skills).
- `beui`: `npx skills add starc007/ui-components --skill beui`.
- Optional: Impeccable or the taste skill for design critique passes.

## Build phases (stop and show me after each phase)

- [ ] **Phase 1, Foundation:** theme system (3 themes via CSS variables, no flash on load), layout, fonts, route scaffolding, and a `not-found.tsx`.
- [ ] **Phase 2, Header:** all 3 states, with scroll and click behavior.
- [ ] **Phase 3, Hero** plus load animation.
- [ ] **Phase 4, Experience and Projects:** data-driven from `experience.ts` and `projects.ts`, no props drilling, plus the project detail route.
- [ ] **Phase 5, Skills / Tech Stack, About, Footer.**
- [ ] **Phase 6, Agent mode** and the two text files.

## Data corrections to apply

- Company is **Wiseboxs Softworks Pvt Ltd** (formerly Wiseboxs Technologies).
- Tenure is **20 Jan 2025 – 1 Oct 2026**. The current data says "since Jan 2025", which is out of date because I no longer work there.
- Experience text should follow my LinkedIn wording. I'll supply updated copy later, so keep the current text as placeholder.

## Engineering rules

- Server Components by default. Use `"use client"` only where interaction needs it (header, theme, animations).
- TypeScript strict, no `any`. Keep components small and put data in `/data`.
- Accessibility: keyboard navigation for the island/card, visible focus states, and `prefers-reduced-motion` respected for every animation.
- Mobile-first and responsive. Check the island pill and hero chips on small screens.
- Prefer CSS and Tailwind for animation. Add a library like Framer Motion / `motion` only where CSS can't do it, and tell me before adding any dependency.
- Keep commits small, one per logical change. `pnpm lint` and `pnpm build` must pass before you say a phase is done.

## Tooling: skills and MCP servers

At the start of every session, list the skills and MCP servers you actually have loaded. Use them when relevant (design and taste skills for UI work, `vercel-react-view-transitions` for transitions, `beui` for components, and any MCP server for docs, components or browser checks). If a skill or MCP I mention isn't loaded, say so instead of working around it silently.

## Quality bar (no slop)

- No dead code, unused imports, unused dependencies, commented-out blocks, placeholder comments, `TODO` without an entry in `ISSUES.md`, or lorem ipsum in committed code.
- No premature abstraction. Extract a component or hook only when it's used twice or the file is hard to read.
- Don't duplicate components. Check `components/` and the copied library folders before creating something new.
- Keep client bundles small: Server Components by default, dynamic-import heavy client effects, no library added for a single effect.
- Animate `transform` and `opacity` only. Avoid layout-thrashing properties. Every animation respects `prefers-reduced-motion`.
- Use semantic HTML, alt text on images, and visible focus states.
- Before saying a phase is done: `pnpm lint`, type check and `pnpm build` all pass with no new warnings, and you've reviewed your own diff for the items above.
- Copy from beUI, Aceternity or Skiper, then trim: remove unused props, variants and demo code, and rename things to match this codebase.

## Documentation and handoff protocol

The session may be interrupted at any time. A fresh agent must be able to continue with zero loss. Keep these files in `doc/v2/log/` and commit them together with the related code.

| File           | Purpose                                                                                                | How to update                       |
| -------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| `HANDOFF.md`   | Current state snapshot for a fresh agent                                                               | **Overwrite** it, never append      |
| `DECISIONS.md` | Every non-obvious choice: date, decision, why, alternatives rejected                                   | Append                              |
| `ISSUES.md`    | Every time something blocked you: what happened, what you tried, what fixed it (or "open"), and status | Append; update status when resolved |

**`HANDOFF.md` must contain:**

1. Current phase and the exact task in progress.
2. What's done (with commit hashes) and what's partly done.
3. Uncommitted or in-progress files, and their state.
4. The very next 3–5 steps, concrete enough to execute without re-reading anything.
5. Commands to run to restore context (dev server, lint, build) and the current branch.
6. Open questions waiting on me.
7. Gotchas: anything that would trip up a fresh agent.

**Rules:**

- Update `HANDOFF.md` at the end of every meaningful step, before any risky operation (dependency install, upgrade, large refactor), and before you reply to me for review.
- Log a decision in `DECISIONS.md` as soon as you make it, not at the end of the phase.
- Log a blocker in `ISSUES.md` when you hit it, then update the entry when it's resolved so the fix is recorded.
- Never claim something is done in the docs unless it's verified (lint, type check and build pass).
- Don't put secrets or tokens in any log file.

**Resume protocol (any session start):**

1. If `doc/v2/log/HANDOFF.md` exists, read it first, then `DECISIONS.md` and `ISSUES.md`.
2. Run `git status` and `git log --oneline -10` and compare them with what the handoff says. If they disagree, trust git, fix the handoff, and tell me.
3. Continue from the handoff's "next steps". Don't redo finished work or re-ask questions already answered in the logs.

## Output format for each phase

1. What you built (short).
2. Files changed.
3. Anything you decided that wasn't in the docs.
4. Open questions for me.

## Start

If `doc/v2/log/HANDOFF.md` exists, follow the resume protocol and continue from it. Otherwise create the three log files in `doc/v2/log/`, then do Step 0 only. Don't write code until I've confirmed your summary.
