# Shifting Precision from the Seek Bar to Discrete Buttons

**Executive Summary.** The two largest video players have converged on the same direction: they no longer rely on the seek bar as a precision-seeking tool on mobile. YouTube removed tap-to-seek on the progress bar in Oct 2020 because "a single tap to move the progress bar caused a lot of frustration due to accidental taps," switching instead to press-hold-drag with commit-on-release, "Release to cancel" haptic feedback, and a precise seeking mode with a filmstrip ([Android Police](https://www.androidpolice.com/2020/10/19/youtube-no-longer-lets-you-tap-the-seek-bar-to-skip/); [YouTube Help](https://support.google.com/youtube/answer/12825599)). Netflix added ±10 s buttons and double-tap gestures in Nov 2018 because "dragging along the timeline was imprecise," and built Skip Intro as a single-purpose contextual button rather than a generic skip-forward control ([TechRadar](https://www.techradar.com/news/netflix-gets-easier-playback-controls-for-its-mobile-app); [About Netflix](http://about.netflix.com/en/news/looking-back-on-the-origin-of-skip-intro-five-years-later)). At the platform level, Android Media3 `DefaultTimeBar` defines the baseline dimensions: 4 dp track, 26 dp touch target, 12 dp → 16 dp thumb while dragging, ÷3 fine scrubbing when the finger moves ≥ 50 dp above the bar, seek on release, and **never pausing** during a scrub; `PlayerControlView` auto-hides after 5,000 ms ([DefaultTimeBar.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java); [PlayerControlView.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/PlayerControlView.java)). Material 3 (2024) moves in the opposite direction—16 dp track, 4 × 44 dp handle, 48 dp touch target—explaining the change as necessary for non-text contrast ([Slider.md](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/Slider.md)). For the App's 1–3 minute clips, time density on the bar (estimated ≈ 0.2–0.55 s/dp in portrait) makes frame-level accuracy on a seek bar impossible; precision must live in ±5 s buttons, fine scrubbing, and (for local files) live frame previews. This research **confirms** most of the App's current decisions (5 s auto-hide, drag does not trigger media swipe, seeking preserves pause state, clamping at both ends, no auto-hide while dragging, 48 dp touch target, no auto-hide when a screen reader is active), **refines** two points (retaining tap-to-seek only while controls are visible—opposite to YouTube but aligned with WCAG 2.5.7; ±5 s skip increments instead of ±10 s for short clips), and **challenges** one point (freezing the frame during drag should only be the default for Wi-Fi streams; local files should update the frame with the thumb).

Evidence labels used in this report: **(sourced)** = backed by citable documentation or press coverage; **(unverified)** = observed on a running app without a citable source found by the research team, requiring on-device verification; **(inferred)** = design conclusion drawn from sources rather than an explicit figure in a standard.

---

## 1. YouTube Mobile: Dropping Tap-to-Seek, Focusing Precision on Filmstrip and Haptics

### Three-zone layout unchanged from 2020 to 2026, only the "chrome" changed

The YouTube mobile player is a three-zone overlay drawn over a scrim: a top row of secondary actions (CC at top-right, autoplay toggle near top-center, gear settings), a center transport cluster, and a bottom row with timestamps + seek bar + fullscreen button ([9to5Google, Oct 2020](https://9to5google.com/2020/10/26/youtube-player-redesign-android-ios/)). The global redesign in Oct 2025 (app v20.42, Android + iOS) kept this zone structure intact while changing the visual styling: icons sit inside translucent circles/pills, the fullscreen button is larger inside a circle, like/dislike/comment/save/share group into a bottom-left pill in landscape, and **pausing no longer dims the background** ([9to5Google, Oct 23, 2025](https://9to5google.com/2025/10/23/youtube-video-player-icon-redesign-rollout/)). YouTube's stated rationale: "cleaner and more immersive," "obscuring less content" ([PPC Land](https://ppc.land/youtube-unveils-redesigned-video-player-and-engagement-features/)). User feedback was mixed—Tom's Guide found the icons "a little too big," while Reddit called it "genuinely ugly" ([Tom's Guide](https://www.tomsguide.com/entertainment/streaming/youtube-rolls-out-a-redesigned-video-player-and-people-arent-happy-heres-whats-different)). One useful detail for the App: after the redesign, reader comments noted that in landscape "the progress bar no longer runs flush against the screen edges, making it easier to reach" and controls are centered to avoid the rounded corners of the Pixel 9/10 ([9to5Google, Oct 14, 2025](https://9to5google.com/2025/10/14/youtube-video-player-redesign/)) **(source is a reader comment, not the article itself)**.

YouTube has never published auto-hide durations, scrim opacity, or dp dimensions. The only sourced timing comes from a 2023 A/B test where in landscape "the bar stays hidden until tapped, then shows for about a second" ([PhoneArena](https://www.phonearena.com/news/new-progress-bar-android-youtube-app_id144547)). Estimated auto-hide ≈ 3 s during playback and controls staying visible while paused are **(unverified)**. A recent bug/test worth noting as a counter-example: a "More videos" row in fullscreen overlaid the bottom of the player and covered the progress bar, "making scrubbing impossible" ([Android Authority, Sep 2026](https://androidauthority.com/youtube-suggested-watch-next-videos-blocking-playback-controls-3712487))—the lesson is never to place secondary content inside the seek bar band.

### Seek bar anatomy: thin red line, "red dot" thumb, chapters, and heat-map

| Component | Description | Evidence level |
|---|---|---|
| Played | Red; 2024–25 test transitions to a red → pink gradient toward the end of the video | (sourced) [PhoneArena](https://phonearena.com/news/youtube-tests-a-new-look-for-the-video-progress-bar-turning-pink_id161684) |
| Buffered | Lighter segment, shown only on the red bar variant; the white/gray variant (dark mode, 2023) does not draw buffered | (sourced) [PhoneArena](https://www.phonearena.com/news/new-progress-bar-android-youtube-app_id144547) |
| Unplayed | Translucent white/gray | (sourced, qualitative description) |
| Thumb | "the scrubber (the red dot)"; "red dot follows your finger while scrubbing" | (sourced) [YouTube Help](https://support.google.com/youtube/answer/12825599); [Android Police](https://www.androidpolice.com/2020/10/19/youtube-no-longer-lets-you-tap-the-seek-bar-to-skip/) |
| Portrait position | "Line under the video in portrait"—visible even when controls are hidden | (sourced) [PhoneArena](https://www.phonearena.com/news/new-progress-bar-android-youtube-app_id144547) |
| Landscape position | Hidden until tapped; inset on both sides after Oct 2025 | (sourced + reader comment) |
| Chapters | Segmented bar; rule ≥ 3 timestamps, each chapter ≥ 10 s; displaying chapters increased watch time (May 2020 experiment) | (sourced) [YouTube Help](https://support.google.com/youtube/answer/9884579); [9to5Google](https://9to5google.com/2022/05/18/youtube-most-replayed/) |
| Most replayed | Graph above the bar, launched May 18, 2022 | (sourced) [9to5Google](https://9to5google.com/2022/05/18/youtube-most-replayed/) |
| Fine-scrub | "Larger, higher-resolution scrubber bar," thumbnail filmstrip, playback pauses in this mode | (sourced) [TD Commons #4776](https://www.tdcommons.org/dpubs_series/4776) |
| Track ~2 dp resting → 4–6 dp on touch; thumb ~12 dp → 16–20 dp; chapter gap ~2 dp; touch band ~24–32 dp | Research team estimates | **(unverified)** |
| "0:35 / 2:10" label at bottom-left, fullscreen at bottom-right in portrait | Observed | **(unverified)** |

Notably, YouTube deliberately **enlarges the bar and thumb during interaction** rather than keeping a fixed size (TD Commons), and the portrait bar remains visible (thin, without a thumb) when controls are hidden—acting as an always-present "passive progress line."

### Seek bar interaction: commit on release, haptic cancel, precise seeking via drag-up

In Oct 2020, YouTube removed tap-to-seek on both Android and iOS (server-side): "Single taps no longer seek. Users touch a point on the bar and perform a horizontal scrub gesture. The video jumps there when lifting the finger." Rationale from a Google Product Expert: "tapping once to move the progress bar caused a lot of frustration due to accidental taps," and also to prevent "accidental jumps when trying to tap fullscreen" ([Android Police](https://www.androidpolice.com/2020/10/19/youtube-no-longer-lets-you-tap-the-seek-bar-to-skip/); [9to5Google](https://9to5google.com/2020/10/20/youtube-mobile-removing-ability-to-tap-seek-bar-to-skip-in-videos/)). In Aug 2021, YouTube added press-hold-slide anywhere on the video to scrub, with a "Slide left or right to seek" coachmark and small preview, because the progress bar was deemed "finicky" ([9to5Google](https://9to5google.com/2021/08/06/youtube-for-mobile-gains-new-drag-and-hold-gesture-for-video-scrubbing/)). Oct 2022 introduced precise seeking: "drag the cursor or swipe up on the video to see a row of thumbnails" ([TechCrunch](https://techcrunch.com/2022/10/24/youtube-rolls-out-new-design-with-pinch-to-zoom-on-ios-and-android-and-other-updates)); Oct 2023 brought larger thumbnails and undo: "Slide your finger back to where you started, lift when you feel a vibration. Playback returns to the exact previous point" ([YouTube Official Blog](https://blog.youtube/news-and-events/youtube-new-features-2023/)). Current Help documentation describes the full flow: pull the red dot up → thumbnail row → drag either thumbnails or scrubber → "Tap Play or tap above the thumbnails" to resume; cancel by dragging back and "waiting for the vibration or Release to cancel message" ([YouTube Help](https://support.google.com/youtube/answer/12825599)). An Aug 2026 test (v21.33) also shows the scrub bar on double-tap and highlights the skipped segment in red on the timeline; during manual scrubbing, "the skipped duration is shown below the video" (±Δ label) ([Android Authority](https://androidauthority.com/youtube-android-new-seek-ui-test-3702141)).

Two things YouTube does **not** have should be stated explicitly to avoid copying non-existent behavior: there is no "move finger away from bar to reduce scrub ratio" mechanism like Apple Music—YouTube switches *modality* (filmstrip + pause + larger bar) rather than changing *gain*; and haptic feedback is only documented for the cancel gesture, with no source confirming haptics at chapter boundaries. Behavior when dragging past either end, long-press ms thresholds, and filmstrip thumbnail intervals are all unsourced.

### Gestures on the video surface: horizontal axis = seek (after hold), vertical axis = layout switch

| Gesture | Behavior | Since | Source |
|---|---|---|---|
| Single tap | Show/hide controls | — | [How-To Geek](https://www.howtogeek.com/749519/5-youtube-gestures-you-should-be-using-on-android-and-iphone/) |
| Double-tap left/right | Skip back/forward; default 10 s, configurable 5/10/15/20/30/60 s; taps accumulate | Feb 2017 (v12.05) | [Android Police](https://www.androidpolice.com/2017/02/10/youtube-v12-05-adds-adjustable-seek-times-for-double-tap-to-seek-apk-download/); [How-To Geek](https://www.howtogeek.com/667493/how-to-skip-back-and-forward-10-seconds-in-youtube-and-other-apps/) |
| Two-finger double-tap | Previous/next chapter | Aug 2021 | [Tubefilter](https://www.tubefilter.com/2021/08/10/users-navigate-youtube-chapters-two-fingered-double-tap/) |
| Press-and-hold | Play at 2×, release to return to prior speed; "Playing at 2x speed" chip at top | Test Jul 2023 (Premium), all users Oct 2023 | [9to5Google](https://9to5google.com/2023/07/17/youtube-2x-gesture/); [YouTube Blog](https://blog.youtube/news-and-events/youtube-new-features-2023/) |
| Press-hold-slide | Scrub with preview, play on release | Aug 2021 | [9to5Google](https://9to5google.com/2021/08/06/youtube-for-mobile-gains-new-drag-and-hold-gesture-for-video-scrubbing/) |
| Swipe up / down | Enter / exit fullscreen, swipe down to minimize to miniplayer | Oct 2020 | [9to5Google](https://9to5google.com/2020/10/26/youtube-player-redesign-android-ios/) |
| Pinch | Fill screen, then zoom further | Oct 2022 | [GSMArena](https://m.gsmarena.com/youtube_introduces_precise_seeking_pinch_to_zoom_and_other_improvements-news-56278.php) |
| Lock screen | Blocks taps/swipes in fullscreen; fullscreen only; enabled per video | Oct 2023 | [Techlicious](https://www.techlicious.com/tip/stop-accidentally-pausing-video-with-youtubes-new-lock-screen-feature) |
| Vertical swipe for brightness/volume | **None**—vertical axis is reserved for fullscreen/miniplayer | — | [YouTube Help](https://support.google.com/youtube/answer/12825599) |

YouTube's gesture axis allocation is its strongest design asset to carry over to the App: horizontal = seek only after a hold, vertical = layout transitions, long-press = speed, double-tap = discrete jumps, pinch = zoom; brightness/volume are deferred to hardware keys to avoid conflicting with swipes and OS edge gestures **(inferred from the documented gesture set; YouTube has not published this rationale)**. The Oct 2024 miniplayer includes ±10 s buttons matching double-tap—every gesture has a "twin button" ([9to5Google](https://9to5google.com/2024/10/15/youtube-new-miniplayer/)).

### Timeline of changes (2017–2026)

| Date | Change | Source |
|---|---|---|
| Feb 2017 | Double-tap seek with configurable intervals | [Android Police](https://www.androidpolice.com/2017/02/10/youtube-v12-05-adds-adjustable-seek-times-for-double-tap-to-seek-apk-download/) |
| Oct 2020 | Removed tap-to-seek; swipe up/down fullscreen; CC moved to top-right; chapter list | [9to5Google](https://9to5google.com/2020/10/26/youtube-player-redesign-android-ios/) |
| Aug 2021 | Press-hold-slide scrub; two-finger double-tap for chapters | [9to5Google](https://9to5google.com/2021/08/06/youtube-for-mobile-gains-new-drag-and-hold-gesture-for-video-scrubbing/) |
| May 2022 | Most replayed; engagement actions in landscape | [9to5Google](https://9to5google.com/2022/05/18/youtube-most-replayed/) |
| Oct 2022 | Precise seeking (pull up → filmstrip), pinch-zoom, ambient mode | [TechCrunch](https://techcrunch.com/2022/10/24/youtube-rolls-out-new-design-with-pinch-to-zoom-on-ios-and-android-and-other-updates) |
| Oct 2023 | Hold 2×, lock screen, larger thumbnails, haptic undo seek, stable volume | [YouTube Blog](https://blog.youtube/news-and-events/youtube-new-features-2023/) |
| Jun 2024 | Jump ahead (Premium) | [9to5Google](https://9to5google.com/2024/06/27/youtube-premium-jump-ahead-shorts-pip/) |
| Oct 2024 | PiP-style miniplayer, drag/resize, ±10 s buttons | [9to5Google](https://9to5google.com/2024/10/15/youtube-new-miniplayer/) |
| Oct 2025 | Global redesign: translucent circles/pills, landscape engagement pill, no dimming on pause | [9to5Google](https://9to5google.com/2025/10/23/youtube-video-player-icon-redesign-rollout/) |
| Apr–May 2026 | Free global PiP for non-music videos | [3DVF](https://3dvf.com/en/youtube-makes-pip-free-on-ios-and-android-music-videos-still-need-premium/) |
| Aug 2026 | Test: double-tap shows scrub bar + highlights skipped segment in red | [Android Authority](https://androidauthority.com/youtube-android-new-seek-ui-test-3702141) |

YouTube's stated design rationale revolves around three axes: reducing accidental inputs (removing tap-to-seek, adding lock screen), reducing content obstruction (2025), and shortening the path to frequent actions (2× hold replacing 4 menu steps); YouTube cites viewer feedback and watch-time metrics rather than design system principles ([YouTube Blog](https://blog.youtube/news-and-events/youtube-new-features-2023/); [9to5Google](https://9to5google.com/2022/05/18/youtube-most-replayed/)).

---

## 2. Netflix Mobile: Lean-Back Landscape, Labeled Buttons, Minimal Gestures

### 2018 layout plus three 2019–2020 additions, unchanged through 2026

Netflix's mobile player has used a fixed fullscreen landscape layout since the Nov 2018 redesign on both platforms: a center transport cluster with −10 s / "much larger" play-pause / +10 s, and a timeline above a row of **text-labeled** secondary actions (Episodes, Audio & Subtitles, Next Episode) ([9to5Mac](https://9to5mac.com/2018/11/20/netflix-ios-11-12-0-update/); [PhoneArena](https://www.phonearena.com/news/Netflix-Android-redesigned-player-UI_id105341)). Press coverage cited the reason: the old method "required dragging along the timeline, which was imprecise" ([TechRadar](https://www.techradar.com/news/netflix-gets-easier-playback-controls-for-its-mobile-app)). Three additions followed: vertical brightness slider on the left (Android Dec 2019, iOS May 2020), Speed (Android Aug 2019, iOS Oct 2020), and Screen Lock (Android Apr 2020, iOS Jun 2020) ([Netflix Help: accessibility release notes](https://help.netflix.com/en/node/119359); [9to5Google](https://9to5google.com/2020/04/20/netflix-android-screen-lock-accidental-touches/)). The 2025–2026 mobile redesign targets content discovery (a vertical "Clips" feed) without touching the player; from a clip, users "rotate the phone and watch right away"—full-episode playback remains landscape ([Fast Company](https://www.fastcompany.com/91534522/netflix-goes-vertical-with-its-new-mobile-app); [TechCrunch](https://techcrunch.com/2025/05/07/netflix-is-getting-into-short-videos-with-a-new-vertical-feed-for-mobile/)).

Regarding auto-hide, Netflix does not publish a number, but it does publish the **mechanism**: on Android (May 2020) "controls hide after the time set in Android's 'Time to take action' setting," and on iOS (Jun 2019) controls "stay visible longer before hiding"; Android Nov 2020 added a "Show Controls" button ([Netflix Help](https://help.netflix.com/en/node/119359)). This is a rare example of a major app tying player timeout directly to the OS accessibility setting.

Commonly observed layout details—back arrow at top-left, remaining time at the right end of the bar, the row Lock · Episodes · Audio & Subtitles · Speed · Next Ep., and a dark gradient scrim—are **(unverified)**; the only sourced placement is Lock sitting "below the progress bar," second from left on Android and leftmost on iOS ([Technipages](https://www.technipages.com/how-to-use-screen-lock-in-netflix)).

### Netflix seek bar: virtually undocumented

Public sources only confirm that the timeline is a draggable "timeline scrubber" that is completely hidden when Screen Lock is enabled ([9to5Google](https://9to5google.com/2020/04/20/netflix-android-screen-lock-accidental-touches/)). Descriptions of a thin gray track, red played fill, round red thumb, countdown remaining time "−42:15" on the right, trick-play filmstrip appearing on drag with a larger center frame, and video pausing on the scrub frame until release are all **(unverified)** and need screenshot verification (Mobbin/Page Flows could not be fetched). No Netflix Tech Blog posts were found on mobile seek bars or trick-play; trick-play patents found belong to Comcast/theplatform, not Netflix. There are no sources on tap-vs-drag, pause-while-drag, dragging past ends, or vertical fine control.

What is sourced and more important: Netflix uses **single-purpose contextual buttons** (Skip Intro, Skip Recap, Next Episode, Watch Credits) instead of timeline markers. Cameron Johnson recounted that the original 2017 proposal was ±10 s buttons; 10 s back made sense for "missing a moment," but 10 s forward had little justification beyond skipping credits—so the team built a button that "only appears when needed and works with one tap"; the name "Skip Intro" won a randomized test against 4 alternatives; the button is tapped ~136 million times per day ([About Netflix](http://about.netflix.com/en/news/looking-back-on-the-origin-of-skip-intro-five-years-later)). Skip Intro reached mobile in May 2018. After an episode ends, screen reader focus moves to the "Watch Credits" button (Jan 2023 note) ([Netflix Help](https://help.netflix.com/en/node/119359)).

### Netflix gestures: tap, double-tap, visible brightness slider, pinch, two-step Lock

| Gesture / control | Behavior | Source |
|---|---|---|
| Single tap | Show on-screen buttons | [Nerdschalk](https://nerdschalk.com/how-to-lock-on-screen-controls-on-netflix-to-avoid-accidental-touches/) |
| Double-tap left/right | ±10 s, fixed; modeled on YouTube iOS; spotted on some iOS users Jun 2018, wide rollout Nov 2018 | [MacTrast](https://www.mactrast.com/2018/06/some-ios-users-reporting-new-netflix-app-features-new-volume-indicator-and-10-second-double-tap-controls/amp/); [TechRadar](https://www.techradar.com/news/netflix-gets-easier-playback-controls-for-its-mobile-app) |
| Brightness | Vertical slider with sun icon on the left, affects app only; not on web/TV | [Netflix Help](https://help.netflix.com/en/node/114863); [Xataka Android](https://www.xatakandroid.com/aplicaciones-android/como-cambiar-brillo-netflix-modificar-brillo-telefono/amp) |
| Volume | Hardware keys; iOS 2018 switched to a compact top volume indicator | [MacTrast](https://www.mactrast.com/2018/06/some-ios-users-reporting-new-netflix-app-features-new-volume-indicator-and-10-second-double-tap-controls/amp/) |
| Pinch | Zoom still works even when Lock is on | [TechRadar](https://www.techradar.com/news/netflix-adds-screen-lock-support-on-its-android-app) |
| Screen Lock | Tap lock icon; unlock = tap icon then tap "Unlock Screen?"; only lock icon remains; does not block OS gestures; rationale "fat finger" | [Netflix Help](https://help.netflix.com/en/node/115018); [TechRadar](https://www.techradar.com/news/netflix-adds-screen-lock-support-on-its-android-app) |
| Speed | 0.5/0.75/1/1.25/1.5×, must pause before selecting, resets per title "due to concerns from some creators" | [Netflix Help](https://help.netflix.com/node/116584); [9to5Google](https://9to5google.com/2020/07/31/netflix-playback-speed-android-rollout/) |
| Long-press, swipe-dismiss, haptics, cumulative double-tap | **Undocumented** | — |

### Where Netflix differs from YouTube, and what fits the App

Netflix is a lean-back model: landscape by default, minimal gestures, large labeled buttons, remaining time (unverified) because the primary question when watching a movie is "how much is left." YouTube is a portrait inline + fullscreen model with a rich gesture set (slide-to-seek, 2× hold, two-finger chapter) and elapsed/total time. Netflix copied double-tap from YouTube iOS in 2018 ([MacTrast](https://www.mactrast.com/2018/06/some-ios-users-reporting-new-netflix-app-features-new-volume-indicator-and-10-second-double-tap-controls/amp/)) but kept a fixed 10 s interval, whereas YouTube made it configurable and cumulative ([How-To Geek](https://www.howtogeek.com/667493/how-to-skip-back-and-forward-10-seconds-in-youtube-and-other-apps/)). Three Netflix ideas that transfer best to the App: a **visible** brightness slider instead of blind swipes (discoverable, hard to trigger accidentally—high value outdoors), two-step Lock blocking only app controls, and the "text labels for secondary actions" rule. Two YouTube ideas that transfer best: commit-on-release with cancel haptics, and enlarging the bar/thumb during interaction. Netflix's remaining time does **not** fit 1–3 minute clips streamed from a camera, because remaining time depends on duration—Media3 draws the entire bar as unplayed when duration ≤ 0 ([DefaultTimeBar.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java)), and elapsed/total handles unknown duration states much more gracefully **(inferred)**.

---

## 3. Seek Bar Anatomy: Media3 4 dp/26 dp and Material 3 16 dp/48 dp as Two Numerical Poles

### Dimension comparison table

| System / player | Track (resting) | Thumb / handle | Touch target | Colors / notes | Source |
|---|---|---|---|---|---|
| Android Media3 `DefaultTimeBar` | 4 dp, square ends (`drawRect`, unrounded) | Circle 12 dp (enabled) / 16 dp (dragging or keyboard focus) / 0 dp (disabled); replaceable with drawable | 26 dp band (`touch_target_height`) | played #FFF 100%, buffered #FFF 80%, unplayed #FFF 20%, white scrubber; ad marker 4 dp yellow 70% → 20% once played; single buffered range; fine scrub ÷3 when finger ≥ 50 dp above; `bar_gravity` center/bottom | [DefaultTimeBar.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java) |
| Material 3 (2024, MDC + Compose tokens v2_3_5) | 16 dp, fully rounded; inside corner 2 dp; stop indicator 4 dp | Vertical bar 4 × 44 dp, widens by 2 dp on press; 6 dp gap each side; elevation 2 dp | **48 dp** minimum | active Primary; inactive SurfaceContainerHighest (Views) / SecondaryContainer (Compose); disabled 38% / 12% OnSurface; value indicator = Tooltip; "Legacy reverts the non-text contrast changes"; Expressive has 5 sizes XS–XL (dp unpublished) | [Slider.md](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/Slider.md); [SliderTokens.kt](https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SliderTokens.kt) |
| Material legacy (MDC `dimens.xml`) | 4 dp | 10 dp radius (20 dp) + 24 dp halo | 48 dp widget | Side padding 16 dp; tick r 1 dp, minimum spacing 8 dp | [dimens.xml](https://raw.githubusercontent.com/material-components/material-components-android/master/lib/java/com/google/android/material/slider/res/values/dimens.xml) |
| IBM Carbon (web) | 4 px | 14 px (active 20 px); range 16 px | — | Recommended width 200–640 px; 12 px label | [Carbon](https://carbondesignsystem.com/components/slider/style/) |
| Apple HIG | No numbers | No numbers | — | Fill from min to thumb; tick marks; custom players must "reference the behavior and interface of the system video player"; trick-play thumbnail 160 px wide (visionOS/HLS) | [HIG Sliders](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sliders.json); [HIG Playing video](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-video.json) |
| iOS 16+ system player (AVPlayerViewController) | "Thin bar, no nub" | None at rest | Draggable anywhere on track | Floating white buttons, other buttons dim while scrubbing, skip 15 s → 10 s, horizontal drag anywhere for inertial scrubbing, two-finger pinch replaces fill/fit button; iOS 26: floating Liquid Glass buttons, no persistent bar | [9to5Mac](https://9to5mac.com/2022/06/23/ios-16-video-player/); [apfelpatient](https://www.apfelpatient.com/generally/apple-redesigns-its-tv-app-whats-new-in-ios-26) |
| Default UISlider | ~2–4 pt | ~28 pt | — | **(unverified)** | — |
| TikTok (2021) | Thin white line at bottom → thickens on touch | Dot appears on touch | — | Videos > 60 s only; no time labels documented | [iDownloadBlog](https://www.idownloadblog.com/2021/07/14/tiktok-fast-forward-backward-video-navigation-tutorial/) |
| Google Photos (v7.4, Oct 2024 → Jul 2025) | Dotted track, "chunkier," with vertical position bar | — | — | Haptic on scrub; controls (pause/volume/loop) **below** video; cumulative 5 s double-tap; removed hold-to-scrub gesture | [Android Authority Oct 2024](https://www.androidauthority.com/google-photos-new-video-player-ui-features-3491336/); [Android Authority Jul 2025](https://www.androidauthority.com/google-photos-new-video-player-3579680/) |
| Apple Photos filmstrip (recreated via immich) | Thumbnail strip scrolling beneath a fixed center playhead | Fixed vertical line | — | Strip and pager stay 1:1, heavy decoding deferred during scrub; rapid reverse scrubbing can still trigger native crashes | [immich PR #31641](https://github.com/immich-app/immich/pull/31641) |

Two takeaways. First, only two numerical systems target touch: Media3 (4 dp / 26 dp) and M3 (16 dp / 48 dp); every other value is desktop (Carbon) or unpublished. Second, M3 2024 was a **contrast-driven** redesign: the 16 dp track and 44 dp handle were chosen so the track, handle, and background achieve 3:1 against each other; Flutter describes the exact same change—thumb shrinks on press, gap between active/inactive, stop indicator, rounded-rectangle value indicator ([Flutter](https://docs.flutter.dev/release/breaking-changes/updated-material-3-slider)). This is the exact challenge the App's seek bar faces in direct sunlight.

### Display approaches: pros, cons, and adoption

| Approach | Pros | Cons | Used by |
|---|---|---|---|
| **Thin at rest, thickens on touch** (thin-expands) | Minimal frame obstruction; still gives a "grabbable" feel on touch; matches iOS 16+/TikTok/Media3 trend (thumb 0 → 12 → 16 dp) | Low drag affordance at rest; requires invisible ≥ 44–48 dp touch target; 1–2 dp strokes vanish first when screens dim under polarized sunglasses | iOS 16+, TikTok, YouTube (TD Commons), Media3 |
| **Always thick** (M3 16 dp) | Easy 3:1 contrast; buffered third band is clear; stop indicator/ticks become natural event markers | Covers more video if floating over content; visually heavy | Material 3 2024, Google Photos ("chunkier") |
| **Floating over video + scrim** | Immersive, largest video frame in landscape | Requires a scrim to pass 1.4.11; the bottom 10–15% of a 16:9 frame holds key foreground/surface detail—for an incident/action camera, the entire frame is evidence | YouTube landscape, Netflix, iOS 16/26 |
| **Opaque panel below video** | Unobstructed video frame; contrast calculated on fixed panel color; eliminates "controls hidden, where to tap?" | Uses vertical space in portrait; not viable in fullscreen landscape | Google Photos 2024–25 |
| **Edge-to-edge** | Longest bar → lowest s/dp density | Conflicts with rounded corners and OS edge gesture zones; YouTube 2025 moved to inset | YouTube pre-2025 |
| **Side-inset** | Avoids rounded corners and Android back gesture zone | ~10% shorter bar | YouTube Oct 2025 (reader comment), M3 16 dp side padding |
| **Elapsed / total** ("0:35 / 2:10") | Handles unknown duration during streaming; Android default (`PositionAndDurationText`) | Two numbers side by side, longer label | YouTube, Media3 Compose |
| **Remaining** ("−1:35") | Single number, suits lean-back | Ambiguous when playback speed changes; meaningless when duration is unknown | Netflix (unverified), iOS (unverified) |
| **Markers / events on track** | Direct jump to moments; Media3 includes 4 dp ad markers that dim once played; chapters boost watch time | Color-only markers violate 1.4.1; yellow-on-white markers wash out in sunlight | YouTube chapters/heat-map; Media3 ad markers; M3 stop indicator/ticks |
| **Filmstrip / preview thumbnail** | Frame-accurate search (license plates); YouTube called it 2022's "most important feature" | High CPU/GPU decode cost; Wi-Fi streams require phone-side thumbnail generation; immich logged crashes | YouTube precise seeking, Apple Photos, Google Play Movies (PreviewSeekBar) |

Source notes for table: Media3 Compose Material3 provides `PositionAndDurationText` ([developer.android.com](https://developer.android.com/media/media3/ui/compose)); the `PreviewSeekBar` library recreates Google Play Movies' preview-above-thumb pattern ([rubensousa/previewseekbar](https://github.com/rubensousa/previewseekbar)); GSMArena called precise seeking the "most important new feature" of the 2022 release ([GSMArena](https://m.gsmarena.com/youtube_introduces_precise_seeking_pinch_to_zoom_and_other_improvements-news-56278.php)).

### Event-camera-specific anatomy: event markers, G-sensor, front/rear channels

No public source describes the **mobile** seek bar of leading vehicle/action camera companion apps (e.g., BlackVue, Garmin, Viofo, 70mai, Nextbase)—store listings only mention playback, download, Live View, and streaming. The richest documented pattern comes from desktop viewers: BlackVue has a time-selection timeline, previous-frame / play-pause / next-frame buttons, a line-graph G-sensor, speed and map coordinates, Front/Rear filter buttons, and a rule that Event files save **from 5 s before the trigger moment** ([BlackVue manual](https://manual.blackvue.com/docs/dr750x-2ch/playing-and-managing-videos/using-your-computer-windows-macos-dr750x-2ch/)); comparable PC/Mac viewers show G-sensor and speed at the bottom during playback, a second view for rear camera or map, and zoom "useful for reading fine details like license plates". Three implications for the App **(inferred)**: impact markers should be placed at the *trigger timestamp* (≈ 5 s into an Event clip), not at 0:00; G-sensor data can be distilled into a compact sparkline just above the track so the impact spike aligns with the marker; and clip navigation (previous/next) must stay separate from in-clip seeking—matching the App's swipe-to-switch-media architecture.

---

## 4. Gesture Catalogue: Two Mutually Exclusive "Families" on the Horizontal Axis

### App × gesture × default table

| App / platform | Single tap | Double-tap left/right | Long-press | Horizontal swipe on video | Vertical swipe | Pinch | Lock | Source |
|---|---|---|---|---|---|---|---|---|
| YouTube | Toggle controls | ±10 s default, configurable 5–60 s, cumulative | Hold = 2×; hold + drag = scrub | Only after hold | Up = fullscreen, down = exit/miniplayer | Fill → zoom | Yes (fullscreen) | [How-To Geek](https://www.howtogeek.com/749519/5-youtube-gestures-you-should-be-using-on-android-and-iphone/); [9to5Google](https://9to5google.com/2023/07/17/youtube-2x-gesture/) |
| Netflix | Show controls | ±10 s fixed | Undocumented | Undocumented | Visible brightness slider on left | Zoom (even when Locked) | Yes, two-step | [Netflix Help](https://help.netflix.com/en/node/115018) |
| Hulu | — | −10 / +30 (asymmetric) | — | — | — | — | — | [How-To Geek](https://www.howtogeek.com/667493/how-to-skip-back-and-forward-10-seconds-in-youtube-and-other-apps/) |
| Disney+ | — | ±10 s ("direct touch area," broken with VoiceOver) | — | — | — | — | — | [How-To Geek](https://www.howtogeek.com/667493/how-to-skip-back-and-forward-10-seconds-in-youtube-and-other-apps/); [AppleVis](https://www.applevis.com/comment/167095) |
| HBO Now | — | No; ±10 s buttons only | — | — | — | — | — | [How-To Geek](https://www.howtogeek.com/667493/how-to-skip-back-and-forward-10-seconds-in-youtube-and-other-apps/) |
| VLC mobile | Show UI; two fingers = play/pause | Optional toggle | — | **Seek** | Left = brightness, right = volume (toggleable) | VR zoom | Yes (rotation + touch) | [VLC wiki](https://wiki.videolan.org/Mobile_Design_Player); [VLC issue #2297](https://code.videolan.org/videolan/vlc-android/-/issues/2297) |
| Files by Google | — | ±10 s (Dec 2020) | — | — | Left = brightness, right = volume (Sep 2020, "MX Player style") | — | — | [Android Police](https://www.androidpolice.com/2020/12/14/files-by-google-gets-mx-player-like-gestures-for-volume-and-brightness-control/) |
| Google Photos (2024–25) | — | **±5 s**, cumulative; replaced hold-to-scrub | Removed (2025) | **No**—switch media | — | — | — | [Android Authority](https://www.androidauthority.com/google-photos-new-video-player-3579680/) |
| Telegram (Oct 2024) | — | ±10 s (Android) | Hold right = 2×, drag right up to 2.5× | — | iOS: up = floating window, down = dismiss | — | — | [Telegram blog](https://telegram.dog/blog/dynamic-video-quality-and-more) |
| WhatsApp (Nov 2023) | — | ±10 s | — | — | — | — | — | [SamMobile](https://www.sammobile.com/news/whatsapp-video-player-double-tap-skip-gesture/) |
| TikTok | — | — | Hold = 2× (select videos only; conflicts with long-press menu) | No | Vertical feed | — | — | [Technobezz](https://www.technobezz.com/how-to-fix-tiktok-hold-for-2x-speed-not-working) |
| iOS 16+ system player | Show/hide | — | — | Horizontal drag anywhere = inertial scrub | — | Two fingers = fill/fit | — | [9to5Mac](https://9to5mac.com/2022/06/23/ios-16-video-player/) |
| Media3 (button defaults) | — | — | — | — | — | — | — | Skip back 5 s / forward 15 s when no player attached ([C.java](https://raw.githubusercontent.com/androidx/media/release/libraries/common/src/main/java/androidx/media3/common/C.java)) |

### Power-player family vs. gallery/feed family

The data splits into two mutually exclusive families on the horizontal axis **(inferred from table)**. The **power-player** family (VLC, MX Player, Files by Google) assigns horizontal swipe = seek and vertical swipe = volume/brightness. The **gallery/feed** family (Google Photos, Apple Photos, Telegram media viewer, TikTok, Instagram) assigns horizontal swipe (or vertical in feeds) = switch item, restricting seeking to the bar and double-tap. With "horizontal swipe switches previous/next media," the App belongs to the second family and **must not** assign horizontal swipe on the video surface to seeking. YouTube is the lone exception that adds surface seeking without claiming plain swipes—by requiring a hold first—and resolves the conflict with hold-2× via motion detection (stationary hold = 2×, hold then drag = scrub).

Two market signals merit consideration. Google Photos **removed** its hold-to-scrub gesture in 2025 in favor of 5 s double-tap ([Android Authority](https://www.androidauthority.com/google-photos-new-video-player-3579680/))—hold-based gestures are less discoverable and less reliable than discrete double-tap in a gallery context. Meanwhile, long-press 2× is spreading (YouTube 2023 → Telegram, TikTok 2024) but carries systemic failure modes: when a hold is not registered cleanly, TikTok "may keep playing normally or open a different menu," and the fix is adjusting "Touch & hold delay" (Android) or Haptic Touch "Fast" (iOS) ([Technobezz](https://www.technobezz.com/how-to-fix-tiktok-hold-for-2x-speed-not-working))—meaning it depends on the user's OS accessibility settings.

### Conflicts with media-switching swipes and back gestures

Android 10+ uses inward swipes from the **left or right edges** as back gestures, which "can interfere with app elements in those areas"; apps opt out via `View.setSystemGestureExclusionRects()`, while "`DrawerLayout` and `SeekBar` opt out automatically"; home/quick-switch gestures from the bottom edge **cannot** be opted out of, with `WindowInsets.getMandatorySystemGestureInsets()` reporting the threshold ([Android gesture navigation](https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav)). Implication for the App: a custom Compose/SwiftUI seek bar must explicitly declare its exclusion rect (unlike `SeekBar`, it is not automatic), and in landscape the bar must sit **above** the mandatory bottom inset. Regarding media-switching swipes, this research found no technical documentation on how pagers yield to seek bars, but the principle derived from the gallery family is: touch-down inside the bar's 48 dp hit band must be claimed by the bar (the pager must not intercept), even when the finger later moves ≥ 50 dp upward into fine scrub—because vertical motion during an active scrub must not be interpreted as swipe-down-to-dismiss **(inferred)**.

Evidence on hidden gestures: the GhostUI survey (CHI '26) of 81 popular Android apps found 23.7% of valid interactions are "hidden" (no visible affordance); among those, swipe accounts for 26.0%, long press 19.3%, double tap 9.5%, pinch 8.9%; hidden gestures cluster in media apps; the study recommends "ensuring core functionality has a visible alternative" ([GhostUI, arXiv 2601.19258](https://arxiv.org/pdf/2601.19258)). Disney+ is a textbook failure case: its double-tap region does not work with VoiceOver, leaving only the visible 10 s buttons ([AppleVis](https://www.applevis.com/comment/167095)).

---

## 5. Seek Bar Interaction: Commit-on-Release Is Standard, Pausing Is an App Choice

### Tap and drag: Media3 unifies them, YouTube separates them

Media3 handles touch-down in the 26 dp band by "positioning the scrubber at that x and starting a scrub immediately"—a tap is a zero-length scrub; touches are ignored when disabled or duration ≤ 0; cancel ends the scrub in a canceled state ([DefaultTimeBar.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java)). `PlayerControlView` only seeks on `onScrubStop` unless "scrubbing mode" is enabled (which seeks on every `onScrubMove`); `onScrubStart` removes the hide callback, `onScrubStop` resets it; and "scrub handlers never pause playback" ([PlayerControlView.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/PlayerControlView.java)). YouTube does the opposite: it dropped tap-to-seek and kept hold-drag; iOS 16 allows "dragging anywhere on the track" ([9to5Mac](https://9to5mac.com/2022/06/23/ios-16-video-player/)). YouTube's reason for dropping taps was accidental input—but YouTube has a portrait bar that is **always visible and always touchable** even when controls are hidden ([PhoneArena](https://www.phonearena.com/news/new-progress-bar-android-youtube-app_id144547)), so accidental taps occurred when users merely wanted to show controls or tap fullscreen. The App has already decided that "tapping the bar area when controls are hidden only reveals controls"—eliminating the exact scenario that forced YouTube to remove tap-to-seek, so **tap-to-seek can be kept while controls are visible**. WCAG 2.5.7 even lists "tapping anywhere on the slider track" as an acceptable alternative to dragging ([Understanding 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html))—removing tap-to-seek like YouTube would require compensating with ±N s buttons.

### Pause or keep playing during scrub, and frame freezing

Three sourced schools of thought exist: Media3 never changes play/pause state during a scrub; YouTube pauses in fine-scrub mode and updates frames with the scrubber ([TD Commons](https://www.tdcommons.org/dpubs_series/4776)); iOS 16 dims other buttons while scrubbing without documenting pause behavior. Apple also provides no public API to read the time under the scrubber while the user is dragging ([Apple Developer Forums](https://developer.apple.com/forums/thread/788398)). The App's decision—"drag with frozen frame until release"—matches Media3's default (seek-on-release, scrubbing mode off). This research **confirms** this is the right default for Wi-Fi streams: each seek over a stream costs a fetch + decode cycle, which is why Media3 makes scrubbing mode opt-in **(inferred from Media3 design)**. For local files, however, "frame frozen" is a missed opportunity: Apple Photos' filmstrip updates frames 1:1 with position ([immich](https://github.com/immich-app/immich/pull/31641)), YouTube precise seeking updates frames in sync with the scrubber—and for incident/action clips, *seeing* the frame while dragging is the only way to locate a fine detail or impact moment without releasing, watching, and dragging again. Recommendation: split into two modes: remote = frozen frame + time tooltip + Δ; local = live frame tracking the thumb (Media3 scrubbing mode), both still committing on release and preserving the prior play/pause state.

### Fine scrub: changing gain (Media3, legacy iOS) vs. changing modality (YouTube)

Media3: finger ≥ 50 dp above the bar → horizontal movement is "measured from the last coarse position and divided by 3"; below the threshold it is 1:1 ([DefaultTimeBar.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java)). Legacy iOS (Safari/Music): hold the dot, drag down to select Hi-Speed / Half / Quarter / Fine, then drag horizontally ([How-To Geek](https://www.howtogeek.com/254608/how-to-scrub-through-audio-and-video-slowly-in-ios/))—a pattern now rarely discovered. YouTube: drag **up** into a filmstrip with a larger bar and paused playback. Why short clips need fine scrubbing: estimated (calculated, not measured) 120 s clip on a 360 dp bar ≈ 0.33 s/dp, 180 s ≈ 0.5 s/dp; landscape ~780 dp ≈ 0.15–0.23 s/dp; with ÷3 ≈ 0.05–0.17 s/dp—still far from the 0.033 s of a single 30 fps frame. Conclusion: **no bar achieves frame-level precision on 1–3 minute clips**; reading license plates requires frame-step buttons or a zoomed filmstrip, not a seek bar **(inferred)**. Academic research agrees: on a seek bar, "small finger movements can jump several seconds to minutes," and the hand obscures content; a Scrubbing Wheel yielded significantly better search performance than the default iOS player ([IGI Global](https://www.igi-global.com/article/a-convenient-interface-for-video-navigation-on-smartphones/158108)); variable-speed sliders and storyboards are "both useful," with neither clearly winning, favoring a combined approach ([Hürst & Hoet 2015](https://utrecht-main-test.atmire.com/items/3fe07f4c-670c-4b1f-b6f3-1fae4ca4deaf)).

### Haptics, dragging past ends, hidden controls, cancellation

Sourced haptics: YouTube vibrates when returning to the cancel point ([YouTube Blog](https://blog.youtube/news-and-events/youtube-new-features-2023/)); Google Photos vibrates while scrubbing along its dotted track ([Android Authority](https://www.androidauthority.com/google-photos-new-video-player-ui-features-3491336/)); Media3 has **no** haptic calls in its source ([DefaultTimeBar.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java)). Dragging past ends: unsourced for YouTube/Netflix; clamping is standard SeekBar behavior **(unverified)**—the App's clamping decision is uncontradicted by any source. Cancellation: WCAG 2.5.2 allows "Abort or Undo" / "Up Reversal"—releasing outside the track cancels ([WCAG 2.2](https://www.w3.org/TR/WCAG22/)); YouTube implements this by dragging back to the origin. Seeking after playback ends: no sourced convention found; the App's decision to "stay paused at the new position" is reasonable, provided the Replay button switches back to Play as soon as the position leaves the end **(inferred)**.

Density and precision for short clips—quick reference table **(estimated)**:

| Clip | Portrait, ~328 dp bar (360 − 2 × 16) | Landscape, ~700 dp bar | Fine scrub ÷3 (portrait) | Gloved ±3–4 dp (portrait) |
|---|---|---|---|---|
| 60 s | ≈ 0.18 s/dp | ≈ 0.09 s/dp | ≈ 0.06 s/dp | ≈ ±0.5–0.7 s |
| 120 s | ≈ 0.37 s/dp | ≈ 0.17 s/dp | ≈ 0.12 s/dp | ≈ ±1.1–1.5 s |
| 180 s | ≈ 0.55 s/dp | ≈ 0.26 s/dp | ≈ 0.18 s/dp | ≈ ±1.6–2.2 s |

One 30 fps frame = 0.033 s. Gloved dragging achieves ±1–2 s—acceptable for "finding a segment," insufficient for "finding a frame."

---

## 6. Accessibility and Outdoor Use: A Scrim Solves Four Criteria at Once

### WCAG 2.2 applied to the player and seek bar

| SC | Level | Requirement | Implications for seek bar / player | Source |
|---|---|---|---|---|
| 1.4.2 Audio Control | A | Auto-playing audio > 3 s must have pause/stop or independent volume | Audio autoplay requires immediate mute/pause; safest is muted autoplay or no autoplay | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 1.4.3 Contrast | AA | 4.5:1 text contrast | Labels like "00:35 / 02:10" over video can only be guaranteed via a scrim/chip | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 1.4.11 Non-text Contrast | AA | 3:1 for UI components and state indicators; 2.999:1 fails; thumb may be measured against another part of the component | Track, thumb, and played/unplayed boundary all need 3:1—over moving video, only a scrim or panel guarantees this | [Understanding 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| 1.4.1 Use of Color | A | Color must not be the sole means of conveying information | Played/buffered/unplayed must differ in luminance + thickness; markers need distinct shapes | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 2.2.1 Timing Adjustable | A | Content-imposed time limits must be turn-off/adjustable/extendable | Auto-hide is a time limit → requires tap-to-reveal, setting to disable auto-hide, no hiding while focused | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 2.2.2 Pause, Stop, Hide | A | Auto-starting motion > 5 s must be pauseable | Play/pause must always be the largest, most reachable control | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 2.4.7 / 2.4.11 Focus | AA | Visible focus; focused component must not be fully hidden by author-created content | Controls must not auto-hide while holding keyboard/AT focus | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 2.5.1 Pointer Gestures | A | Multipoint/path-based gestures must have a single-pointer equivalent | Double-tap, pinch, and swipe are enhancements; each needs a button | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 2.5.2 Pointer Cancellation | A | Up-event / abort / undo | Buttons activate on release; seek commits on release; dragging off track cancels | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 2.5.7 Dragging Movements | AA (new) | Dragging must have a non-dragging single-pointer alternative; alternative cannot be swipe/flick | Thumb drag is compliant **only if** tap-on-track and/or ±N s buttons exist; double-tap does not count if path-based | [Understanding 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) |
| 2.5.8 Target Size | AA (new) | ≥ 24 × 24 CSS px; "a target that selects a value by position counts as one target" (slider) | Measure the **touch target height** of the entire bar, not the thumb alone; 24 px is the legal floor, not the goal | [Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| 2.3.3 Animation | AAA | Interaction-triggered animation can be disabled | Skip ripples, thumb growth, and fades must respect Reduce Motion | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| 4.1.2 Name/Role/Value | A | Name, role, value, state change announcements | `slider` role; value "1 minute 24 seconds of 5 minutes" rather than raw numbers; ←/→ small steps, Home/End; play announces "Play"/"Pause"; buffering via live region | [Accessible.org](https://accessible.org/video-player-accessibility-best-practices/) |

### KWCAG 2.2 and Korean mobile guidelines

KWCAG 2.2 has 4 principles, 14 guidelines, and 33 checkpoints (up from 24 in 2.1), adding 9 items mirroring WCAG 2.1/2.2 including 단일 포인터 입력 지원 (single-pointer input), 포인터 입력 취소 (pointer cancellation), and 동작기반 작동 (motion actuation) ([uxkm.io](https://uxkm.io/accessibility/a11y/04-a11yCag/02-kwcag); [yozm.wishket](https://yozm.wishket.com/magazine/detail/1942)). Items applicable to the player: 자동 재생 금지 ("audio must not play automatically"), 색에 무관한 콘텐츠 인식 (color-independent perception), 텍스트 콘텐츠의 명도 대비 4.5:1 (text only—**no** equivalent to 1.4.11 for non-text), 콘텐츠 간의 구분 ("adjacent content must be distinguishable"—the control layer must separate cleanly from video), 조작 가능 ("operable size"—no numeric value), 응답시간 조절 (timing adjustable), 정지 기능 제공 (pause control), 초점 이동과 표시 (focus order and visibility), 레이블과 네임 (labels and names), and 동작기반 작동 (rotating into fullscreen must have a Fullscreen button and respect rotation lock) ([uxkm.io](https://uxkm.io/accessibility/a11y/04-a11yCag/02-kwcag)). KWCAG 2.2 has **no** separate checkpoints for dragging (2.5.7) or target size (2.5.8). The Korean Mobile Application Accessibility Guidelines (모바일 애플리케이션 접근성 지침, Notice No. 2013-107) provide specific numbers: Mandatory ④ Tap Gesture Support—"complex gestures such as multi-tap, slide, and drag must provide a simple-tap alternative"; Mandatory ⑥ minimum 3:1 contrast, 4.5:1 recommended, excluding photos/video; Recommended ② control center-to-center spacing ≥ 13 mm; Recommended ⑦ no auto-playing video/audio (except background < 3 s); Recommended ⑥ avoid 3–50 Hz flashing ([KoreaScience](https://koreascience.kr/article/CFKO201423965829480.pdf)). Exact KWCAG clause numbers (5.x.x) and newer KS X 9003 editions could not be verified in this session (law.go.kr could not be fetched). Meeting WCAG 2.2 AA (2.5.7, 2.5.8, 1.4.11) automatically covers the Korean requirements.

### Platform APIs for sliders

| Platform | Mechanism | AT behavior | Source |
|---|---|---|---|
| Android (View) | `AccessibilityNodeInfo.RangeInfo` + `ACTION_SET_PROGRESS`—"missing either, TalkBack will not enter slider mode"; `ACTION_SCROLL_FORWARD/BACKWARD` to step; `announceForAccessibility()` after change | TalkBack increment: swipe right-then-left or swipe up; decrement: left-then-right or down | [Android TalkBack](https://developer.android.com/training/tv/accessibility/talkback-support); [Deque](https://dequeuniversity.com/screenreaders/talkback-shortcuts) |
| Android (Compose) | `progressBarRangeInfo`, `stateDescription`, `customActions` for complex gestures | AT "hints increment/decrement differently" | [Compose semantics](https://developer.android.com/jetpack/compose/accessibility/semantics) |
| iOS | `.adjustable` trait—"must implement `accessibilityIncrement()` and `accessibilityDecrement()`"; `accessibilityValue` is the string VoiceOver reads | VoiceOver swipe up/down | [Apple Developer](https://developer.apple.com/documentation/uikit/uiaccessibilitytraits/adjustable.md) |
| Touch target | Android 48 dp ≈ 9 mm, ≥ 8 dp spacing, target may exceed visual bounds | — | [Google](https://support.google.com/accessibility/android/answer/7101858) |
| Apple 44 × 44 pt, Reduce Motion, Dynamic Type | **(unverified in this session—HIG pages did not render)** | — | — |

The step increment for AT should be a meaningful time unit for 1–3 minute clips (5 s → 12–36 steps), not 1% of duration, and should **match** the visible ±N s buttons so AT users and gloved users experience identical behavior **(inferred)**.

### Outdoors: gloves, sunlight, polarized sunglasses

Touch target research converges on physical sizes well above the WCAG floor: Duff et al. (2010)—10 mm buttons had the most errors, 30 mm the fewest; Chen et al. (2013)—non-disabled user performance plateaued at 20 mm while users with motor impairments continued improving up to 30 mm, and 1 mm vs. 3 mm spacing made no difference ([W3C Mobile A11y TF](https://www.w3.org/WAI/GL/mobile-a11y-tf/wiki/Summary_of_Research_on_Touch/Pointer_Target_Size)); NN/g: minimum 1 cm × 1 cm, fingertip width 1.6–2 cm, while walking/driving precise controls are "difficult if not impossible," Target uses ~2 cm buttons for on-the-go use ([NN/g](https://www.nngroup.com/articles/touch-target-size/)). Gloved users reasonably fall into Chen et al.'s "motor-impaired" group → 56–64 dp (≈ 10–12 mm) for play/pause is the practical floor, with no control below 48 dp **(inferred)**. Regarding polarized sunglasses: screens have a polarizing layer; when perpendicular to polarized sunglasses "light is absorbed by the lens," turning the screen dim or black, with the effect "differing between landscape and portrait"; the workaround is rotating the device ([HONOR](https://www.honor.com/global/support/content/en-us00410310/))—the App cannot fix hardware, but must be fully usable in both orientations and avoid 1–2 dp strokes that disappear first when dimmed. No published studies on video scrubbing with gloves or in direct sunlight were found; all outdoor recommendations are inferred from target-size research and contrast criteria.

Compliant auto-hide rules, derived from 2.2.1 + 2.4.7 + 2.4.11 and Able Player's pattern (controls "visually hidden yet accessible to AT," reappearing on "any key press or mouse move") ([Able Player](https://cdn.jsdelivr.net/npm/ableplayer@5.0.0/README.md)): hide only when playing **and** no control holds focus **and** no pointer hovers **and** no screen reader/switch is active **and** the user has not enabled "keep controls visible"; no W3C text states verbatim "do not auto-hide when a screen reader is active"—this is a derived requirement.

---

## 7. Recommendations for the App: Confirm, Refine, Challenge

### Cross-check against current decisions

| Current decision in the App | Research conclusion | Level | Basis |
|---|---|---|---|
| Gallery-style, horizontal swipe switches media | Belongs to gallery/feed family → never assign horizontal swipe on video to seek; do not use YouTube-style slide-to-seek | **Confirmed** | Google Photos, Apple Photos, Telegram; GhostUI |
| 5 s auto-hide | Matches Media3 `DEFAULT_SHOW_TIMEOUT_MS = 5000`; longer than YouTube's ~3 s (unverified); Netflix binds to OS setting | **Confirmed**, plus: respect Android's "Time to take action" and a "keep controls visible" setting | [PlayerControlView](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/PlayerControlView.java); [Netflix Help](https://help.netflix.com/en/node/119359) |
| Tap-to-seek on bar | YouTube dropped it due to accidental taps on an always-touchable bar; the App already blocks that via "tap when hidden only shows controls"; WCAG 2.5.7 treats tap-on-track as a drag alternative | **Conditionally confirmed**: keep tap, only when controls are visible; if removed, ±N s buttons are mandatory | [Understanding 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html); [Android Police](https://www.androidpolice.com/2020/10/19/youtube-no-longer-lets-you-tap-the-seek-bar-to-skip/) |
| Drag with frozen frame until release | = Media3 seek-on-release; right for Wi-Fi streams | **Partially challenged**: local should use live-frame (scrubbing mode); remote keeps frozen + time tooltip + Δ | [PlayerControlView](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/PlayerControlView.java); [TD Commons](https://www.tdcommons.org/dpubs_series/4776) |
| Dragging bar does not trigger media swipe | Required; also: custom slider must declare `setSystemGestureExclusionRects`; vertical motion during scrub (fine scrub) must not trigger dismiss | **Confirmed + extended** | [Android gesture nav](https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav) |
| Seeking while paused stays paused | "Scrub handlers never pause playback"—nor do they resume | **Confirmed** | [PlayerControlView](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/PlayerControlView.java) |
| Seeking after playback ends stays at new position | No sourced convention; reasonable; Replay must change back to Play | **Uncontested** (gap) | — |
| Dragging past ends → clamp | Standard SeekBar behavior; no source describes otherwise | **Confirmed** (unverified on YouTube/Netflix) | — |
| Tapping bar area when hidden only shows controls | Matches "first tap reveals, second tap acts" pattern; consider keeping a **passive** 2 dp progress line like YouTube portrait/TikTok for glancing at position | **Confirmed + optional** | [PhoneArena](https://www.phonearena.com/news/new-progress-bar-android-youtube-app_id144547); [iDownloadBlog](https://www.idownloadblog.com/2021/07/14/tiktok-fast-forward-backward-video-navigation-tutorial/) |
| No auto-hide while dragging | = Media3 `onScrubStart` removing the hide callback | **Confirmed** | [PlayerControlView](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/PlayerControlView.java) |
| Remote has buffer, local does not | Media3 draws a single buffered range; when duration ≤ 0 it draws full unplayed and ignores touch | **Confirmed** + unknown-duration state rule | [DefaultTimeBar](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java) |
| Landscape rotation support | Needs Fullscreen button (KWCAG 동작기반 작동), bar inset from rounded corners (YouTube 2025), placed above mandatory bottom gesture inset; both orientations must be fully operable (polarized sunglasses) | **Confirmed + constrained** | [uxkm.io](https://uxkm.io/accessibility/a11y/04-a11yCag/02-kwcag); [HONOR](https://www.honor.com/global/support/content/en-us00410310/) |
| Audit: 24 px seek touch target too small | 24 px is the 2.5.8 AA floor (slider counts as one target) but below Media3's 26 dp, below Google's 48 dp, far below Chen et al.'s 20–30 mm | **Confirmed**: 48 dp touch target | [Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html); [Google](https://support.google.com/accessibility/android/answer/7101858) |
| Audit: display 00:30 / 01:00 | Elapsed/total is the Android default, tolerates unknown duration; fixed mm:ss format prevents label width jitter | **Confirmed** | [Media3 Compose](https://developer.android.com/media/media3/ui/compose) |
| Audit: ±10 s | 10 s is the long-form standard; Google Photos chose 5 s for short personal clips; 10 s = 5–17% of a 1–3 minute clip | **Refined**: ±5 s for double-tap, buttons, and AT steps (cumulative); ±10 s only if alignment with other brand players is required | [Android Authority](https://www.androidauthority.com/google-photos-new-video-player-3579680/) |
| Audit: 48 dp hit area | Google 48 dp ≈ 9 mm; play/pause should be 56–64 dp; play/skip cluster center-to-center spacing ≥ 13 mm | **Confirmed + upgraded** | [Google](https://support.google.com/accessibility/android/answer/7101858); [KoreaScience](https://koreascience.kr/article/CFKO201423965829480.pdf) |
| Audit: no auto-hide when screen reader active | Derived from 2.2.1/2.4.7/2.4.11 + Able Player; Netflix also ties to OS timeout | **Confirmed** | [Able Player](https://cdn.jsdelivr.net/npm/ableplayer@5.0.0/README.md) |
| Audit: audio autoplay conflicts with KWCAG 1.4.2 | 자동 재생 금지 + WCAG 1.4.2 + Korean mobile Recommended ⑦ all align | **Confirmed**: muted autoplay with visible unmute button, or wait for Play | [uxkm.io](https://uxkm.io/accessibility/a11y/04-a11yCag/02-kwcag); [KoreaScience](https://koreascience.kr/article/CFKO201423965829480.pdf) |

### Proposed decision table: seek bar anatomy

Values below are proposals derived from Media3, M3, WCAG, and target-size research; **no numbers are codified in standards other than 48 dp / 24 px / 3:1 / 4.5:1 / 13 mm**. Units: dp (Android) ≈ pt (iOS).

| Component | Resting (controls visible) | On touch / drag | Notes |
|---|---|---|---|
| Touch target (hit band) | **48 dp** tall, full bar width | Keep 48 dp; fine-scrub zone starts ≥ 48 dp above bar | Separate token from visual height; meets 2.5.8, Google 48 dp, exceeds Media3 26 dp |
| Visual track | **4 dp**, rounded | **8 dp** (portrait) / 8–12 dp (landscape) | Between Media3 4 dp and M3 16 dp; never use 2 dp in any active state |
| Thumb | **16 dp** circle, 1.5 dp dark border | **24 dp**, 2 dp dark border, value indicator above | Thumb visible at rest (unlike iOS 16) so gloved users see drag affordance; dark border maintains 3:1 over both played and unplayed |
| Played | App Accent, 100% | Keep | Must be ≥ 3:1 against unplayed |
| Buffered (remote) | White **70%** | Keep | Secondary indicator, 3:1 not required; omitted for local |
| Unplayed | White **40%** over scrim (Media3 uses 20%) | Keep | 3:1 against the brightest composited scrim color, not average frame luminance |
| Scrim (landscape, floating) | Gradient 0 → **60%** black over 120 dp from bottom | Keep | Token `overlay/scrim-player-bottom`; verify against brightest frames (sky, white wall) |
| Panel (portrait) | Seek bar sits **inside the letterbox area below the 16:9 frame**, fixed dark background | — | Evidence frame stays unobstructed; 1.4.11 evaluated against fixed color; 5 s auto-hide still applies or leaves passive 2 dp line |
| Horizontal inset | **16 dp** portrait; landscape = safe area + **24 dp** | — | YouTube 2025 insets away from rounded corners; bar sits above mandatory bottom inset |
| Time label | "**00:35 / 02:10**", 14 sp minimum, tabular figures, on 4.5:1 chip/scrim; supports 130% font scale | Value indicator: target time + **Δ** ("+12 s") | Elapsed/total; unknown duration → "00:35 / --:--", full unplayed bar, touch disabled |
| Event marker | **4 dp** wide tick × 4 dp taller than track, distinct shape (triangle/diamond) + color; dims 50% once played | Subtle haptic when thumb crosses | Follows Media3 ad marker + M3 stop indicator pattern; placed at trigger moment (≈ 5 s pre-trigger), not 0:00 |
| G-sensor | Optional: 16 dp sparkline directly above track, landscape only | — | From BlackVue/desktop event-camera viewers |
| Preview | Remote: none | Remote: time tooltip + Δ; **Local: frame updates with thumb** (scrubbing mode) | Full filmstrip deferred to later phase (decode cost) |
| Fine scrub | — | Finger ≥ 48 dp above bar → **÷3** gain, "Fine scrub" hint + subtle haptic on entry/exit | Built into Media3; Android and iOS share one gesture |
| Cancel drag | — | Drag **> 24 dp** below bar or back to origin → "Release to cancel" + haptic; release = revert to prior position | WCAG 2.5.2; YouTube |
| Track ends | Clamp | Clamp + "bump" haptic at 0:00 and end | Finalized; haptic added |

### Proposed decision table: video surface gestures

| Gesture | Decision | Rationale | Twin button (mandatory) |
|---|---|---|---|
| Single tap | Toggle controls | Standard across all players | — |
| Double-tap left/right | **Yes**: ±5 s, cumulative, small ripple + "−5 s / +10 s" label, highlights skipped segment on bar (like YouTube 2026 test) | 1–3 minute clips; Google Photos 5 s; Disney+ proved gesture-only breaks with VoiceOver | ⟲5 / ⟳5 buttons at 56 dp flanking play/pause |
| Press-and-hold 2× | **Not in V1** | Little value for short clips; depends on OS touch-hold delay; Google Photos removed hold gestures; reserve long-press for future use (save frame) | If added: speed menu |
| Press-hold-slide (slide-to-seek) | **No** | Gallery family; conflicts with horizontal axis | Seek bar + ±5 s buttons |
| Horizontal swipe | **Switch media** (finalized); must not initiate inside the bar's 48 dp hit band | — | Prev/next clip buttons |
| Vertical swipe brightness/volume | **No** | Power-player family; easy to trigger accidentally with gloves; conflicts with swipe-down dismiss | Brightness: consider **visible Netflix-style slider** in landscape for outdoor use; volume = hardware keys + mute button |
| Swipe down | Dismiss player (optional, gallery family) | Telegram/YouTube/Photos | Back/Close button |

| Pinch | **Yes** (fit ↔ fill and zoom further, even when controls are hidden) | Reading fine details/plates—desktop event-camera viewers have zoom; YouTube/Netflix both support it | Fit/Fill button; zoom reset via two-finger double-tap or button |
| Two-finger double-tap | No | Nothing to skip | — |
| Lock mode | **Optional, low priority** | Low value for 1–3 minute clips; if implemented: two-step like Netflix, never block OS gestures | — |

### State rules

| State | Rule |
|---|---|
| Playing, no interaction | Hide controls after 5 s (or OS accessibility timeout if longer); keep passive 2 dp progress line (optional) |
| Paused | Do not auto-hide |
| Dragging / pointer hovering / AT focus / screen reader or switch active / user selected "keep controls visible" | Do not auto-hide |
| Controls hidden, tap anywhere (including bar area) | Show controls only |
| Controls visible, tap on bar | Seek to tapped position, commit immediately, preserve play/pause state |
| Dragging | Thumb + value indicator follow finger; remote: frozen frame, local: frame tracks thumb; commit on release; preserve play/pause state; do not switch media; release outside track or back at origin = cancel |
| Buffering (remote) | Centered spinner (no 3–50 Hz flicker), bar remains draggable if duration is known, "Loading" live region for AT |
| Unknown duration (remote) | Full unplayed bar, touch disabled, label "00:12 / --:--" |
| Ended | Centered Replay, controls visible; seeking away from end → Replay switches to Play; do not auto-advance to next clip without a visible autoplay toggle |
| Landscape rotation | Floating + scrim; bar inset from rounded corners and above mandatory bottom inset; Fullscreen button always present; respect rotation lock |
| Reduce Motion | Ripple/arc, thumb growth, fade → instant state change + haptic |
| AT | `slider` role, name "Playback position", value "35 seconds of 2 minutes 10 seconds", 5 s step; focus order: play/pause → seek → back 5 → forward 5 → time → markers → secondary |

### Open questions to finalize

| # | Question | Why it matters | Tentative recommendation |
|---|---|---|---|
| 1 | 5 s or 10 s step for double-tap/buttons/AT? | 10 s = up to 17% of clip; Google Photos chose 5 s for short clips | 5 s |
| 2 | Should the local player enable live-frame during drag (scrubbing mode)? | Locate impact moment/license plate without releasing | Yes for local; no for remote |
| 3 | Portrait: bar inside letterbox below frame or floating over frame? | Obstructing evidence area vs. consistency with landscape | Letterbox |
| 4 | Keep a passive 2 dp progress line when controls are hidden? | Glanceable position outdoors; non-touchable so no accidental seeks | Yes, portrait only |
| 5 | Autoplay: muted or wait for Play? Autoplay next clip? | KWCAG/WCAG 1.4.2; outdoor/vehicle audio has wind and engine noise | Muted autoplay + large unmute button; no auto-next |
| 6 | Which metadata drives event markers (G-sensor trigger, manual, parking)? Is the timestamp at ≈ 5 s pre-trigger? | Accurate marker placement is core value for an event-camera player | Confirm with firmware |
| 7 | Is frame stepping (±1 frame) needed in evidence-review mode? | Seek bar cannot reach 0.033 s | Yes, in "inspect" mode or while paused |
| 8 | Visible brightness slider in landscape (Netflix-style)? | Bright sunlight; no gesture conflict | Test with riders |
| 9 | Are thumbnail previews/filmstrips feasible over current firmware's Wi-Fi stream? | Determines remote preview behavior | Time tooltip only in V1 |
| 10 | Does pinch-zoom work when controls are hidden? How to reset zoom? | Conflicts with media-switching swipe while zoomed | When zoom > 1×, pan replaces media swipe; Fit button |
| 11 | Should auto-hide honor the OS accessibility timeout (like Netflix)? | 2.2.1 응답시간 조절 (Timing Adjustable) | Yes: max(5 s, OS timeout) |
| 12 | Is Lock mode in V1 scope? | Low value for short clips | No |
| 13 | Field testing in sunlight + gloves needed—who and when? | No published studies exist; all outdoor numbers are inferred | Before locking tokens |

---

## 8. Conclusion

What changes after this research is not the shape of the seek bar, but its **role**: on 1–3 minute clips, the bar is a coarse orientation tool (where am I in the clip?), while precision belongs to three other layers—discrete ±5 s buttons for gloved hands and screen readers, ÷3 fine scrubbing for bare fingers, and live-frame/frame-stepping for local files when inspecting evidence. Both YouTube (removing tap-to-seek, adding filmstrip and cancel haptics) and Netflix (±10 s buttons instead of dragging, Skip Intro instead of markers) reached the same conclusion via different paths, and Material 3 2024 shows that even design systems had to thicken sliders for contrast—the exact problem the App faces in sunlight.

Next-step implications: lock three independent tokens (48 dp touch target, 4 → 8 dp visual size, 60% scrim) instead of a single "seek bar height"; split the remote/local spec at one exact point (drag preview) rather than splitting the entire player; and schedule a sunlight + gloves field test, because every outdoor figure in this report—including 56–64 dp for play/pause and 60% scrim—is inferred from target-size studies and contrast criteria, with no published direct measurements.

---

## 9. Sources

**YouTube**
- [YouTube Help — Navigation tips (precise seeking, Release to cancel)](https://support.google.com/youtube/answer/12825599)
- [YouTube Help — Video chapters](https://support.google.com/youtube/answer/9884579)
- [YouTube Official Blog — New features Oct 2023 (2×, lock, thumbnails, haptic undo)](https://blog.youtube/news-and-events/youtube-new-features-2023/)
- [TD Commons #4776 — Fine scrubbing mode (YouTube-authored)](https://www.tdcommons.org/dpubs_series/4776)
- [Android Police Feb 2017 — Adjustable double-tap seek](https://www.androidpolice.com/2017/02/10/youtube-v12-05-adds-adjustable-seek-times-for-double-tap-to-seek-apk-download/)
- [Android Police Oct 2020 — Tap-to-seek removed](https://www.androidpolice.com/2020/10/19/youtube-no-longer-lets-you-tap-the-seek-bar-to-skip/)
- [9to5Google Oct 2020 — Tap-to-seek removed](https://9to5google.com/2020/10/20/youtube-mobile-removing-ability-to-tap-seek-bar-to-skip-in-videos/)
- [9to5Google Oct 2020 — Player redesign](https://9to5google.com/2020/10/26/youtube-player-redesign-android-ios/)
- [9to5Google Aug 2021 — Slide-to-seek](https://9to5google.com/2021/08/06/youtube-for-mobile-gains-new-drag-and-hold-gesture-for-video-scrubbing/)
- [Android Central Aug 2021 — New gestures](https://androidcentral.com/youtube-rolling-out-new-gestures-android-simplify-video-scrubbing)
- [Tubefilter Aug 2021 — Two-finger double-tap chapters](https://www.tubefilter.com/2021/08/10/users-navigate-youtube-chapters-two-fingered-double-tap/)
- [9to5Google May 2022 — Most replayed](https://9to5google.com/2022/05/18/youtube-most-replayed/)
- [TechCrunch Oct 2022 — Precise seeking, pinch-zoom](https://techcrunch.com/2022/10/24/youtube-rolls-out-new-design-with-pinch-to-zoom-on-ios-and-android-and-other-updates)
- [GSMArena Oct 2022](https://m.gsmarena.com/youtube_introduces_precise_seeking_pinch_to_zoom_and_other_improvements-news-56278.php)
- [9to5Google Jul 2023 — 2× gesture test](https://9to5google.com/2023/07/17/youtube-2x-gesture/)
- [Techlicious Oct 2023 — Lock screen](https://www.techlicious.com/tip/stop-accidentally-pausing-video-with-youtubes-new-lock-screen-feature)
- [PhoneArena 2023 — Progress bar colour test](https://www.phonearena.com/news/new-progress-bar-android-youtube-app_id144547)
- [PhoneArena — Red-to-pink gradient test](https://phonearena.com/news/youtube-tests-a-new-look-for-the-video-progress-bar-turning-pink_id161684)
- [9to5Google Jun 2024 — Jump ahead](https://9to5google.com/2024/06/27/youtube-premium-jump-ahead-shorts-pip/)
- [9to5Google Oct 2024 — New miniplayer](https://9to5google.com/2024/10/15/youtube-new-miniplayer/)
- [9to5Google Oct 14, 2025 — Player redesign](https://9to5google.com/2025/10/14/youtube-video-player-redesign/)
- [9to5Google Oct 23, 2025 — Redesign rollout](https://9to5google.com/2025/10/23/youtube-video-player-icon-redesign-rollout/)
- [Tom's Guide Oct 2025](https://www.tomsguide.com/entertainment/streaming/youtube-rolls-out-a-redesigned-video-player-and-people-arent-happy-heres-whats-different)
- [PPC Land — Redesign framing](https://ppc.land/youtube-unveils-redesigned-video-player-and-engagement-features/)
- [3DVF May 2026 — PiP free](https://3dvf.com/en/youtube-makes-pip-free-on-ios-and-android-music-videos-still-need-premium/)
- [Android Authority Aug 2026 — Double-tap seek UI test](https://androidauthority.com/youtube-android-new-seek-ui-test-3702141)
- [Android Authority Sep 2026 — Suggested videos blocking controls](https://androidauthority.com/youtube-suggested-watch-next-videos-blocking-playback-controls-3712487)
- [How-To Geek — 5 YouTube gestures](https://www.howtogeek.com/749519/5-youtube-gestures-you-should-be-using-on-android-and-iphone/)
- [How-To Geek — Skip 10 s in YouTube and other apps](https://www.howtogeek.com/667493/how-to-skip-back-and-forward-10-seconds-in-youtube-and-other-apps/)

**Netflix**
- [About Netflix — Origin of Skip Intro (Cameron Johnson, 2022)](http://about.netflix.com/en/news/looking-back-on-the-origin-of-skip-intro-five-years-later)
- [Netflix Help — Accessibility release notes](https://help.netflix.com/en/node/119359)
- [Netflix Help — Lock the screen](https://help.netflix.com/en/node/115018)
- [Netflix Help — Adjust brightness](https://help.netflix.com/en/node/114863)
- [Netflix Help — Playback speed](https://help.netflix.com/node/116584)
- [Netflix Help — Picture-in-picture](https://help.netflix.com/en/node/588724338955364)
- [TechRadar Nov 2018 — Easier playback controls](https://www.techradar.com/news/netflix-gets-easier-playback-controls-for-its-mobile-app)
- [9to5Mac Nov 2018 — iOS 11.12.0](https://9to5mac.com/2018/11/20/netflix-ios-11-12-0-update/)
- [PhoneArena 2018 — Android redesigned player](https://www.phonearena.com/news/Netflix-Android-redesigned-player-UI_id105341)
- [Filmstarts 2018](https://www.filmstarts.de/nachrichten/18519054.html)
- [MacTrast Jun 2018 — Double-tap, volume indicator](https://www.mactrast.com/2018/06/some-ios-users-reporting-new-netflix-app-features-new-volume-indicator-and-10-second-double-tap-controls/amp/)
- [Xataka Android Dec 2019 — Brightness slider](https://www.xatakandroid.com/aplicaciones-android/como-cambiar-brillo-netflix-modificar-brillo-telefono/amp)
- [9to5Google Apr 2020 — Screen lock](https://9to5google.com/2020/04/20/netflix-android-screen-lock-accidental-touches/)
- [TechRadar 2020 — Screen lock](https://www.techradar.com/news/netflix-adds-screen-lock-support-on-its-android-app)
- [9to5Google Jul 2020 — Playback speed](https://9to5google.com/2020/07/31/netflix-playback-speed-android-rollout/)
- [Technipages — Screen lock](https://www.technipages.com/how-to-use-screen-lock-in-netflix)
- [Nerdschalk — Lock controls](https://nerdschalk.com/how-to-lock-on-screen-controls-on-netflix-to-avoid-accidental-touches/)
- [Beebom — Netflix mobile tips](https://beebom.com/netflix-mobile-tips-and-tricks/amp/)
- [TechCrunch May 2025 — Vertical feed](https://techcrunch.com/2025/05/07/netflix-is-getting-into-short-videos-with-a-new-vertical-feed-for-mobile/)
- [Fast Company 2026 — Mobile redesign](https://www.fastcompany.com/91534522/netflix-goes-vertical-with-its-new-mobile-app)
- [Android Central 2026 — Clips](https://www.androidcentral.com/streaming-tv/netflix/clip-this-netflixs-new-mobile-design-is-all-about-short-videos-and-scrolling)

**Platforms & Design Systems**
- [Media3 DefaultTimeBar.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/DefaultTimeBar.java)
- [Media3 PlayerControlView.java](https://raw.githubusercontent.com/androidx/media/release/libraries/ui/src/main/java/androidx/media3/ui/PlayerControlView.java)
- [Media3 C.java](https://raw.githubusercontent.com/androidx/media/release/libraries/common/src/main/java/androidx/media3/common/C.java)
- [Media3 Compose UI](https://developer.android.com/media/media3/ui/compose)
- [Material 3 Slider.md (MDC-Android)](https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/Slider.md)
- [Compose Material3 SliderTokens.kt](https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SliderTokens.kt)
- [MDC legacy slider dimens.xml](https://raw.githubusercontent.com/material-components/material-components-android/master/lib/java/com/google/android/material/slider/res/values/dimens.xml)
- [Flutter — Updated Material 3 slider](https://docs.flutter.dev/release/breaking-changes/updated-material-3-slider)
- [Apple HIG — Sliders (JSON)](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sliders.json)
- [Apple HIG — Playing video (JSON)](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-video.json)
- [Apple HIG — Playing video (mirror)](https://developer-rno.apple.com/design/human-interface-guidelines/patterns/playing-video)
- [Apple AVKit — Standard UI sample](https://developer.apple.com/documentation/avkit/playing-video-content-in-a-standard-user-interface.md)
- [Apple Developer Forums — Scrubber time not exposed](https://developer.apple.com/forums/thread/788398)
- [9to5Mac Jun 2022 — iOS 16 video player](https://9to5mac.com/2022/06/23/ios-16-video-player/)
- [How-To Geek — iOS scrub speeds (legacy)](https://www.howtogeek.com/254608/how-to-scrub-through-audio-and-video-slowly-in-ios/)
- [apfelpatient — iOS 26 TV app](https://www.apfelpatient.com/generally/apple-redesigns-its-tv-app-whats-new-in-ios-26)
- [IBM Carbon — Slider style](https://carbondesignsystem.com/components/slider/style/)
- [Fluent 2 — Slider usage](https://fluent2.microsoft.design/components/web/react/core/slider/usage)
- [Android — Gesture navigation](https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav)
- [Android — Picture-in-picture](https://developer.android.com/develop/ui/views/picture-in-picture)

**Other Players & Patterns**
- [Android Authority Oct 2024 — Google Photos player teardown](https://www.androidauthority.com/google-photos-new-video-player-ui-features-3491336/)
- [Android Authority Jul 2025 — Google Photos player rollout](https://www.androidauthority.com/google-photos-new-video-player-3579680/)
- [iDownloadBlog 2021 — TikTok timeline](https://www.idownloadblog.com/2021/07/14/tiktok-fast-forward-backward-video-navigation-tutorial/)
- [immich PR #31641 — Apple Photos-style filmstrip](https://github.com/immich-app/immich/pull/31641)
- [rubensousa/previewseekbar](https://github.com/rubensousa/previewseekbar)
- [VLC wiki — Mobile Design Player](https://wiki.videolan.org/Mobile_Design_Player)
- [VLC Android issue #2297](https://code.videolan.org/videolan/vlc-android/-/issues/2297)
- [Android Police Dec 2020 — Files by Google gestures](https://www.androidpolice.com/2020/12/14/files-by-google-gets-mx-player-like-gestures-for-volume-and-brightness-control/)
- [Telegram blog Oct 2024](https://telegram.dog/blog/dynamic-video-quality-and-more)
- [SamMobile Nov 2023 — WhatsApp double-tap](https://www.sammobile.com/news/whatsapp-video-player-double-tap-skip-gesture/)
- [Technobezz — TikTok hold 2× not working](https://www.technobezz.com/how-to-fix-tiktok-hold-for-2x-speed-not-working)
- [Apple Community — iOS 18 Photos scrubber](https://discussions.apple.com/thread/255862455)
- [Plex forums — Lock screen on play](https://forums.plex.tv/t/android-lock-screen-on-play/232107)
- [AppleVis — Disney+ gesture area vs VoiceOver](https://www.applevis.com/comment/167095)
- [GhostUI (arXiv 2601.19258)](https://arxiv.org/pdf/2601.19258)
- [IGI Global — Scrubbing Wheel study](https://www.igi-global.com/article/a-convenient-interface-for-video-navigation-on-smartphones/158108)
- [Hürst & Hoet 2015 — Sliders versus storyboards](https://utrecht-main-test.atmire.com/items/3fe07f4c-670c-4b1f-b6f3-1fae4ca4deaf)

**Event & Vehicle Camera Players**
- [BlackVue Desktop Viewer Manual](https://manual.blackvue.com/docs/dr750x-2ch/playing-and-managing-videos/using-your-computer-windows-macos-dr750x-2ch/)
- Industry vehicle/action camera companion app & PC/Mac viewer benchmarks (event-marker timelines, G-sensor overlays, pinch-to-zoom)
- [BlackVue DR750X-2CH manual — Viewer](https://manual.blackvue.com/docs/dr750x-2ch/playing-and-managing-videos/using-your-computer-windows-macos-dr750x-2ch/)

**Accessibility & Outdoor Use**
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Understanding SC 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Understanding SC 2.5.7 Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- [Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [Accessible.org — Video player accessibility best practices](https://accessible.org/video-player-accessibility-best-practices/)
- [uxkm.io — KWCAG 2.2 summary](https://uxkm.io/accessibility/a11y/04-a11yCag/02-kwcag)
- [yozm.wishket — KWCAG 2.2](https://yozm.wishket.com/magazine/detail/1942)
- [KoreaScience — 모바일 애플리케이션 접근성 지침 (2014 paper)](https://koreascience.kr/article/CFKO201423965829480.pdf)
- [Android — Support TalkBack (RangeInfo, ACTION_SET_PROGRESS)](https://developer.android.com/training/tv/accessibility/talkback-support)
- [Deque — TalkBack gestures](https://dequeuniversity.com/screenreaders/talkback-shortcuts)
- [Android — Compose semantics](https://developer.android.com/jetpack/compose/accessibility/semantics)
- [Android — Make apps more accessible (48 dp)](https://developer.android.com/guide/topics/ui/accessibility/apps)
- [Google Accessibility Help — Touch target size](https://support.google.com/accessibility/android/answer/7101858)
- [Apple — UIAccessibilityTraits.adjustable](https://developer.apple.com/documentation/uikit/uiaccessibilitytraits/adjustable.md)
- [W3C Mobile A11y TF — Touch target size research summary](https://www.w3.org/WAI/GL/mobile-a11y-tf/wiki/Summary_of_Research_on_Touch/Pointer_Target_Size)
- [NN/g — Touch target size](https://www.nngroup.com/articles/touch-target-size/)
- [HONOR — Polarised sunglasses and screens](https://www.honor.com/global/support/content/en-us00410310/)
- [Able Player 5.0.0 README](https://cdn.jsdelivr.net/npm/ableplayer@5.0.0/README.md)
