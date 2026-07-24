---
id: cap-004
kind: capability
title: Development processes & tooling
state: delivered
release: v0.0.1
links:
  needs: [cap-003]
goal: A smooth, repeatable path from idea to merged change — build, CI, review, release.
created: 2026-07-24T13:50:41Z
history:
  - {at: 2026-07-24T17:56:42Z, from: draft, to: ready}
  - {at: 2026-07-24T17:57:38Z, from: ready, to: in-progress}
  - {at: 2026-07-24T17:58:02Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:31:58Z, from: in-review, to: in-progress}
  - {at: 2026-07-24T19:32:29Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:46:39Z, from: in-review, to: done}
  - {at: 2026-07-24T19:46:55Z, from: done, to: delivered}
---

## Description

**Local dev commands (target — established during Build):**
```
npm install            # root install, npm workspaces
npm run dev             # expo start (packages/app)
npm run build            # typecheck + build across workspaces
npm run typecheck
npm test                 # once cap-005's suite exists
```

**Branching model:** GitHub, trunk-based. `main` is always deployable;
short-lived branches per orb/feature; PR into `main`; self-merge once CI is
green. No required second reviewer — solo dev — but PR history still
records the change and its rationale.

**Review requirements:** self-review via the PR description; CI green
(build + typecheck) required before merge. Lint/test gating is added once
cap-005 establishes the test suite — not required yet.

**CI gates:** GitHub Actions, on every PR:
1. `npm ci`
2. `npm run build`
3. `npm run typecheck`

No deploy or store-submission step in CI — those stay manual, triggered at
release time (below), not on every PR.

**Release procedure:** versioning mirrors Foghorn's release ids directly
(`v0.0.1`, `v1.0.0`, ...); the root `package.json` version is kept in sync
with whichever release is being cut. Solo-cut, hobby-paced — no fixed
cadence or target dates (per cap-001's roadmap).

For v1.0.0's combined launch:
- **Web:** deploy the Expo web export to a static host (Vercel/Netlify/etc.
  — vendor deliberately not decided yet, chosen when the build exists).
- **iOS/Android:** `eas build` for release binaries, then `eas submit` to
  App Store Connect / Google Play Console. Store review turnaround is
  outside our control (Apple typically ~1-3 days, Google usually faster)
  and isn't gated by our own CI.
- **Prerequisite (flagging, not deciding):** an Apple Developer account
  ($99/yr) and a Google Play Console account ($25 one-time) are required
  before submission — real costs/logistics to account for ahead of the
  v1.0.0 release, not before v0.0.1.

## Work breakdown

### Scope (draft)

- [x] Describe the dev workflow: build, CI, review, and release process
- [x] Break the work into concrete tasks and list them under Build
- [x] Identify dependencies and link them (`orb link cap-004 --needs cap-003`) — process tooling serves the chosen stack
- [x] Set this orb's properties (goal, owner, release, ...)
- [x] Move to ready: `orb move cap-004 ready`

### Build (ready → in-progress)

- [x] `git init` the local repo
- [x] Add a `.gitignore` (node_modules, Expo/EAS build artifacts, env files)
- [x] Create root `package.json` with npm workspaces (`packages/*`) and the target scripts above
- [x] Add a GitHub Actions workflow implementing the CI gates above
- [x] Write the dev commands, branching model, review requirements, CI gates, and release procedure into `documents/project.md` §4 (Development Processes & Tooling), replacing the template placeholders
- [x] Revise `documents/project.md` §4 to add the store-submission release steps and account prerequisites
- [x] Move to review: `orb move cap-004 in-review`

### Review (in-review)

- [x] Verify `documents/project.md` §4 has no remaining bracketed placeholders and matches the repo scaffolding actually created
- [x] Verify the workflow is documented and repeatable (review)
- [x] Held open alongside cap-001..cap-003, cap-005, cap-006 for a consolidated review pass once the full stand-up (v0.0.1) is complete, rather than closing individually
- [x] Passes → `orb move cap-004 done`. Fails → fix it, `orb move cap-004 in-progress`, and repeat Build → Review

## Notes

_Seeded by `foghorn init` as a foundational project concern._

_GitHub remote already created by the user (`origin` → github.com/foghorn-cc/word-herder) and confirmed for use; initial commit/push handled directly rather than as a Build checklist item._
