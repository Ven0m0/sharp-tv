# Architecture

## Runtime and launch

```text
TV remote
   |
   v
TiVo OS built-in Browser
   |
   | opens hosted HTTPS URL
   v
Static HTML/CSS/JS application
   |
   +--> UI state + spatial navigation
   |
   +--> Provider adapter ----> YouTube-compatible API
   |
   +--> HTMLVideoElement <---- selected media stream URL
```

The built-in Browser is confirmed to open arbitrary URLs and play video. `https://www.youtube.com/tv` also loads. The app should therefore be hosted as a normal HTTPS website and opened directly in the Browser. URL Loader and its developer PIN are not required.

A successful YouTube TV page does not guarantee that arbitrary custom-page streams, APIs, codecs, or remote events work. Validate those separately.

An optional backend may be introduced if the TV browser cannot call the provider API or media host directly. It is not part of the initial design.

## Client modules

| Module | Responsibility |
|---|---|
| `app` | Startup, view state, lifecycle |
| `input` | Remote key normalization and focus movement |
| `focus` | Focus graph, directional navigation, restoration |
| `search` | Search input and result state |
| `provider` | Provider interface and selection |
| `providers/invidious` | Invidious API mapping |
| `player` | HTML video lifecycle, playback controls, errors |
| `settings` | Provider URL and basic preferences |

Keep modules small and dependency-free. Do not introduce a framework before the target browser has been tested.

## Provider contract

The UI must not consume provider-specific response objects directly. Normalize responses into internal records.

```js
{
  id: "provider-video-id",
  title: "Video title",
  author: "Channel name",
  durationSeconds: 0,
  thumbnailUrl: "https://...",
  description: ""
}
```

A playback result should be normalized separately:

```js
{
  url: "https://...",
  mimeType: "video/mp4",
  qualityLabel: "720p",
  width: 1280,
  height: 720,
  isAdaptive: false
}
```

These are illustrative internal shapes, not guarantees about provider output. Validate all provider data before use.

## API strategy

Initial candidate: an Invidious-compatible API.

Likely operations:
- Search: `/api/v1/search?q=...`
- Video details and stream metadata: `/api/v1/videos/{id}`

Verify exact response fields and endpoint behavior against the selected instance. Public instances can be rate-limited, unavailable, or modified. Keep the base URL configurable and avoid baking instance-specific assumptions into UI code.

Do not assume every returned stream is compatible with the TV. Filter candidates using capabilities measured during browser tests. Prefer progressive MP4 where it works reliably. Use adaptive formats only after verifying the required browser APIs and playback path.

## Playback

Use the native HTML `<video>` element as the first implementation path. This minimizes code and avoids shipping a player framework without evidence it is needed.

At startup, record:
- `navigator.userAgent`
- `HTMLVideoElement.prototype.canPlayType` results for tested MIME types
- presence of `MediaSource`
- presence of `requestFullscreen` or vendor-specific fullscreen methods
- media error codes and playback events during tests

Do not infer codec support from the browser's Chromium lineage or from YouTube TV playback alone. The TV's hardware decoder, firmware, and media pipeline determine practical support.

## Remote navigation

Treat the original remote as the primary input device. Normalize available key events into logical actions:

| Logical action | Candidate keys |
|---|---|
| Up / Down / Left / Right | Arrow keys |
| Select | Enter / OK |
| Back | Escape / Backspace / browser-specific Back |
| Play/Pause | MediaPlayPause / Space, if delivered |
| Seek | Left/Right while player controls are active |

Capture exact key values on the TV. Do not assume the browser exposes every remote button or that Back is delivered to the page.

Use a predictable focus model:
- Every interactive element has a stable focus identity.
- Directional navigation has explicit neighbors where DOM order is insufficient.
- Focus is always visibly indicated.
- Opening a view records the prior focus target.
- Closing a view restores focus to the previous target.
- No required action depends on hover.

## Hosting

Host the static app on an HTTPS origin. A static host is sufficient for the first version. Keep environment-specific configuration in a small runtime config file or settings view.

The user opens the production URL directly in the built-in Browser. Determine whether bookmarks, start-page shortcuts, or browser history provide a convenient relaunch path; do not assume any of these features exist.

Only add a backend when a verified requirement demands it, such as CORS mediation, provider failover, or URL resolution. If added, use strict upstream allowlisting, request timeouts, response-size limits, and no open-proxy behavior.

## Privacy and security

- No telemetry or analytics in the MVP.
- No credentials or API secrets in client-side code.
- Restrict outbound requests to configured provider and media origins where feasible.
- Treat titles, descriptions, thumbnails, and URLs from providers as untrusted data.
- Render text with `textContent`; do not inject provider HTML.
- Validate URLs and allow only expected HTTPS media origins.
- Avoid storing watch history unless explicitly added later.
