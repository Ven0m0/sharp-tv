# Decisions and Constraints

## D-001: Web app launched through URL Loader

**Status:** Proposed; blocked on developer PIN.

The application will be hosted as an HTTPS web app and launched through the TV's built-in URL Loader. This avoids external HDMI hardware and preserves use of the original remote.

## D-002: Vanilla client first

**Status:** Accepted.

Start with plain HTML, CSS, and JavaScript. The target embedded browser is not yet identified precisely, so a framework or build pipeline would add compatibility variables without a demonstrated benefit.

## D-003: Native HTML video first

**Status:** Proposed; requires M1 validation.

Use the built-in `<video>` element before considering Shaka Player or another playback library. Only add an adaptive-streaming library if the TV's actual media APIs and the selected provider's formats require it.

## D-004: Provider adapter

**Status:** Accepted.

Keep the UI independent from Invidious-specific response formats. Start with an Invidious-compatible adapter, but allow another compatible provider to be added without rewriting the UI.

## D-005: No YouTube embedded player

**Status:** Accepted.

The objective is an ad-free viewing interface, so the official embedded player is not the primary playback path. Playback feasibility depends on stream format, browser support, provider availability, and network behavior.

## D-006: No external device

**Status:** Accepted.

Do not propose Chromecast, Fire TV, Android TV boxes, HDMI sticks, or other external playback hardware as the solution.

## D-007: No firmware modification

**Status:** Accepted.

Do not rely on root access, firmware patching, undocumented developer menus, or bypassing the URL Loader PIN. Obtain authorized developer access.
