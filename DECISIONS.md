# Decisions and Constraints

## D-001: Built-in Browser as application runtime

**Status:** Accepted.

The app will be hosted as an HTTPS web app and opened directly in the Sharp TV's built-in Browser. The user confirmed that the Browser opens arbitrary URLs, plays video, and loads `https://www.youtube.com/tv`. This avoids dependence on URL Loader and its developer PIN.

Custom-page JavaScript, remote input, and provider-stream playback still require direct testing.

## D-002: URL Loader is not required

**Status:** Accepted.

The manufacturer will not provide the URL Loader developer PIN. The project will not depend on obtaining it. No PIN guessing, security bypass, firmware modification, or undocumented exploit is part of the plan.

## D-003: Vanilla client first

**Status:** Accepted.

Start with plain HTML, CSS, and JavaScript. The target embedded browser is not yet identified precisely, so a framework or build pipeline would add compatibility variables without a demonstrated benefit.

## D-004: Native HTML video first

**Status:** Proposed; requires custom-page validation.

Use the built-in `<video>` element before considering Shaka Player or another playback library. The Browser can play video, but the exact codecs and formats available to a custom page must be measured. Only add an adaptive-streaming library if the TV's actual media APIs and selected provider's formats require it.

## D-005: Provider adapter

**Status:** Accepted.

Keep the UI independent from Invidious-specific response formats. Start with an Invidious-compatible adapter, but allow another compatible provider to be added without rewriting the UI.

## D-006: No YouTube embedded player

**Status:** Accepted.

The objective is an ad-free viewing interface, so the official embedded player is not the primary playback path. The fact that `https://www.youtube.com/tv` loads is useful browser validation, not the intended application architecture.

Playback feasibility depends on stream format, browser support, provider availability, and network behavior.

## D-007: No external device

**Status:** Accepted.

Do not propose Chromecast, Fire TV, Android TV boxes, HDMI sticks, or other external playback hardware as the solution.

## D-008: No firmware modification

**Status:** Accepted.

Do not rely on root access, firmware patching, undocumented developer menus, or bypassing the URL Loader PIN. The built-in Browser is the supported launch path for this project.
