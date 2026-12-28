# TiVo YouTube

A remote-first YouTube browsing and playback web app for the Sharp AQUOS 4T-C50HM running TiVo OS 21.1368.78.

The app runs directly in the TV's built-in Browser. The browser has been confirmed to open arbitrary URLs, play video, and load `https://www.youtube.com/tv`. URL Loader and its developer PIN are not required for the current approach.

## Current status

The built-in Browser is a viable launch path. A hosted web app has not yet been implemented or tested. YouTube TV loading successfully establishes basic browser and video functionality, but does not prove that custom pages support every required API, codec, remote key event, or playback format.

## Diagnostic page

`https://ven0m0.github.io/sharp-tv/diag/` (source in `diag/`, plain ES5, served by GitHub Pages from `main`). Open it in the TV Browser, press each remote key, run Load MP4 and Load WebM (seek with -10 s / +10 s), press Probe provider (`?inv=host` overrides the Invidious host), then photograph the Summary panel and key log. Record results in the Results table of [TEST_PLAN.md](TEST_PLAN.md).

## Device and constraints

- TV: Sharp AQUOS 4T-C50HM.
- OS: TiVo OS 21.1368.78.
- Runtime: built-in Browser.
- Launch: enter the hosted app's HTTPS URL in the Browser.
- Input: original TV remote.
- No external HDMI hardware or companion-device requirement.
- No URL Loader PIN dependency.
- No root, firmware modification, sideloaded binaries, or undocumented security bypasses.
- Vanilla HTML, CSS, and JavaScript first; no framework or build system until needed.
- Do not use the official YouTube embedded player as the primary playback path.
- No analytics, telemetry, or ad SDKs in the app.

## Confirmed on the TV

- Browser opens arbitrary URLs.
- Browser can play video.
- `https://www.youtube.com/tv` loads.

## Still unverified

- Browser user agent and engine version.
- JavaScript, Fetch, local storage, and modern syntax support.
- Exact remote key events and Back behavior.
- Custom-page HTML5 video codec/container support.
- MSE, HLS, DASH, fullscreen, and seeking behavior for custom pages.
- Persistence of browser state and convenient relaunch behavior.

## Documents

- [PLAN.md](PLAN.md) — milestones, tasks, acceptance criteria.
- [ARCHITECTURE.md](ARCHITECTURE.md) — components and data flow.
- [TEST_PLAN.md](TEST_PLAN.md) — browser, remote, playback, and resilience tests.
- [DECISIONS.md](DECISIONS.md) — constraints and decisions.

## Initial implementation

Host a static app over HTTPS and open its URL directly in the TV Browser. Start with a small diagnostic page before building the full interface. Keep the implementation compatible with the browser's measured capabilities.

Do not put credentials or API secrets in client code. Add a backend only if testing demonstrates a need for CORS mediation, provider failover, or stream resolution. Any proxy must restrict upstream hosts and must not become an open proxy.
