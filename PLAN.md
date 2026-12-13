# Project Plan

## Objective

Build a standalone, ad-free YouTube browsing and playback application for the Sharp AQUOS 4T-C50HM (TiVo OS 21.1368.78). It must run on the television through its built-in URL Loader and be fully navigable with the original remote.

The application is a separate web app. It does not modify or replace the firmware's built-in YouTube app.

## Non-goals

- No external HDMI streaming device.
- No phone-as-remote requirement.
- No account login or synchronization in the MVP.
- No subscriptions, comments, uploads, or recommendations ranking in the MVP.
- No DRM circumvention or attempts to access restricted/private content.
- No browser extensions, sideloaded native binaries, root access, or undocumented firmware modifications.

## Known environment

| Item | Value |
|---|---|
| TV | Sharp AQUOS 4T-C50HM |
| OS | TiVo OS 21.1368.78 |
| Launch path | Built-in URL Loader |
| Browser | Embedded Chromium/Vewd-derived runtime; exact version/features unverified |
| Input | Original TV remote |
| Developer access | URL Loader PIN required; currently unavailable |

## Milestones

### M0 — Unlock and identify the runtime

- [ ] Obtain the URL Loader developer PIN from Xperi/TiVo developer support.
- [ ] Confirm whether access is device-specific, account-specific, or otherwise restricted.
- [ ] Launch a minimal HTTPS test page through URL Loader.
- [ ] Record browser user agent, viewport dimensions, device pixel ratio, and available media capabilities.
- [ ] Verify `fetch`, JSON, local storage, keyboard events, focus behavior, and HTML5 video.
- [ ] Verify the TV can reach the hosting origin and provider API.

**Exit criteria:** A hosted test page opens reliably, remote key events are observable, and basic video capability is measured.

### M1 — Playback feasibility spike

- [ ] Test a known public, non-DRM MP4/H.264 + AAC sample.
- [ ] Test supported video MIME types and codecs using `canPlayType`.
- [ ] Test progressive MP4 playback, seeking, pause/resume, and fullscreen behavior.
- [ ] Test HLS/DASH only if the device exposes the required Media Source Extensions support.
- [ ] Measure startup time, buffering, seek reliability, and playback stability.
- [ ] Verify whether direct provider stream URLs work from the TV browser, including CORS and TLS behavior.

**Exit criteria:** At least one reliable playback path works on the TV without the official YouTube embed/player.

### M2 — Provider integration

- [ ] Implement a provider interface independent of any one service.
- [ ] Start with an Invidious-compatible API adapter.
- [ ] Configure the instance URL outside application logic.
- [ ] Fetch search results, video metadata, thumbnails, and available stream formats.
- [ ] Select a compatible stream based on measured TV codec/container support.
- [ ] Handle provider errors, rate limits, unavailable instances, and unavailable videos.
- [ ] Avoid scraping YouTube pages directly in the TV client.
- [ ] Do not hard-code a public instance as a permanent dependency.

**Exit criteria:** Search and metadata work through the adapter, and selected streams play on the target device.

### M3 — TV interface

- [ ] Build a 10-foot interface designed for a television screen.
- [ ] Implement deterministic directional navigation and visible focus.
- [ ] Support remote Up/Down/Left/Right, OK/Enter, Back/Escape, and Play/Pause where exposed by the runtime.
- [ ] Add search with an on-screen keyboard usable by the remote.
- [ ] Add search results, video details, and a dedicated player view.
- [ ] Keep focus restoration predictable when entering and leaving the player.
- [ ] Add loading, empty, offline, and playback-error states.
- [ ] Ensure all controls are reachable without a pointer or touch input.

**Exit criteria:** The core user journey can be completed using only the original remote.

### M4 — Reliability and polish

- [ ] Test long playback sessions and repeated video changes.
- [ ] Test provider outage and instance switching.
- [ ] Test slow network conditions and interrupted connections.
- [ ] Ensure the UI remains responsive while requests are pending.
- [ ] Keep memory use low; release media resources when leaving playback.
- [ ] Verify no analytics, ad SDKs, or unrelated third-party requests are loaded.
- [ ] Validate behavior after TV restart and URL Loader relaunch.

**Exit criteria:** No critical navigation or playback failures in the test matrix.

### M5 — Deployment

- [ ] Host the static app over HTTPS.
- [ ] Configure the provider endpoint without rebuilding the app.
- [ ] Verify certificate chain and TLS compatibility on the TV.
- [ ] Launch the production URL through URL Loader.
- [ ] Document update and rollback procedure.

**Exit criteria:** The deployed app launches consistently from URL Loader and is usable with the TV remote.

## MVP acceptance criteria

1. Opens on the Sharp TV through URL Loader.
2. All primary navigation works using the original remote.
3. User can search YouTube content through the selected provider.
4. User can select a result and play it without the official YouTube embed/player.
5. Playback supports pause, resume, seek, and exit.
6. The app does not intentionally insert ads; provider and stream behavior must still be verified.
7. No external HDMI device or companion device is required.
8. Errors are visible and recoverable rather than leaving a blank or frozen screen.

## Immediate next actions

1. Resolve the URL Loader PIN request.
2. Once access is available, deploy a minimal capability-test page before implementing the full UI.
3. Record the TV browser's actual media and remote-input capabilities.
4. Choose the playback strategy only after device testing; do not assume HLS, DASH, MSE, or a specific codec is supported.

## Risks

| Risk | Impact | Mitigation |
|---|---|---|
| PIN not granted | Blocks on-device work | Ask Xperi for developer access or an approved alternative test route |
| Embedded browser is old/restricted | UI or API incompatibility | Feature-detect and keep implementation conservative |
| Provider instances are unstable | Search/playback outages | Configurable provider adapter and instance health checks |
| Stream formats unsupported | Playback fails | Probe codecs and select compatible progressive formats |
| CORS/TLS restrictions | API or stream requests fail | Test early; add a small backend proxy only if required |
| Remote key events differ | Navigation unreliable | Build an on-device key-event diagnostic page |
| Public provider changes API | Integration breaks | Isolate provider-specific code and add contract tests |

## Definition of done

The MVP acceptance criteria pass on the actual Sharp TV, using its own remote and URL Loader, with no external HDMI hardware.
