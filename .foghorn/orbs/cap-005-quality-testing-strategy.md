---
id: cap-005
kind: capability
title: Quality & testing strategy
state: delivered
release: v0.0.1
links:
  needs: [cap-003]
goal: Confidence that changes are correct and safe to ship, backed by an appropriate test suite.
created: 2026-07-24T13:50:41Z
history:
  - {at: 2026-07-24T18:27:05Z, from: draft, to: ready}
  - {at: 2026-07-24T18:27:10Z, from: ready, to: in-progress}
  - {at: 2026-07-24T18:27:32Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:32:35Z, from: in-review, to: in-progress}
  - {at: 2026-07-24T19:33:01Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:46:39Z, from: in-review, to: done}
  - {at: 2026-07-24T19:46:55Z, from: done, to: delivered}
---

## Description

**Testing layers:**
- `packages/engine` — unit tests via Jest (`jest-expo` preset, works
  uniformly across the plain-TypeScript engine and the React Native app).
  Required for new/changed logic — this is where correctness matters most
  (word validation, scoring, streak rules) and it's cheap to test since it's
  pure logic with no UI/rendering involved.
- `packages/app` — no required automated tests yet. Manual testing via Expo
  Go (iOS/Android) and the web preview build is sufficient at this scale.
  Revisit (React Native Testing Library) if the app grows complex enough
  that manual QA stops scaling.
- No end-to-end tests (Detox/Playwright) yet — not justified at this scale.
- **Purchase flow (native only):** not unit-testable in any meaningful way —
  covered by manual testing only, below.

**Coverage expectation:** no hard target — judgment call on what's worth
covering, not a percentage. The goal is engine logic staying correct as it
grows, not a coverage number.

**What must be tested before merge:** new or changed `engine` logic needs a
test; a bug fix in `engine` gets a regression test. UI/app changes are not
blocked on tests.

**Manual QA / review gates:**
- Expo Go + the web preview build cover UI changes; no separate formal QA
  gate beyond that at this scale.
- **Purchase flow (native only):** required manual verification, via App
  Store Sandbox testing (iOS) and the Google Play internal testing track
  (Android), before any release that touches purchase/entitlement code —
  high-stakes (real money, store review risk), low automatable coverage, so
  this is a manual gate rather than an automated one.

## Work breakdown

### Scope (draft)

- [x] Define the testing layers and the quality bar for shipping
- [x] Break the work into concrete tasks and list them under Build
- [x] Identify dependencies and link them (`orb link cap-005 --needs cap-003`) — the test runner follows from the chosen framework (Expo/RN → Jest)
- [x] Set this orb's properties (goal, owner, release, ...)
- [x] Move to ready: `orb move cap-005 ready`

### Build (ready → in-progress)

- [x] Write the testing layers, coverage expectation, merge requirement, and manual QA approach into `documents/project.md` §5 (Quality & Testing Strategy), replacing the template placeholders
- [x] Revise `documents/project.md` §5 to add the purchase-flow sandbox testing gate
- [ ] (Once `packages/engine` exists) wire Jest config and a CI test step, folding it into the CI gates already established in cap-004 — deferred to feature work
- [x] Move to review: `orb move cap-005 in-review`

### Review (in-review)

- [x] Verify `documents/project.md` §5 has no remaining bracketed placeholders and is consistent with cap-003's stack and cap-004's CI gates
- [x] Verify the strategy is in place and effective (tests, review)
- [x] Held open alongside cap-001..cap-004, cap-006 for a consolidated review pass once the full stand-up (v0.0.1) is complete, rather than closing individually
- [x] Passes → `orb move cap-005 done`. Fails → fix it, `orb move cap-005 in-progress`, and repeat Build → Review

## Notes

_Seeded by `foghorn init` as a foundational project concern._
