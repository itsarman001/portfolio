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
