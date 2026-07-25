---
id: cap-002
kind: capability
title: Architecture & design
state: delivered
release: v0.0.1
links:
  needs: [cap-001]
goal: A coherent structure for the system that the whole team can reason about and extend.
created: 2026-07-24T13:50:41Z
history:
  - {at: 2026-07-24T16:24:24Z, from: draft, to: ready}
  - {at: 2026-07-24T16:24:49Z, from: ready, to: in-progress}
  - {at: 2026-07-24T16:24:49Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T16:25:09Z, from: in-review, to: done}
  - {at: 2026-07-24T16:43:14Z, from: done, to: in-review}
  - {at: 2026-07-24T16:43:19Z, from: in-review, to: in-progress}
  - {at: 2026-07-24T16:44:03Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:30:25Z, from: in-review, to: in-progress}
  - {at: 2026-07-24T19:31:06Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:46:38Z, from: in-review, to: done}
  - {at: 2026-07-24T19:46:55Z, from: done, to: delivered}
---

## Description

**Component overview:**
- **`engine`** — UI-agnostic core: word validation, guess evaluation,
  scoring, streak rules. Runs entirely client-side, against the day's word
  fetched as plain data from the backend. Unchanged by platform or purchase
  status.
- **`app`** — one React Native + Expo codebase, branching by platform:
  - **Web build:** free, play-only by default. No auth, no stats, no purchase code
    path — just `engine` + the word-of-day fetch. A discovery/funnel
    surface, not the flagship product. A `ENABLE_WEB_EXTRA` flag in `App.tsx`
    temporarily gates the full app shell including stats/navigation on web for
    dev/debug; it must be set to `false` before release.
  - **iOS/Android builds:** free to download; gated behind a one-time
    in-app purchase (via RevenueCat). Once unlocked: full `engine` gameplay
    plus Supabase-backed accounts, cross-device stats/streaks.
- **Managed backend (BaaS)** — bare minimum: auth, user records, per-user
  stats/streak persistence (native app only), and a plain data record for
  each day's word (read by both web and app). No custom server-side game
  logic. Vendor decided in §3 (Technology Stack).
- **RevenueCat** — native-only entitlement layer sitting in front of the
  paid features on iOS/Android; not present in the web build at all.

**Key boundaries / seams:**
- Game logic never touches rendering directly — it lives in `engine`,
  callable from any client (web, iOS, Android) without a rewrite.
- All validation, scoring and streak logic runs client-side against the
  word-of-day fetched from the backend. The backend's only involvement in
  the game itself is serving that one piece of data.
- Purchase/entitlement status is checked only on iOS/Android; the web build
  has no concept of "unlocked" — it's simply free. One codebase, platform
  branches at the UI/feature layer (`Platform.OS`), not a separate app.
- Accounts/stats live in the backend and are native-only; web never touches
  auth or stats endpoints.

**Decisions considered settled (don't relitigate without new evidence):**
- Real, cross-device accounts via a managed BaaS, native-only — the roadmap
  commits v1.0.0's paid iOS/Android tier to accounts/stats/streaks that
  follow the player. Web has no accounts by design.
- Game logic is a separate, UI-agnostic core (`engine`) from day one — small
  extra structure now, directly serves the compendium's reuse goal.
- The backend serves the word-of-day as plain data; all validation/scoring/
  streak logic runs client-side in `engine`. **Trade-off accepted:** a
  sufficiently curious player could find today's answer via network
  inspection — not a concern for a hobby-scale word game.
- The app is free to download; a one-time RevenueCat-mediated IAP unlocks
  it, rather than charging upfront for the listing itself — the standard,
  higher-discovery pattern for paid mobile apps.
- One React Native/Expo codebase serves all three platforms; web vs. app
  feature differences are runtime/build branches, not separate codebases.

**Open architectural questions:**
- Whether a future second game is bundled into the existing app purchase or
  sold separately — revisit once a second game is actually being built.
- Whether the web tier ever gets its own lightweight call-to-action toward
  the app store listings (e.g. after finishing today's puzzle) — a product
  decision for the feature-level orb, not this capability.

## Work breakdown

### Scope (draft)

- [x] Describe the system's structure and the design principles behind it
- [x] Break the work into concrete tasks and list them under Build
- [x] Identify dependencies and link them (`orb link cap-002 --needs cap-001`) — architecture serves the roadmap's goals
- [x] Set this orb's properties (goal, owner, release, ...)
- [x] Move to ready: `orb move cap-002 ready`

### Build (ready → in-progress)

- [x] Write the component overview, key boundaries, settled decisions, and open questions into `documents/project.md` §2 (Architecture & Design), replacing the template placeholders
- [x] Revise `documents/project.md` §2 for the client-side-validation correction
- [x] Revise `documents/project.md` §2 for the paid-app pivot (RevenueCat, web/app feature split)
- [x] Move to review: `orb move cap-002 in-review`

### Review (in-review)

- [x] Verify `documents/project.md` §2 has no remaining bracketed placeholders and is consistent with cap-001's roadmap and cap-003's stack
- [x] Verify the design is coherent and agreed (review)
- [x] Held open alongside cap-001, cap-003..cap-006 for a consolidated review pass once the full stand-up (v0.0.1) is complete, rather than closing individually
- [x] Passes → `orb move cap-002 done`. Fails → fix it, `orb move cap-002 in-progress`, and repeat Build → Review

## Notes

_Seeded by `foghorn init` as a foundational project concern._
