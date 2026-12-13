# Test Plan

## Device under test

Sharp AQUOS 4T-C50HM, TiVo OS 21.1368.78, original remote, built-in URL Loader. Record firmware/browser details and network conditions for every test run.

## A. Runtime discovery

- [ ] URL Loader can open the test HTTPS URL.
- [ ] Page reports the browser user agent.
- [ ] Viewport and device pixel ratio are recorded.
- [ ] JavaScript executes without syntax errors.
- [ ] `fetch` succeeds against the test origin.
- [ ] JSON parsing and local storage work.
- [ ] CSS layout and focus indicators render correctly.
- [ ] Page reload and URL Loader relaunch work.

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

## C. Media capability

- [ ] `canPlayType` results recorded for MP4/H.264/AAC.
- [ ] Test sample starts and plays to completion.
- [ ] Pause and resume.
- [ ] Seek forward and backward.
- [ ] Repeated seeks do not hang playback.
- [ ] Fullscreen entry and exit.
- [ ] Audio output and A/V synchronization.
- [ ] Playback survives a temporary network slowdown.
- [ ] Unsupported format produces a recoverable error.
- [ ] Test MSE/HLS/DASH only if APIs are present.

Use legally distributable, non-DRM test media. Do not use a YouTube video as the first codec test; isolate browser playback from provider behavior.

## D. Provider/API

- [ ] Configured instance responds over HTTPS.
- [ ] Search query encoding works.
- [ ] Empty result set is handled.
- [ ] Malformed API response is rejected safely.
- [ ] Timeout and rate-limit errors are displayed.
- [ ] Video metadata is normalized correctly.
- [ ] Candidate stream URLs are filtered by measured capabilities.
- [ ] Provider outage can be recovered from by changing the configured instance.

## E. User journey

- [ ] App opens at the home/search view.
- [ ] Search can be completed with the remote.
- [ ] Result cards can be navigated and selected.
- [ ] Video details can be opened.
- [ ] Playback can be started.
- [ ] Player controls can be shown and operated.
- [ ] Back exits playback and restores prior focus.
- [ ] A failed video can be exited without restarting the app.

## F. Reliability and privacy

- [ ] No third-party ad or analytics scripts are loaded by the app.
- [ ] No unexpected network origins are contacted.
- [ ] Rapid navigation does not create stale focus or request races.
- [ ] Repeated playback does not accumulate media elements or listeners.
- [ ] Long playback does not freeze the UI.
- [ ] Offline and reconnect behavior is understandable.
- [ ] TV restart and URL Loader relaunch work.

## Test evidence

For each failure, capture the test page output, browser user agent, event log, media error code, request URL (redact tokens), and exact reproduction steps.
