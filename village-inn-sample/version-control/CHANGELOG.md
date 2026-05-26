---
title: Village Inn Version Control
project: village-inn-sample
current_version: v2.3
tags:
  - version-control
  - village-inn
---

# Village Inn Version Control

Versioning uses `0.1` increments per meaningful change or daily change.

## Versions

| Version | Date | Summary |
|---|---:|---|
| [[v1.0]] | 2026-05-16 | Initial static one-page sample site for The Village Inn. |
| [[v1.1]] | 2026-05-16 | Converted static site to a Node.js app runnable through npm. |
| [[v1.2]] | 2026-05-16 | Redesigned UI using UI/UX Pro Max guidance. |
| [[v1.3]] | 2026-05-16 | Fixed scroll behavior in the in-app browser. |
| [[v1.4]] | 2026-05-16 | Expanded into multi-page structure with light animation. |
| [[v1.5]] | 2026-05-16 | Added always-accessible top page bar and confirmed logo-to-home behavior. |
| [[v1.6]] | 2026-05-17 | Restyled the homepage toward the village-inn.co.uk reference with top strip, promo tiles, editorial blocks, and richer animations. |
| [[v1.7]] | 2026-05-17 | Turned the homepage feature tabs into full-card links, removed off-centre see buttons, and added local image assets for drinks, music, garden, visit, and background sections. |
| [[v1.8]] | 2026-05-17 | Reworked the primary navigation back into a one-page scrolling experience with scroll-spy active states. |
| [[v1.9]] | 2026-05-17 | Fixed sluggish scrolling by removing the scroll hijack and replacing long native smooth jumps with a faster section-scroll animation. |
| [[v2.0]] | 2026-05-17 | Added LAN npm start support and verified the homepage under iPhone and Android mobile emulation. |
| [[v2.1]] | 2026-05-17 | Rewrote customer-facing copy to remove internal research/source wording and make the site clearer for The Village Inn. |
| [[v2.2]] | 2026-05-17 | Removed garden copy, updated Maps links to open in a new tab, and moved the drinks image to the top of the drinks section. |
| [[v2.3]] | 2026-05-17 | Added real Village Inn Google Maps imagery for the homepage building hero and live music sections. |

## Current State

The project is a phone-first pub website where `index.html` is now the main one-page scrolling experience. Supporting standalone pages remain in the project folder:

- `index.html`
- `drinks.html`
- `music.html`
- `garden.html`
- `visit.html`
- `styles.css`
- `app.js`
- `server.js`

## Next Version Rule

The next meaningful change should be logged as **v2.4**.
