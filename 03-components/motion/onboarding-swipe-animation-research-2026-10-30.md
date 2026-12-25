# Onboarding — swipe animation research (2026-10-30)

> Screens: GUI `O-02 — App Introduction` (O-02-AI-01 `40003641:182056`, AI-02 `182102`, AI-03 `182135`). Current spec line: "Swipe left or right anywhere on the page → the next or previous page… Page animation: platform default."
> Prototype: "Onboarding Swipe Motion" — https://claude.ai/artifact/GJcujGTYsZEU7S2oakxtnA (swipe the device; treatments A / B / C; Slow ×4; Reduce Motion / Remove animations preview; photos are drawn placeholders because Figma assets cannot be fetched from the session).
> Status: research — nothing changed in Figma; waiting for the user's choice.

## 1. Constraints already in place
- Swipe only (A2 / WCAG 2.5.1 accepted 2026-10-26), no wrap, page indicator + "Get started" fixed at the bottom, "Get started" on every page.
- UX edge case: fast swipes / swipe while a page moves → "the page finishes its move, extra swipes are ignored, one page change at a time".
- Layout: full-bleed photo, gradient overlay (from bottom 0 → 100 %, 0.197 → 0 %, 0.50 → 60 %, top 100 %), title `display/display` 45/52, description 22/28, dot-indicator 32 × 14 (active 16 × 6, inactive 6 × 6, gap 2).
- Existing motion handoff A2 (swipe between media): commit past ½ width or fling, snap 275 ms ease-out, return 200 ms ease-out.

## 2. Findings
| Source | Takeaway |
|---|---|
| Apple HIG — Motion | Motion follows the gesture, brief, cancellable ("Let people cancel motion"), optional. |
| Apple HIG — Page controls | Center at the bottom; avoid colouring indicators; scrubbing/tapping are features of `UIPageControl` (not used here — custom width indicator). |
| Apple HIG — Onboarding | Fast, optional, don't make people wait; ship media in the bundle. |
| Compose `PagerDefaults.flingBehavior` | Defaults: `snapPositionalThreshold = 0.5f`, `snapAnimationSpec = spring(StiffnessMediumLow)`, `pagerSnapDistance = atMost(1)`, spline decay. Fling above threshold always moves one page. |
| Compose Pager guide | Scroll effects via `currentPageOffsetFraction` in `graphicsLayer`; `beyondViewportPageCount` to keep neighbours composed. |
| Android 12 overscroll | Stretch replaces glow (Android 11 = glow; min SDK is Android 11). System pagers handle it. |
| Apple forum 772069 | SwiftUI `TabView(.page)` does not report a reliable live offset → use a paging `UIScrollView` / `UIPageViewController` wrapper for parallax + indicator. |
| NN/g — mobile tutorials | Many users skip deck-of-cards tutorials; they don't improve task success → motion must never slow people down. |

## 3. Treatments compared (prototype)
- **A · Slide** — photo + gradient + text move as one page (= "platform default" today).
- **B · Parallax image — recommended** — page and text 1:1 with the finger; photo inside the page at 0.5×; gradient moves with the text (contrast never changes). The uncovered strip is always off-screen, so no oversized image is needed.
- **C · Parallax + text fade** — as B, text opacity 1 → 0 over the first half page; calmer but text no longer tracks 1:1.

## 4. Proposed values (B)
| Property | Value |
|---|---|
| Drag | 1:1, horizontal, page spacing 0 |
| Commit | > ½ width or fling above platform threshold; one page per gesture (same as A2) |
| Snap | 275 ms ease-out (0, 0, 0.58, 1) — Android via `tween`; iOS = system paging deceleration (not settable, accepted platform difference) |
| Return | 200 ms ease-out |
| Parallax | photo 0.5× |
| Indicator | width interpolates with the page position (16 ↔ 6), fixed position, no tap / scrub |
| Edges | platform overscroll (Android stretch / glow, iOS bounce) |
| Reduce Motion (iOS) | parallax off (→ A); drag + snap stay |
| Remove animations (Android) | parallax off; snap / return instant |
| Not used | auto-advance, haptics, sound, loop |

Build: Android `HorizontalPager(pageSpacing = 0.dp, beyondViewportPageCount = 1)` + `PagerDefaults.flingBehavior(state, snapAnimationSpec = tween(275, CubicBezierEasing(0f, 0f, 0.58f, 1f)))`; iOS 16+ paging scroll view reading `contentOffset` in `scrollViewDidScroll`. Transforms only; photos bundled, decoded at screen size.

## 5. Open — user to decide
1. Treatment A / B / C (recommended B).
2. Swipe during a snap: UX says ignored; platforms let a new touch catch the moving page (HIG: let people cancel motion). Recommended: follow the platform and update the UX edge-case note.
3. Android System Back on intro page 2 / 3: previous page, or leave the App — not in the UX.
4. Side note on A2: the A2 iOS row says "same snap timing", but a system paging scroll view cannot be set to 275 ms — same platform difference as here.
