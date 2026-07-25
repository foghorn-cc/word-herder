---
id: fea-001
kind: feature
title: Daily word-guess game
state: in-progress
release: v1.0.0
links:
  needs: [cap-002, cap-003, cap-005, cap-006]
value: 5
effort: l
created: 2026-07-24T19:50:00Z
history:
  - {at: 2026-07-24T20:07:32Z, from: draft, to: ready}
  - {at: 2026-07-24T20:08:00Z, from: ready, to: in-progress}
---

## Description

Play the daily word-guessing puzzle for a player, on web (free) and iOS/
Android (paid) alike — this is v1.0.0's entire scope: the single game the
whole MVP release ships around.

**Rules:** standard Wordle mechanic — guess a 5-letter word in 6 tries; each
guess must be a valid dictionary word; feedback per letter shows correct
position / present-wrong-position / absent. No novel twist for v1.0.0 — the
differentiator is the compendium positioning and polish, not the ruleset.

**Word lists:** sourced from open-source word data, bundled with `engine`:
a curated ~2,000-2,500 word answer list (common enough that a player would
recognize it) and a larger ~10,000+ word valid-guess dictionary (permissive
— just needs to be a real word).

**Scheduling:** a one-time script pre-seeds roughly a year of dates → words
into Supabase's word-of-day table directly. No running job, no server
logic — consistent with cap-002's "backend is data + auth only." Topped up
manually before it runs out.

**Reset:** each player's local midnight, computed client-side from the
device date — the client queries Supabase for that date's word. No
server-side timezone handling needed.

**Web tier (free):** play today's puzzle, on-screen keyboard (tap or
physical key), no account, no stats persisted by default. Share result available.
A `ENABLE_WEB_EXTRA` flag in `App.tsx` gates the full app shell including
stats/navigation on web for dev/debug; it must be set to `false` before release.

**App tier (paid, iOS/Android):** first launch plays one full puzzle free —
no account required, same experience as web. After finishing that puzzle
(win or lose), show the RevenueCat purchase paywall. On purchase: Supabase
magic-link sign-in, then stats/streaks (games played, win %, current streak,
max streak, guess distribution) persist and sync across devices from then
on.

**Share result:** after finishing (web or app), a spoiler-free emoji-grid
result (win/loss pattern + day number) via clipboard/native share sheet —
doubles as the web tier's call-to-action toward the app store listings.

**Settled without a separate question (standard/low-risk):** on-screen
keyboard component (not the OS keyboard) supporting tap and physical
key-press; system light/dark mode support.

## Acceptance criteria

- [ ] A player can open the web app, see today's puzzle (same word for
      everyone, resets at their local midnight), guess up to 6 times with
      per-letter feedback, and see a win/loss state — with no account or
      sign-up required.
- [ ] A player can download the free native app and play one full puzzle
      with no account, exactly like the web experience.
- [ ] After finishing that first puzzle, the app shows the RevenueCat
      one-time-purchase paywall; purchasing unlocks magic-link sign-in and
      persistent, cross-device stats/streaks.
- [ ] Guesses are validated against the larger valid-guess dictionary; only
      words from the curated answer list are ever used as a daily answer.
- [ ] After finishing a puzzle (web or app), the player can share a
      spoiler-free emoji-grid result.
- [ ] `packages/engine`'s validation/scoring/streak logic has Jest unit
      test coverage (per cap-005) and CI runs it (per cap-004).
- [ ] The purchase flow has been manually verified via App Store Sandbox
      and the Google Play internal testing track (per cap-005) before
      shipping.

## Work breakdown

### Scope (draft)

- [x] Elaborate the description and acceptance criteria above to implementation-ready detail
- [x] Break the work into concrete tasks and list them under Build
- [x] Identify dependencies and link them (`orb link fea-001 --needs cap-002 cap-003 cap-005 cap-006`)
- [x] Set this orb's properties (value=5, effort=l, release=v1.0.0)
- [x] Move to ready: `orb move fea-001 ready`

### Build (ready → in-progress)

- [x] Scaffold `packages/engine`: word lists (answers.json, valid-guesses.json — real Wordle data, 2,315 answers + 10,657 additional valid guesses, from an open-source gist), guess validation, per-letter evaluation (two-pass duplicate-letter handling), win/loss detection, streak/stats calculation
- [x] Write `packages/engine` Jest unit tests (28 tests, all passing — evaluate/validate/game/stats/share/dateKey)
- [ ] Set up the Supabase project: word-of-day table (public-read RLS), user profile + stats/streak tables (owner-only RLS), magic-link auth config — **blocked on a Supabase account/project from the user**
- [ ] Write and run the one-time word-of-day pre-seed script (~1 year of dates) — blocked on the Supabase project above
- [x] Scaffold `packages/app` (Expo + React Native, via `create-expo-app`): game board UI, on-screen keyboard (tap + physical key on web), word-of-day fetch by local date. Web export (`expo export -p web`) builds clean, 218 modules bundled.
- [x] Build the web-tier flow: play-only, no auth/stats/paywall code path (`App.tsx` branches on `Platform.OS === 'web'`)
- [x] Build the native-tier flow: free first puzzle → paywall → purchase → full access, against a `Backend` interface (`src/backend/`) with a temporary in-memory stub standing in for Supabase/RevenueCat until those accounts exist — swapping the stub for the real implementation shouldn't require touching any screen/component
- [x] Build the share-result feature (emoji grid, spoiler-free) for both tiers — `ShareButton` component using `engine`'s `buildShareText`, copies to clipboard via `expo-clipboard`
- [ ] Set up the RevenueCat project and the one-time-purchase product in App Store Connect / Google Play Console — **blocked on Apple/Google developer accounts + a RevenueCat account from the user** (per cap-004); `backend.purchase()` is the seam that will call it
- [ ] Replace `src/backend/stub.ts` with a real Supabase/RevenueCat-backed implementation of the `Backend` interface once those accounts exist
- [x] Build a stats/streak history screen (`StatsScreen`) with summary cards, guess distribution, and game history list; wired into `App.tsx` via a top-bar Stats button on both web and native
- [x] Add `resetStats()` to the `Backend` interface and stub for clearing history
- [x] Add `onOpenStats` navigation prop to `GameScreen` and top bar with title + Stats action
- [x] Extend `App.tsx` so web also uses the full app shell when `ENABLE_WEB_EXTRA = true`; shortcut skips backend entitlement checks on web
- [x] Wire the Jest test step into the existing CI workflow (`.github/workflows/ci.yml`)
- [ ] Move to review: `orb move fea-001 in-review`

### Review (in-review)

- [ ] Verify every acceptance criterion above against the actual build (tests, manual play-through on web and a native sandbox build)
- [ ] Manually verify the purchase flow via App Store Sandbox and Play internal testing
- [ ] Passes → `orb move fea-001 done`. Fails → fix it, `orb move fea-001 in-progress`, and repeat Build → Review
- [ ] Commit the changes to the current branch and push

## Notes

- `packages/engine` uses `ts-jest` rather than cap-005's stated `jest-expo`
  preset — a small implementation refinement, not a scope change: the
  engine has zero React Native dependency, so a plain TS+Jest setup avoids
  pulling in Expo just for its Babel transform. `packages/app` will use
  `jest-expo` when it's scaffolded, per cap-005.
- Blocked on user-provided accounts before Build can continue: Supabase
  project, RevenueCat project, Apple Developer account, Google Play Console
  account.
