# Portfolio Wireframe

> Last updated: Dec 18, 2026 · Status: draft v3. Items marked **TBD** are undecided, **(confirm)** are my reading of the handwriting.
> **POH** in the sketches = _preview on hover_.

## Core sections (build first)

Header, Hero, Experience, Projects (Selected Work), About, Tech Stack, Footer / Contact.

| Section                  | Status                               | Priority |
| ------------------------ | ------------------------------------ | -------- |
| Header                   | Designed                             | Core     |
| Hero                     | Designed                             | Core     |
| Experience               | Designed                             | Core     |
| Projects (Selected Work) | Designed (grid + list + detail page) | Core     |
| Tech Stack               | Designed                             | Core     |
| About                    | In routes, **content TBD**           | Core     |
| Footer / Contact         | Designed                             | Core     |
| Activity                 | Designed                             | Later    |
| Testimonials             | Designed, needs real quotes          | Later    |
| Achievements             | TBD                                  | Later    |
| Writing                  | TBD                                  | Later    |

## Inspirations

| Area                  | Inspired by                |
| --------------------- | -------------------------- |
| Header                | Erencan + own inspiration  |
| Hero                  | Erencan, Nexvyn            |
| Selected Work         | 05 Nexvyn                  |
| Project detail page   | 10 Palak (project section) |
| Page-loading greeting | 08 Mohan                   |
| Testimonials          | 08 Mohan                   |
| Cursor animation      | The Browser Company        |

## 1. Header

Three states. The island is the compact state after scroll; clicking it expands it into a menu card.

| State            | When                | Contents                                                                                                                                                                                 |
| ---------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Expanded view    | Top of page         | Avatar + `<Name>` on the left; routes **Exp, Project, About, Skills** (Home is not shown here); contact, agent mode and theme icons on the right                                         |
| Dynamic island   | After scroll        | Pill with avatar + `<Name>` + current route (e.g. `Home`) with up/down chevrons. Three round icon buttons beside it: contact, agent mode, theme                                          |
| Dynamic expanded | Click on the island | Card with large avatar, `<Name>`, `<Role>`, and a vertical route list: Home, Experience, Projects, About, Skills. The three round icon buttons stack vertically to the right of the card |

### Routes

| #   | Route      | In top bar?                           |
| --- | ---------- | ------------------------------------- |
| 1   | Home       | No (only in the expanded island menu) |
| 2   | Experience | Yes                                   |
| 3   | Projects   | Yes                                   |
| 4   | About      | Yes                                   |
| 5   | Skills     | Yes                                   |

- **Theme:** dark, light, warm
- **Agent mode:** switches the site to a markdown view (see [Agent mode](#agent-mode))
- **Contact:** mail icon
- The island's route label updates as you scroll through sections

## 2. Hero

> Hi, I'm **[avatar] `<name>`** (POH), a **[icon] `<Role>`** previously/currently at **[icon] `<comp>`**, based in **[icon] `<city/state>`** with **`<n+>` years of experience**. Open to new roles (green dot). Currently building **[icon] `<Product>`** (POH) and open sourcing **`<Name> ★ ⇕`**.
>
> Reach out on **[icon] X** (POH), **[icon] LinkedIn** (POH). Email me at **user@email.com** (POH) or **ask ChatGPT about me**.
> See more of my work on **GitHub** (POH).

- Inline chips with an icon; hover shows a preview card (preview image + link)
- The "open sourcing" pill (`<Name> ★ ⇕`) **auto-changes** through a list of repos and is also a **dropdown** the visitor can open
- **Ask ChatGPT about me:** opens ChatGPT with a prefilled prompt telling it to visit this site, read the two text files, and tell the user about me
- Touch devices need a tap/focus equivalent for hover previews

## 3. Animations

| Animation                     | Design                                                                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cursor                        | The Browser Company style trail. Variants sketched: a solid dot that fades into a trail, **or** a trail of small fading squares                          |
| Initial page load (once only) | Option i: macOS-inspired multilingual greeting (ref. 08 Mohan). Option ii: dot-grid loader counting `001 → 100`, dots fill from bottom-left to top-right |
| Page transition               | Option i: **card transition**. A card (e.g. in Projects) expands to a full page on click. Option ii: fade from bottom to top                             |

- Load animation plays only on initial load, never on route transitions
- Respect `prefers-reduced-motion`; disable the cursor trail on touch devices

## 4. Selected Work (Projects)

Toggle between **Grid** and **List** mode (icon toggle top-right). Hovering a toggle icon animates it: the grid icon rotates 90° and fills, the list icon shifts its lines.

### Grid mode

| State       | Card                                                                        |
| ----------- | --------------------------------------------------------------------------- |
| Not hovered | Static image area, project name, description, ★ stars (**not filled**)      |
| Hovered     | Project images carousel auto-scrolls, ↗ arrow top-right, ★ stars **filled** |

### List mode

| State   | Row                                                                         |
| ------- | --------------------------------------------------------------------------- |
| Default | Icon, project name, description, ★ stars                                    |
| Hover   | Row expands: project images fan out **stacked like cards**, ↗ arrow appears |

### Project detail page

Clicking a project opens a full page styled like a LinkedIn / Medium article (ref. 10 Palak).

## 5. Experience

Plan A: **timeline based**, grouped by year (2026, 2025 …).

Each entry:

- Company icon on the timeline node, company name (↗ link), role, status or date range (e.g. `Feb 2025 – Feb 2026`)
- Summary paragraph
- Three bullet points (i, ii, iii)

## 6. About

**TBD.** It is a route in the header, but its content is not designed yet.

## 7. Tech Stack

**Skills & tools**, grouped by section. Each section is a labelled row of chips, and each chip is an icon + name.

## 8. Connect with me

Row of platform chips (icon + platform name).

**Hover state:** the chip expands into a profile card:

| Part     | Content                                                       |
| -------- | ------------------------------------------------------------- |
| Top      | Avatar, platform icon top-right (icon shadow slightly tilted) |
| Identity | `<Name>`, `<username>`, `<Desc>`                              |
| Stats    | Followers, repos (shown as children of the card)              |
| Location | State / country                                               |
| Action   | "Follow on `<Platform>` ↗" button                             |

## 9. Footer

- Large **"Thank You"** in ASCII art
- Route links
- Timezone shown as static text: `Asia/Kolkata` (a live clock can come later, not a priority)
- `© Year <name>` + handle
- **Back to top** button (↑ icon + label)

## 10. Activity (later)

Contribution view with a **Weekly / Daily** toggle. Header stat: `1,693 contributions in the year`, with a Less → More legend.

| View   | Layout                                                                                                           |
| ------ | ---------------------------------------------------------------------------------------------------------------- |
| Weekly | Bar chart across months (Dec → Nov), each bar shows its contribution count                                       |
| Daily  | Grid across months (D, J, F, M, A, M … D), count in each box, colour contrast maintained, **no zeros displayed** |

- Tooltip on hover: total contributions, date and time

## 11. Achievements and Writing

**TBD.**

## 12. Testimonials (later, not needed right now)

There are no testimonials yet. Coworkers will be asked to write a few when they have time, so this section is deferred.

- Two marquee rows moving in opposite directions: **top row →**, **bottom row ←** (ref. 08 Mohan)
- Hovering any card **pauses both rows** and a quote mark (") appears on the hovered card
- Card: testimonial text, avatar, name, username on platform (↗ link)

## Agent mode

- Toggle switches the UI to a markdown rendering of the site
- Generate the markdown from the same data files (`experience.ts`, `projects.ts`) so page, markdown and the two ChatGPT text files never drift apart
- Also serve it at a real URL (e.g. `/index.md`) so agents can fetch it directly

## Suggested build order

1. Theme tokens (dark / light / warm) and layout shell
2. Header (static state first)
3. Hero
4. Experience
5. Projects (grid, list, detail page with card-expand transition)
6. About and Tech Stack
7. Footer + Connect with me
8. Header island transition, page-load animation, cursor
9. Activity, testimonials, agent mode

![WIREFRAME 0](./wireframe-0.jpg)
![WIREFRAME 1](./wireframe-1.jpg)
![WIREFRAME 1.1](./wireframe-1.1.png)
![WIREFRAME 2](./wireframe-2.jpg)
![WIREFRAME 3](./wireframe-3.jpg)
![WIREFRAME 4](./wireframe-4.jpg)
