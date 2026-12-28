# Test Plan

## Device under test

Sharp AQUOS 4T-C50HM, TiVo OS 21.1368.78, original remote, built-in Browser. Record firmware/browser details and network conditions for every test run.

## Known baseline

- [x] Built-in Browser opens arbitrary URLs.
- [x] Browser plays video.
- [x] `https://www.youtube.com/tv` loads.
- [ ] Custom project page tested.
- [ ] Custom-page remote input tested.
- [ ] Custom-page media formats tested.

The YouTube TV result is a baseline only. It does not prove that a custom HTML5 page can access the same codecs, media pipeline, APIs, or key events.

## A. Runtime discovery

Open a project-owned HTTPS diagnostic page directly in the built-in Browser.

- [ ] Page reports the browser user agent.
- [ ] Viewport and device pixel ratio are recorded.
- [ ] JavaScript executes without syntax errors.
- [ ] Required language features are supported.
- [ ] `fetch` succeeds against the test origin.
- [ ] JSON parsing and local storage work.
- [ ] CSS layout and focus indicators render correctly.
- [ ] Page reload works.
- [ ] Browser restart and manual URL relaunch work.
- [ ] Browser history/bookmark/start-page behavior is documented if available.

## B. Remote input

Create a diagnostic page that displays `keydown`, `keyup`, `key`, `code`, `which`, and repeat state.

- [ ] Up, Down, Left, Right.
- [ ] OK/Enter.
- [ ] Back/Exit.
- [ ] Play/Pause.
- [ ] Rewind/Fast-forward.
- [ ] Numeric keys, if available.
- [ ] Key repeat behavior.
- [ ] Focus remains visible after navigation.
- [ ] No key causes unintended browser navigation or page exit.
- [ ] Back behavior is understood when the page has and has not changed history.

## C. Media capability

Use legally distributable, non-DRM test media. Do not use YouTube as the first codec test; isolate browser playback from provider behavior.

- [ ] `canPlayType` results recorded for MP4/H.264/AAC.
- [ ] Test sample starts and plays to completion in a custom page.
- [ ] Pause and resume.
- [ ] Seek forward and backward.
- [ ] Repeated seeks do not hang playback.
- [ ] Fullscreen entry and exit, if supported.
- [ ] Audio output and A/V synchronization.
- [ ] Playback survives a temporary network slowdown.
- [ ] Unsupported format produces a recoverable error.
- [ ] Test MSE/HLS/DASH only if APIs are present.

## D. Provider/API

- [ ] Configured instance responds over HTTPS.
- [ ] Search query encoding works.
- [ ] Empty result set is handled.
- [ ] Malformed API response is rejected safely.
- [ ] Timeout and rate-limit errors are displayed.
- [ ] Video metadata is normalized correctly.
- [ ] Candidate stream URLs are filtered by measured capabilities.
- [ ] Provider outage can be recovered from by changing the configured instance.
- [ ] CORS, redirects, and TLS behavior are verified from the TV.

## E. User journey

- [ ] App opens at the home/search view from a manually entered or bookmarked URL.
- [ ] Search can be completed with the remote.
- [ ] Result cards can be navigated and selected.
- [ ] Video details can be opened.
- [ ] Playback can be started.
- [ ] Player controls can be shown and operated.
- [ ] Back exits playback and restores prior focus without unexpectedly leaving the app.
- [ ] A failed video can be exited without restarting the app.

## F. Reliability and privacy

- [ ] No third-party ad or analytics scripts are loaded by the app.
- [ ] No unexpected network origins are contacted.
- [ ] Rapid navigation does not create stale focus or request races.
- [ ] Repeated playback does not accumulate media elements or listeners.
- [ ] Long playback does not freeze the UI.
- [ ] Offline and reconnect behavior is understandable.
- [ ] Browser restart and repeat launch work.

## Test evidence

For each failure, capture the test page output, browser user agent, event log, media error code, request URL (redact tokens), and exact reproduction steps.

## Results

Fill from the photo of `https://ven0m0.github.io/sharp-tv/diag/` run on the TV (date, network, UA recorded below).

| Area | Result |
| --- | --- |
| User agent / viewport | |
| Language and API probes (lang, api, css) | |
| Remote keys (key/code/kc per button, Back, Enter, media keys) | |
| Back with and without pushState history | |
| Focus ring visible, arrow navigation | |
| Codec support (cap lines) | |
| MP4 H.264 play / first-play ms / seek ms | |
| WebM VP9 play / first-play ms / seek ms | |
| Fullscreen | |
| Provider probe (status, ms) | |
