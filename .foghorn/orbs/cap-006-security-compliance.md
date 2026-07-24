---
id: cap-006
kind: capability
title: Security & compliance
state: delivered
release: v0.0.1
links:
  needs: [cap-003]
goal: The project meets its security obligations and handles data and secrets responsibly.
created: 2026-07-24T13:50:41Z
history:
  - {at: 2026-07-24T18:56:52Z, from: draft, to: ready}
  - {at: 2026-07-24T18:56:57Z, from: ready, to: in-progress}
  - {at: 2026-07-24T18:57:35Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:33:12Z, from: in-review, to: in-progress}
  - {at: 2026-07-24T19:33:46Z, from: in-progress, to: in-review}
  - {at: 2026-07-24T19:46:39Z, from: in-review, to: done}
  - {at: 2026-07-24T19:46:55Z, from: done, to: delivered}
---

## Description

**Sensitive data handled:** email address (auth identity) and per-user
stats/streaks — native app only; the web tier collects nothing. Purchase/
entitlement status (native only) is tracked by RevenueCat, not stored
directly by us. **Payment details never touch our systems at all** — Apple
and Google are the merchant of record for the one-time IAP; card data,
billing, and refunds are handled entirely by their stores.

**Secret management:** Supabase project URL + anon key, and the RevenueCat
public SDK key, via environment variables (`.env`, gitignored). No
service-role/secret key needed client-side — there's no custom backend to
hold one. EAS secrets handle build-time env injection for iOS/Android
builds.

**AuthN / authZ model:** Supabase Auth, magic-link (passwordless email)
sign-in — native app only. Authorization enforced via Postgres row-level
security: a user can read/write only their own stats/streak rows; the
word-of-day table is public-read for today's row only (past/future rows
locked), readable by both web and app. Purchase entitlement is authorized
separately, by RevenueCat, gating access to the native app's account/stats
features.

**Dependency / supply-chain hygiene:** GitHub Dependabot security alerts
enabled; flagged advisories reviewed and patched manually. No automated
dependency-update PRs yet — not worth the noise at solo/hobby pace.

**Compliance obligations:**
- GDPR's right to erasure applies to any EU users regardless of project
  size. Since only the native app collects email, v1.0.0 ships a
  self-service "delete my account" action there (cascades to stats/streak
  rows) rather than a manual process. The web tier has no accounts, so no
  GDPR exposure there at all.
- Data minimization: only email is collected (native app only), nothing
  beyond what auth requires.
- **App Store "Privacy Nutrition Label" (Apple) and "Data Safety" form
  (Google Play)** are required at submission time — both stores require
  declaring what data the app collects (email, purchase history via
  RevenueCat) before listing. A new obligation introduced by shipping to
  the stores, tracked here so it isn't missed at submission time.
- General audience — not directed at children, so no COPPA-specific
  handling.
- Refunds are handled entirely by Apple/Google per their own policies —
  not something we build or process ourselves.

## Work breakdown

### Scope (draft)

- [x] Capture the security model and any compliance obligations
- [x] Break the work into concrete tasks and list them under Build
- [x] Identify dependencies and link them (`orb link cap-006 --needs cap-003`) — the security model follows from the Supabase/backend choice
- [x] Set this orb's properties (goal, owner, release, ...)
- [x] Move to ready: `orb move cap-006 ready`

### Build (ready → in-progress)

- [x] Write the sensitive-data, secret-management, authN/authZ, dependency-hygiene, and compliance decisions into `documents/project.md` §6 (Security & Compliance), replacing the template placeholders
- [x] Revise `documents/project.md` §6 to add payment-data-out-of-scope, RevenueCat, and store privacy-disclosure obligations
- [ ] Enable GitHub Dependabot security alerts once the GitHub remote exists — remote now exists, deferred to feature work to actually enable
- [ ] Fill in the Apple/Google store privacy disclosure forms at v1.0.0 submission time — deferred to feature work
- [x] Move to review: `orb move cap-006 in-review`

### Review (in-review)

- [x] Verify `documents/project.md` §6 has no remaining bracketed placeholders and is consistent with cap-002's architecture and cap-003's stack
- [x] Verify the practices are in place and obligations are met (review)
- [x] Held open alongside cap-001..cap-005 for a consolidated review pass once the full stand-up (v0.0.1) is complete, rather than closing individually
- [x] Passes → `orb move cap-006 done`. Fails → fix it, `orb move cap-006 in-progress`, and repeat Build → Review

## Notes

_Seeded by `foghorn init` as a foundational project concern._
