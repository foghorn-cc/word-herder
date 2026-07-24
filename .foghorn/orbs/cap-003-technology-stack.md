---
id: cap-003
kind: capability
title: Technology stack
state: delivered
release: v0.0.1
links:
  needs: [cap-002]
goal: A deliberate, documented set of languages, frameworks and tools the project commits to.
created: 2026-07-24T13:50:41Z
history:
  - {at: 2026-07-24T16:54:20Z, from: draft, to: ready}
  - {at: 2026-07-24T16:54:30Z, from: ready, to: in-progress}
  - {at: 2026-07-24T16:54:49Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:31:11Z, from: in-review, to: in-progress}
  - {at: 2026-07-24T19:31:46Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:46:39Z, from: in-review, to: done}
  - {at: 2026-07-24T19:46:55Z, from: done, to: delivered}
---

## Description

**Language(s) / runtime:** TypeScript everywhere — `engine`, `app`, and all
Supabase client queries. One language across the whole stack; no custom
backend runtime to introduce a second one.

**Frameworks / major libraries:**
- React Native + Expo — the app's UI, one codebase compiling to iOS,
  Android, and web (via Expo/React Native Web). Chosen over Flutter because
  the free web tier still benefits from RN Web's DOM-based rendering for
  discoverability, and RN is polished enough for a text/UI-driven word game
  — re-confirmed after the paid-app pivot made the native app the flagship
  product.
- `@supabase/supabase-js` — client SDK for auth, database queries, and
  row-level-secured access to the word-of-day table. Native-only (the web
  build never calls auth/stats endpoints).
- `react-native-purchases` (RevenueCat) — native-only entitlement layer:
  one API over StoreKit (iOS) and Google Play Billing (Android), handling
  the one-time purchase and receipt/restore-purchase logic. Not included in
  the web build at all.

**Data storage:** Supabase (managed Postgres) — a word-of-day table (row-
level security: today's row readable by anyone, others locked; read by both
web and app), a user profile table, and stats/streak tables owned per-user
via row-level security (native app only). Chosen over Firebase/Firestore
because the stats/streak history is naturally relational.

**Build / package tooling:** npm workspaces monorepo — `packages/engine`
(TypeScript, framework-agnostic) + `packages/app` (React Native + Expo, one
codebase for web + iOS + Android). Expo CLI for local dev, EAS Build for
iOS/Android binaries, EAS Submit for store submission (see cap-004). No
Turborepo/Nx — not worth the overhead at this scale (2-3 packages, solo
dev).

**Deliberately ruled out:**
- Flutter/Dart — re-considered after the paid-app pivot (native app is now
  the flagship, which favors Flutter's mobile polish) but still ruled out:
  the free web tier's discoverability still leans on RN Web's DOM-based
  rendering, and RN is capable enough for this app's UI complexity.
- A custom backend service — unnecessary complexity vs. a managed BaaS,
  given §2 settled on data + auth only, no custom server logic.
- Firebase — NoSQL (Firestore) is a less natural fit than Supabase's Postgres
  for relational stats/streak history.
- Direct native IAP integration (StoreKit/Play Billing without RevenueCat)
  — more to build and validate across two stores solo; RevenueCat's free
  tier (up to $2.5k/mo tracked revenue) comfortably covers a hobby-scale
  launch.
- Turborepo / Nx — premature build-orchestration tooling for a 2-3 package
  hobby repo.

**Minimum supported versions / platforms:** current Expo-supported iOS/
Android versions; modern evergreen browsers for web (no legacy browser
support required).

## Work breakdown

### Scope (draft)

- [x] List the languages, frameworks and tools the project commits to, and why
- [x] Break the work into concrete tasks and list them under Build
- [x] Identify dependencies and link them (`orb link cap-003 --needs cap-002`) — stack serves the architecture
- [x] Set this orb's properties (goal, owner, release, ...)
- [x] Move to ready: `orb move cap-003 ready`

### Build (ready → in-progress)

- [x] Write language/framework/data-storage/tooling/ruled-out choices into `documents/project.md` §3 (Technology Stack), replacing the template placeholders
- [x] Revise `documents/project.md` §3 to add RevenueCat and the framework re-confirmation
- [x] Move to review: `orb move cap-003 in-review`

### Review (in-review)

- [x] Verify `documents/project.md` §3 has no remaining bracketed placeholders and is consistent with cap-002's architecture
- [x] Verify the stack is documented and agreed (review)
- [x] Held open alongside cap-001, cap-002, cap-004..cap-006 for a consolidated review pass once the full stand-up (v0.0.1) is complete, rather than closing individually
- [x] Passes → `orb move cap-003 done`. Fails → fix it, `orb move cap-003 in-progress`, and repeat Build → Review

## Notes

_Seeded by `foghorn init` as a foundational project concern._
