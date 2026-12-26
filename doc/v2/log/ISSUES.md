# Issues

Log of blockers encountered and their resolutions.

<!-- Format:
## YYYY-MM-DD — Short Title
- **Status:** open | resolved
- **What happened:** ...
- **What was tried:** ...
- **Fix:** ...
-->

## 2026-12-19 — Rapid Theme Toggle Clicks Rejected `transition.ready`
- **Status:** resolved
- **What happened:** Playwright verification caught `Transition was skipped. New ViewTransition started` in the console when clicking `ThemeToggle` faster than the 450ms `document.startViewTransition` animation.
- **What was tried:** Verified in Playwright across `light`, `dark`, and `warm` cycles.
- **Fix:** Added `.catch(() => {})` on `transition.ready.then(...)` in `components/theme/theme-toggle.tsx` so superseded view transitions fail silently without unhandled rejections.

## 2026-12-19 — Hydration Mismatch (#418) in GreetingOverlay under `prefers-reduced-motion`
- **Status:** resolved
- **What happened:** Playwright with `reducedMotion: "reduce"` logged React error #418 because `GreetingOverlay` returned `null` on the client first render when `useReducedMotion()` was `true`, while SSR rendered the overlay.
- **What was tried:** Inspected Playwright console log (`console-2026-12-19T10-44-01-851Z.log`).
- **Fix:** Kept initial SSR and client render identical (relying on `motion-reduce:hidden` for instant visual suppression) and moved the `reduceMotion` unmount trigger into `useEffect` (`setTimeout(onDone, 0)`).

## 2026-12-22 — Dynamic Island Expand Layout Shift
- **Status:** resolved
- **What happened:** Expanding the Dynamic Island header caused a visible layout shift as navigation items and controls transitioned between states.
- **What was tried:** Reworked layout/transition handling across `components/Header.tsx` and `components/beui/dynamic-island.tsx`.
- **Fix:** Fixed in commit `78920dc` (PR #13) by eliminating the expand layout shift and adding a gliding route hover pill, followed by spring smoothing in `0ecf823` and `785abb3`.
