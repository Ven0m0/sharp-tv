# Project Plan

## Objective

Build a standalone, ad-free YouTube browsing and playback web app for the Sharp AQUOS 4T-C50HM (TiVo OS 21.1368.78). It must run directly in the TV's built-in Browser and be navigable with the original remote.

The built-in Browser is the primary runtime. URL Loader is no longer a dependency: the TV can open arbitrary URLs, play video, and load `https://www.youtube.com/tv`.

## Non-goals

- No external HDMI streaming device.
- No phone-as-remote requirement.
- No account login or synchronization in the MVP.
- No subscriptions, comments, uploads, or recommendation ranking in the MVP.
- No DRM circumvention or attempts to access restricted/private content.
- No browser extensions, sideloaded native binaries, root access, or undocumented firmware modifications.
- No dependency on URL Loader or its developer PIN.

## Known environment

| Item | Value |
|---|---|
| TV | Sharp AQUOS 4T-C50HM |
| OS | TiVo OS 21.1368.78 |
| Launch path | Built-in Browser; enter hosted HTTPS URL |
| Browser | Embedded browser; engine/version not yet measured |
| Input | Original TV remote |
| Arbitrary URLs | Confirmed working |
| Video playback | Confirmed working |
| YouTube TV | `https://www.youtube.com/tv` loads |
| URL Loader | Available, but developer PIN unavailable; not required |

## Milestones

### M0 — Browser capability discovery

- [ ] Open a project-owned diagnostic page over HTTPS.
- [ ] Record browser user agent, viewport dimensions, and device pixel ratio.
- [ ] Verify JavaScript syntax/features used by the app.
- [ ] Verify `fetch`, JSON, local storage, and page reload.
- [ ] Record remote `keydown`/`keyup` values for arrows, OK, Back, Play/Pause, and other available keys.
- [ ] Verify focus behavior and whether browser Back exits the page or navigates history.
- [ ] Probe `canPlayType`, `MediaSource`, fullscreen APIs, and media events.
- [ ] Confirm the app origin and provider API are reachable over HTTPS.

**Exit criteria:** The diagnostic page runs reliably in the built-in Browser, and the required input and media capabilities are documented.

### M1 — Playback feasibility spike

- [ ] Test a known public, non-DRM MP4/H.264 + AAC sample using a custom page.
- [ ] Test progressive MP4 playback, pause/resume, seeking, and error handling.
- [ ] Record actual `canPlayType` results and playback events.
- [ ] Test fullscreen only if supported and useful.
- [ ] Test MSE/HLS/DASH only if the corresponding APIs are present.
- [ ] Measure startup time, buffering, seek reliability, and playback stability.
- [ ] Verify direct media-host requests, CORS, redirects, and TLS behavior.

**Exit criteria:** At least one reliable custom-page playback path works on the TV. The successful YouTube TV page is not treated as proof that arbitrary provider streams will work.

### M2 — Provider integration

- [ ] Define a provider interface independent of any one service.
- [ ] Start with an Invidious-compatible API adapter.
- [ ] Keep the instance URL configurable.
- [ ] Fetch search results, video metadata, thumbnails, and available stream formats.
- [ ] Select a stream based on measured TV codec/container support.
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
- [ ] Verify reload, browser restart, and repeat launch behavior.
- [ ] Document a practical way to reopen the app URL.

**Exit criteria:** No critical navigation or playback failures in the test matrix.

### M5 — Deployment

- [ ] Host the static app over HTTPS.
- [ ] Configure the provider endpoint without rebuilding the app.
- [ ] Verify certificate chain and TLS compatibility on the TV.
- [ ] Open the production URL directly in the built-in Browser.
- [ ] Document update and rollback procedure.

**Exit criteria:** The deployed app opens consistently in the TV Browser and is usable with the original remote.

## MVP acceptance criteria

1. Opens on the Sharp TV directly in the built-in Browser.
2. All primary navigation works using the original remote.
3. User can search YouTube content through the selected provider.
4. User can select a result and play it without the official YouTube embedded player.
5. Playback supports pause, resume, seek, and exit.
6. The app does not intentionally insert ads; provider and stream behavior must still be verified.
7. No external HDMI device or companion device is required.
8. No URL Loader PIN is required.
9. Errors are visible and recoverable rather than leaving a blank or frozen screen.

## Immediate next actions

1. Build a minimal HTTPS browser diagnostic page.
2. Open it directly in the TV Browser.
3. Record browser identity, remote key events, storage/fetch support, and custom-page media capabilities.
4. Test a known non-DRM MP4 sample using a plain `<video>` element.
5. Choose the provider and playback strategy only after those results are known.

## Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Embedded browser is old or restricted | UI/API incompatibility | Feature-detect and keep implementation conservative |
| Remote key events differ | Navigation unreliable | Build an on-device key-event diagnostic page |
| YouTube TV works but custom streams fail | Provider playback may be impossible through the first approach | Test custom HTML5 video independently |
| Provider instances are unstable | Search/playback outages | Configurable provider adapter and instance health checks |
| Stream formats unsupported | Playback fails | Probe codecs and select compatible progressive formats |
| CORS/TLS restrictions | API or stream requests fail | Test early; add a small backend proxy only if required |
| Browser state is not persistent | App URL must be re-entered | Determine startup/history behavior and document the shortest relaunch path |

## Definition of done

The MVP acceptance criteria pass on the actual Sharp TV, using its built-in Browser and original remote, with no external HDMI hardware and no developer PIN.
