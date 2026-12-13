# TiVo YouTube

A remote-first, ad-free YouTube browsing and playback prototype for the Sharp AQUOS 4T-C50HM running TiVo OS 21.1368.78.

The target is the TV itself: the application is a hosted HTML5 web app launched through the built-in URL Loader. No HDMI stick, external box, or replacement remote is part of the design.

## Status

Planning only. URL Loader is available but currently requires a developer PIN. The PIN must be obtained through TiVo/Xperi developer support; it is not assumed to be a parental-control PIN or a universal default. On-device implementation and testing are blocked until authorized URL Loader access is granted.

## Constraints

- Target: Sharp AQUOS 4T-C50HM, TiVo OS 21.1368.78.
- Input: original TV remote only.
- Runtime: embedded TV browser; exact version and capabilities must be measured on-device.
- No external HDMI hardware.
- No mandatory account, telemetry, analytics, or bundled UI framework.
- Start with vanilla HTML, CSS, and JavaScript.
- Do not depend on the official YouTube embedded player.
- Use a replaceable provider adapter. Public Invidious instances are experimental dependencies, not guaranteed infrastructure.

## Documents

- [PLAN.md](PLAN.md) — milestones, tasks, acceptance criteria, blockers.
- [ARCHITECTURE.md](ARCHITECTURE.md) — components and data flow.
- [TEST_PLAN.md](TEST_PLAN.md) — browser, remote, playback, and resilience tests.
- [DECISIONS.md](DECISIONS.md) — constraints and decisions.

## Initial implementation approach

No build tooling is required for the first prototype. The initial client should be static HTML/CSS/JS served over HTTPS. Keep compatibility conservative until the target browser has been measured.

Do not put credentials in the client. Add a backend proxy only if on-device tests demonstrate a need for CORS mediation, provider failover, or stream resolution. Any proxy must restrict upstream hosts and must not become an open proxy.
