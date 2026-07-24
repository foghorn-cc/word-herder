---
project: "word-herder"
owner: "Ben Griffiths"
last_reviewed: "2026-07-24"
---

<!--
  PROJECT HANDBOOK — TEMPLATE

  How to use this file:
  - It's organized into six sections, one per foundational concern. Fill in
    the "Defaults" under each — replace bracketed placeholders, delete any
    bullet that doesn't apply, add your own.
  - Every section is independently removable. If a concern is tracked
    elsewhere (a wiki, an ADR log, a separate security doc), delete the
    section here and leave a one-line pointer to where it actually lives.
  - Italicized guidance paragraphs explain what the section is *for*. Delete
    them once the section is filled in and the team no longer needs the
    prompt — they're scaffolding, not permanent content.
  - Revisit the whole handbook on the cadence noted at the end. A handbook
    that drifts from reality is worse than no handbook.
-->

# word-herder — Project Handbook

_A single, current reference for how this project is run: where it's going,
how it's built, and the standards it holds itself to. New contributors should
be able to read this end to end and know how to operate here._

---

## 1. Roadmap, Goals & Milestones

_A shared, current view of where the product is going and how we'll know
we're getting there. Everything the team builds should trace back to
something here._

### Defaults

- **North star:** word-herder is a single, unified word-game compendium — one
  app, one account, one home hub of curated word games sharing stats and
  streaks across iOS, Android, and web. The compendium *is* the product: the
  value is in having a trusted, well-crafted home for word games, not any
  single game alone.
- **Current horizon (v0.0.1 → v1.0.0):**
  - [ ] Stand up the project's foundations (v0.0.1) — roadmap, architecture,
        stack, process, quality and security baselines agreed.
  - [ ] Ship v1.0.0: a single strong game — a Wordle-style daily word-guess
        game — as a **combined launch across web, iOS, and Android**:
        - **Web:** free, play-only, no accounts/stats — a discovery/funnel
          surface, not the flagship product.
        - **iOS/Android:** the paid product. Free to download; a one-time
          in-app purchase unlocks full access (accounts, cross-device
          stats, streaks). This is where v1.0.0's revenue and its
          account/stats foundation both live.
- **Beyond v1.0.0** (backlog direction, not milestones yet):
  - Expand the compendium with additional games (e.g. word search, anagram
    scramble) reusing the same account/stats foundation and app purchase.
    Whether new games are bundled into the existing purchase or sold
    separately is an open question, revisited once a second game exists.
- **Milestones / releases:**
  | Milestone | Target date | Status |
  |---|---|---|
  | v0.0.1 — Stand-up the new project | none (hobby-paced) | in progress |
  | v1.0.0 — Initial MVP release: combined web (free) + iOS/Android (paid, one-time IAP) launch | none (hobby-paced) | planned |
- **How we measure progress:** no calendar targets — progress is the Foghorn
  release/orb checklist itself. A milestone is "done" when its allocated orbs
  are `done`, not by a date.

---

## 2. Architecture & Design

_The shape of the system: its major components, how they fit together, and
the design principles that keep it consistent as it grows. New work should
slot into this structure rather than fight it._

### Defaults

- **Component overview:**
  - `engine` — UI-agnostic core: word validation, guess evaluation, scoring,
    streak rules. Runs entirely client-side, against the day's word fetched
    as plain data from the backend. Unchanged by platform or purchase
    status.
  - `app` — one React Native + Expo codebase, branching by platform:
    - **Web build:** free, play-only. No auth, no stats, no purchase code
      path — just `engine` + the word-of-day fetch. A discovery/funnel
      surface, not the flagship product.
    - **iOS/Android builds:** free to download; gated behind a one-time
      in-app purchase (via RevenueCat). Once unlocked: full `engine`
      gameplay plus Supabase-backed accounts, cross-device stats/streaks.
  - Managed backend (BaaS) — bare minimum: auth, user records, per-user
    stats/streak persistence (native app only), and a plain data record for
    each day's word (read by both web and app). No custom server-side game
    logic. Vendor decided in §3.
  - RevenueCat — native-only entitlement layer sitting in front of the paid
    features on iOS/Android; not present in the web build at all.
- **Key boundaries / seams:**
  - Game logic never touches rendering directly — it lives in `engine`,
    callable from any client (web, iOS, Android) without a rewrite.
  - All validation, scoring and streak logic runs client-side against the
    word-of-day fetched from the backend. The backend's only involvement in
    the game itself is serving that one piece of data.
  - Purchase/entitlement status is checked only on iOS/Android; the web
    build has no concept of "unlocked" — it's simply free. One codebase,
    platform branches at the UI/feature layer (`Platform.OS`), not a
    separate app.
  - Accounts/stats live in the backend and are native-only; web never
    touches auth or stats endpoints.
- **Decisions considered settled (don't relitigate without new evidence):**
  - Real, cross-device accounts via a managed BaaS, native-only — the
    roadmap commits v1.0.0's paid iOS/Android tier to accounts/stats/streaks
    that follow the player. Web has no accounts by design.
  - Game logic is a separate, UI-agnostic core (`engine`) from day one —
    small extra structure now, directly serves the compendium's reuse goal.
  - The backend serves the word-of-day as plain data; all validation/
    scoring/streak logic runs client-side in `engine`. **Trade-off
    accepted:** a sufficiently curious player could find today's answer via
    network inspection — not a concern for a hobby-scale word game.
  - The app is free to download; a one-time RevenueCat-mediated IAP unlocks
    it, rather than charging upfront for the listing itself — the standard,
    higher-discovery pattern for paid mobile apps.
  - One React Native/Expo codebase serves all three platforms; web vs. app
    feature differences are runtime/build branches, not separate codebases.
- **Open architectural questions:**
  - Whether a future second game is bundled into the existing app purchase
    or sold separately — revisit once a second game is actually being
    built.
  - Whether the web tier ever gets its own lightweight call-to-action
    toward the app store listings (e.g. after finishing today's puzzle) —
    a product decision for the feature-level orb, not this capability.

---

## 3. Technology Stack

_The technologies the project is built on and why — languages, frameworks,
runtimes, data stores, and significant libraries. Choosing a stack once and
writing it down keeps the codebase from sprawling into inconsistency._

### Defaults

- **Language(s) / runtime:** TypeScript everywhere — `engine`, `app`, and all
  Supabase client queries. One language across the whole stack; no custom
  backend runtime to introduce a second one.
- **Frameworks / major libraries:**
  - React Native + Expo — the app's UI, one codebase compiling to iOS,
    Android, and web (via Expo/React Native Web). Chosen over Flutter
    because the free web tier still benefits from RN Web's DOM-based
    rendering for discoverability, and RN is polished enough for a
    text/UI-driven word game — re-confirmed after the paid-app pivot made
    the native app the flagship product.
  - `@supabase/supabase-js` — client SDK for auth, database queries, and
    row-level-secured access to the word-of-day table. Native-only (the web
    build never calls auth/stats endpoints).
  - `react-native-purchases` (RevenueCat) — native-only entitlement layer:
    one API over StoreKit (iOS) and Google Play Billing (Android), handling
    the one-time purchase and receipt/restore-purchase logic. Not included
    in the web build at all.
- **Data storage:** Supabase (managed Postgres) — a word-of-day table (row-
  level security: today's row readable by anyone, others locked; read by
  both web and app), a user profile table, and stats/streak tables owned
  per-user via row-level security (native app only). Chosen over
  Firebase/Firestore because the stats/streak history is naturally
  relational.
- **Build / package tooling:** npm workspaces monorepo — `packages/engine`
  (TypeScript, framework-agnostic) + `packages/app` (React Native + Expo,
  one codebase for web + iOS + Android). Expo CLI for local dev, EAS Build
  for iOS/Android binaries, EAS Submit for store submission (see §4). No
  Turborepo/Nx — not worth the overhead at this scale (2-3 packages, solo
  dev).
- **Deliberately ruled out:**
  - Flutter/Dart — re-considered after the paid-app pivot (native app is
    now the flagship, which favors Flutter's mobile polish) but still ruled
    out: the free web tier's discoverability still leans on RN Web's
    DOM-based rendering, and RN is capable enough for this app's UI
    complexity.
  - A custom backend service — unnecessary complexity vs. a managed BaaS,
    given §2 settled on data + auth only, no custom server logic.
  - Firebase — NoSQL (Firestore) is a less natural fit than Supabase's
    Postgres for relational stats/streak history.
  - Direct native IAP integration (StoreKit/Play Billing without
    RevenueCat) — more to build and validate across two stores solo;
    RevenueCat's free tier (up to $2.5k/mo tracked revenue) comfortably
    covers a hobby-scale launch.
  - Turborepo / Nx — premature build-orchestration tooling for a 2-3 package
    hobby repo.
- **Minimum supported versions / platforms:** current Expo-supported iOS/
  Android versions; modern evergreen browsers for web (no legacy browser
  support required).

---

## 4. Development Processes & Tooling

_How work actually flows: how the project is built and run locally, how
changes are reviewed and merged, what CI enforces, and how releases are cut._

### Defaults

- **Local dev commands:**
  ```
  npm install       # root install, npm workspaces
  npm run build     # across workspaces, once packages exist
  npm run dev       # expo start (packages/app)
  npm test          # once cap-005's suite exists
  ```
- **Branching model:** GitHub, trunk-based. `main` is always deployable;
  short-lived branches per orb/feature; PR into `main`; self-merge once CI
  is green. No required second reviewer — solo dev — but PR history still
  records the change and its rationale.
- **Review requirements:** self-review via the PR description; CI green
  (build + typecheck) required before merge. Lint/test gating is added once
  cap-005 establishes the test suite.
- **CI gates:** GitHub Actions (`.github/workflows/ci.yml`), on every PR and
  push to `main`: `npm ci`, `npm run build`, `npm run typecheck`. No deploy
  or store-submission step in CI — those stay manual, triggered at release
  time (below), not on every PR.
- **Release procedure:** versioning mirrors Foghorn's release ids directly
  (`v0.0.1`, `v1.0.0`, ...); the root `package.json` version is kept in sync
  with whichever release is being cut. Solo-cut, hobby-paced — no fixed
  cadence or target dates.

  For v1.0.0's combined launch:
  - **Web:** deploy the Expo web export to a static host (Vercel/Netlify/
    etc. — vendor deliberately not decided yet, chosen when the build
    exists).
  - **iOS/Android:** `eas build` for release binaries, then `eas submit` to
    App Store Connect / Google Play Console. Store review turnaround is
    outside our control (Apple typically ~1-3 days, Google usually faster)
    and isn't gated by our own CI.
  - **Prerequisite (flagging, not deciding):** an Apple Developer account
    ($99/yr) and a Google Play Console account ($25 one-time) are required
    before submission — real costs/logistics to account for ahead of the
    v1.0.0 release, not before v0.0.1.

---

## 5. Quality & Testing Strategy

_How the project earns confidence in its changes: the kinds of tests it
relies on, what "done" means for quality, and the standards a change must
meet before it ships. The aim is well-placed trust, not tests for their own
sake._

### Defaults

- **Testing layers:**
  - `packages/engine` — unit tests via Jest (`jest-expo` preset, works
    uniformly across the plain-TypeScript engine and the React Native app).
    Required for new/changed logic — word validation, scoring, streak
    rules — pure logic with no UI/rendering involved, cheap to test.
  - `packages/app` — no required automated tests yet. Manual testing via
    Expo Go (iOS/Android) and the web preview build is sufficient at this
    scale. Revisit (React Native Testing Library) if manual QA stops
    scaling.
  - No end-to-end tests (Detox/Playwright) yet — not justified at this
    scale.
  - **Purchase flow (native only):** not unit-testable in any meaningful
    way — covered by manual testing only, below.
- **Coverage expectation:** no hard target — judgment call on what's worth
  covering, not a percentage.
- **What must be tested before merge:** new or changed `engine` logic needs
  a test; a bug fix in `engine` gets a regression test. UI/app changes are
  not blocked on tests.
- **Manual QA / review gates:**
  - Expo Go + the web preview build cover UI changes; no separate formal QA
    gate beyond that at this scale.
  - **Purchase flow (native only):** required manual verification, via App
    Store Sandbox testing (iOS) and the Google Play internal testing track
    (Android), before any release that touches purchase/entitlement code —
    high-stakes (real money, store review risk), low automatable coverage,
    so this is a manual gate rather than an automated one.

---

## 6. Security & Compliance

_How the project protects itself and its users: authentication and
authorization, secret and data handling, dependency and supply-chain
hygiene, and any regulatory or contractual obligations it must satisfy.
Cheaper to design in than to bolt on._

### Defaults

- **Sensitive data handled:** email address (auth identity) and per-user
  stats/streaks — native app only; the web tier collects nothing.
  Purchase/entitlement status (native only) is tracked by RevenueCat, not
  stored directly by us. **Payment details never touch our systems at
  all** — Apple and Google are the merchant of record for the one-time IAP;
  card data, billing, and refunds are handled entirely by their stores.
- **Secret management:** Supabase project URL + anon key, and the
  RevenueCat public SDK key, via environment variables (`.env`, gitignored).
  No service-role/secret key needed client-side — there's no custom backend
  to hold one. EAS secrets handle build-time env injection for iOS/Android
  builds.
- **AuthN / authZ model:** Supabase Auth, magic-link (passwordless email)
  sign-in — native app only. Authorization enforced via Postgres row-level
  security: a user can read/write only their own stats/streak rows; the
  word-of-day table is public-read for today's row only (past/future rows
  locked), readable by both web and app. Purchase entitlement is authorized
  separately, by RevenueCat, gating access to the native app's account/
  stats features.
- **Dependency / supply-chain hygiene:** GitHub Dependabot security alerts
  enabled; flagged advisories reviewed and patched manually. No automated
  dependency-update PRs yet — not worth the noise at solo/hobby pace.
- **Compliance obligations:**
  - GDPR's right to erasure applies to any EU users regardless of project
    size. Since only the native app collects email, v1.0.0 ships a
    self-service "delete my account" action there (cascades to stats/
    streak rows) rather than a manual process. The web tier has no
    accounts, so no GDPR exposure there at all.
  - Data minimization: only email is collected (native app only), nothing
    beyond what auth requires.
  - **App Store "Privacy Nutrition Label" (Apple) and "Data Safety" form
    (Google Play)** are required at submission time — both stores require
    declaring what data the app collects (email, purchase history via
    RevenueCat) before listing.
  - General audience — not directed at children, so no COPPA-specific
    handling.
  - Refunds are handled entirely by Apple/Google per their own policies —
    not something we build or process ourselves.

---

## Keeping this handbook alive

- **Review cadence:** on demand — revisited whenever a decision here is
  challenged or a Foghorn capability orb affecting it is reworked, not on a
  fixed schedule (hobby pace).
- **Ownership:** Ben Griffiths, whole document — solo project.
- **Removing a section:** delete it and its guidance text; leave one line
  saying where that concern is tracked instead (a tool, a separate doc, "not
  applicable to this project").
