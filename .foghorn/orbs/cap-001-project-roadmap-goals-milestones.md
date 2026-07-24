---
id: cap-001
kind: capability
title: Project roadmap, goals & milestones
state: delivered
release: v0.0.1
goal: A shared, current view of where the product is going and how we'll know we're getting there.
created: 2026-07-24T13:50:41Z
history:
  - {at: 2026-07-24T16:17:47Z, from: draft, to: ready}
  - {at: 2026-07-24T16:18:01Z, from: ready, to: in-progress}
  - {at: 2026-07-24T16:18:35Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T16:19:01Z, from: in-review, to: done}
  - {at: 2026-07-24T16:43:14Z, from: done, to: in-review}
  - {at: 2026-07-24T19:29:48Z, from: in-review, to: in-progress}
  - {at: 2026-07-24T19:30:19Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:46:38Z, from: in-review, to: done}
  - {at: 2026-07-24T19:46:55Z, from: done, to: delivered}
---

## Description

**North star:** word-herder is a single, unified word-game compendium — one
app, one account, one home hub of curated word games sharing stats and
streaks across iOS, Android, and web. The compendium *is* the product: the
value is in having a trusted, well-crafted home for word games, not any
single game alone.

**Current horizon (v0.0.1 → v1.0.0):**
- [ ] Stand up the project's foundations (this release, v0.0.1) — roadmap,
      architecture, stack, process, quality and security baselines agreed.
- [ ] Ship v1.0.0: a single strong game — a Wordle-style daily word-guess
      game — as a **combined launch across web, iOS, and Android**:
      - **Web:** free, play-only, no accounts/stats — a discovery/funnel
        surface, not the flagship product.
      - **iOS/Android:** the paid product. Free to download; a one-time
        in-app purchase unlocks full access (accounts, cross-device stats,
        streaks). This is where v1.0.0's revenue and its account/stats
        foundation both live.

**Beyond v1.0.0 (not yet milestones — backlog direction only):**
- Expand the compendium with additional games (e.g. word search, anagram
  scramble) reusing the same account/stats foundation and app purchase.
  Whether new games are bundled into the existing purchase or sold
  separately is an open question, revisited once a second game exists.

**Milestones / releases:**
| Milestone | Target date | Status |
|---|---|---|
| v0.0.1 — Stand-up the new project | none (hobby-paced) | in progress |
| v1.0.0 — Initial MVP release: combined web (free) + iOS/Android (paid, one-time IAP) launch | none (hobby-paced) | planned |

**How we measure progress:** no calendar targets — progress is the Foghorn
release/orb checklist itself. A milestone is "done" when its allocated orbs
are `done`, not by a date.

## Work breakdown

### Scope (draft)

- [x] Capture the project's goals and the milestones that mark progress
- [x] Break the work into concrete tasks and list them under Build
- [ ] Identify dependencies and link them (`orb link <id> --needs <id>`) — none; this is the root orb, nothing to depend on
- [x] Set this orb's properties (goal, owner, release, ...)
- [x] Move to ready: `orb move <id> ready`

### Build (ready → in-progress)

- [x] Write the North star, current horizon, and milestones into `documents/project.md` §1 (Roadmap, Goals & Milestones), replacing the template placeholders
- [x] Confirm `v1.0.0`'s release name/notes match "web MVP, single daily word-guess game"
- [x] Revise `documents/project.md` §1 for the combined web+iOS/Android paid-launch pivot
- [x] Move to review: `orb move <id> in-review`

### Review (in-review)

- [x] Verify `documents/project.md` §1 has no remaining bracketed placeholders and matches this orb's description
- [x] Verify the roadmap reflects reality and is agreed (review)
- [x] Held open alongside cap-002..cap-006 for a consolidated review pass once the full stand-up (v0.0.1) is complete, rather than closing individually
- [x] Passes → `orb move <id> done`. Fails → fix it, `orb move <id> in-progress`, and repeat Build → Review

## Notes

_Seeded by `foghorn init` as a foundational project concern._
