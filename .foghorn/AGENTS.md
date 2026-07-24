# How-To: The Foghorn Method for AI-Agents

**Audience**: an AI coding agent operating inside a project that uses Foghorn.

This document describes the **method** — the model and the workflow — not any one surface's
exact syntax. Foghorn is exposed through more than one interface (a CLI, a VS Code extension,
maybe others later); whichever one this project uses, consult its own reference or `--help`
for exact commands. Everything below is phrased in Foghorn's surface-agnostic vocabulary
(Orb, Release, state, link) so it holds regardless of which interface you're driving.

## The model you're operating on

The unit of work is an **Orb** — one reusable type, four kinds:

| Kind         | Captures                                                                 |
| ------------ | ------------------------------------------------------------------------ |
| `feature`    | A vertical, user-visible slice of the product                            |
| `capability` | A horizontal, usually non-user-visible pillar features are built on      |
| `defect`     | Something broken that must be fixed                                      |
| `change`     | A modification to existing behavior or scope                             |

Orbs are never nested. They relate to each other through directed **links**:

- `needs` — a dependency; the target must ship no later than the source.
- `extends` — a feature specializes another feature (implies `needs`, plus records the
  specialization).
- `affects` — a defect/change points at the orb it concerns. Reference only, not ordering.

**Layering rule:** capabilities may depend on capabilities; features may depend on features
and capabilities; capabilities may **never** depend on features. Respect this when you link —
if the dependency you want to express would cross upward, the modeling is wrong somewhere
(the target probably needs its own capability-level orb), not the rule.

Orbs are allocated to **Releases**, at most one each. Allocation is membership only — it does
not change an orb's lifecycle state, and an orb with no release is on the backlog by
convention.

## The two lifecycles

**Orb:** the main line is `draft → ready → in-progress → in-review → done → delivered`.
`delivered` is set automatically when the orb's release is delivered — you never set it
directly. A few transitions bend that line rather than break it: `ready` can rescope back to
`draft`; `in-review` can bounce rework back to `in-progress`; `done` can reopen back to
`in-review`. `blocked` is reachable only from `in-progress`/`in-review` (not from `draft` or
`ready` — an orb that isn't started yet isn't "blocked," it's just not scoped or picked up),
and it's non-lossy: unblocking returns the orb to whichever of those two states it came from.
`cancelled` is reachable from every non-`delivered` state, including `blocked` itself, and can
itself reopen back to `draft`. Don't assume a transition is legal just because it seems
reasonable — if the interface refuses it, the model is telling you the real state doesn't
support the move you assumed.

**Release:** `planned → active → frozen → delivered`, with `frozen` also able to unfreeze back
to `active`, and `cancelled` reachable from `planned`/`active`/`frozen` (but, unlike an orb,
not reopenable afterward). A release activates automatically the moment its first allocated
orb enters `in-progress`. `frozen` is the delivery-prep gate: no more allocation changes, only
finishing what's already in. Delivery requires every member orb to be `done` first.

## Operating rules (always true)

- **Mutate state only through the project's real interface** — never hand-edit the files
  Foghorn stores its model in. The interface enforces the transition rules and keeps a
  transition history; a hand edit silently breaks both.
- **Keep history honest.** Don't jump straight to a later state to save a step, and don't
  backfill a checklist item as done that wasn't actually done.
- **Don't do untracked work.** If you're about to write code that isn't covered by an orb,
  stop and either find the orb it belongs to or say so before continuing.
- **Re-read the orb before acting on it.** Its state, links, and checklist may have changed
  since you last looked, especially in a session that spans a while.

## The method: Scope → Build → Review

Every orb carries this same three-phase cycle, and it maps directly onto the lifecycle states
above. If you're not told which orb to work on, find it yourself: prefer an unblocked orb with
its dependencies already `done`, and if more than one candidate is equally reasonable, present
the options with your recommendation rather than picking silently.

### Scope — while the orb is `draft`

This is a gate: don't fill in the orb solo and don't rush it to `ready`. The point is a shared
understanding between you and the human, not a document you produce alone.

- **Interview, one question at a time.** Don't front-load a list of questions — ask one,
  offer a recommended answer, wait for the response, then ask the next. Anything you can
  resolve yourself by reading the codebase, resolve yourself; don't ask what you can find out.
- **Drive toward implementation-ready**, not merely described. Elaborate the orb's body
  (summary/rationale/impact, or acceptance criteria/repro steps, depending on kind) until it's
  unambiguous. Surface your own assumptions and uncertainties out loud — don't quietly decide
  something is clear when it isn't.
- **Produce two concrete artifacts:** explicit acceptance criteria (how you'll both know it's
  done) and an ordered build checklist, broken into tasks small enough to check off
  individually.
- **Identify and link dependencies** (and anything this orb affects), and agree the orb's
  properties — value/effort/owner/release — with the human.
- **Only once the human confirms alignment**, write the updated body back, allocate it to a
  release if agreed, and transition it to `ready`. Don't transition before that confirmation —
  it's the human's call to make, not yours.

### Build — while the orb is `ready`/`in-progress`

Transition to `in-progress` and work the build checklist top to bottom. Implement for real —
write the code, run the tests — rather than checking boxes without doing the work behind them.
Update the checklist as items actually land, not in a batch at the end.

### Review — once Build is complete

This is the second gate: get sign-off before closing.

- Transition to `in-review`, then work the review checklist: verify the build against the
  acceptance criteria set during Scope (tests, review), not against a vaguer sense of "done."
- Present a **change summary** and **tailored verify steps** — the concrete things the human
  can run or check themselves, derived from the acceptance criteria — so they can review or
  test it independently rather than take your word for it. If the orb has no runtime surface
  (e.g. it's a docs-only change), say so; the summary itself is the review.
- Ask explicitly for sign-off — approve, or request changes with a comment. Don't infer
  approval from silence or from the absence of an objection.
  - **Approve** → transition to `done`.
  - **Request changes** → transition back to `in-progress` and treat the comment as the next
    build instruction; repeat Build → Review. If the comment reveals the *scope* was wrong,
    not just the build, re-open the Scope conversation in place to realign the description and
    acceptance criteria (the orb stays `in-progress`), or capture a follow-up orb for the scope
    change instead of silently widening this one.
- Review produces `done`, not `delivered` — delivery is a release-level event, gated
  separately (below). Don't tell the human the work has "shipped" just because it's `done`.

## Releases: allocation, freeze, delivery

Allocating an orb to a release only sets membership — it's independent of the orb's lifecycle
state, so a `draft` orb can already be planned into a release. Don't treat "allocated" as
"scoped" or "ready" — check the orb's actual state.

If you're asked to help finish or ship a release, the sequence is conceptual regardless of
surface: the release is frozen (locking scope so only finishing allocated work remains), its
deliverability is checked (every member orb must be `done`, no unmet dependencies, no cycles),
and only then is it delivered — at which point every member orb becomes `delivered` with it,
immutably. Don't skip ahead to "delivered" language before that check has actually passed.
Further work discovered after delivery is captured as a **new** orb (typically a `defect` or
`change`) that `affects` the original — never by reopening a delivered orb.

## Project health

Foghorn distinguishes **errors** (the model is broken or would lose data — illegal links,
layering violations, cycles) from **warnings** (valid but worth attention — a blocked orb, an
empty release, a frozen release not yet deliverable). If a health check is available, use it
before declaring things done rather than after something breaks; treat errors as blocking and
warnings as things to flag, not silently ignore.

## If the project has no orbs yet

A codebase with real history but an empty or near-empty Foghorn model hasn't necessarily just
started — it may need a one-time backward-looking bootstrap that reverse-engineers a baseline
feature/capability inventory from its existing history (README, changelog, git log, code
layout) before treating it as greenfield. Look for that bootstrap process before inventing
orbs from scratch to describe work that already shipped; if you find one, it produces a
reviewable plan a human approves before anything is written to the model — don't apply it
unilaterally.

## Recap

- Mutate only through the real interface; never hand-edit the model.
- Scope is a two-person gate — interview one question at a time, don't self-certify clarity.
- Build for real; Review verifies against the acceptance criteria set at Scope, not vibes.
- Sign-off is explicit and asked for, never inferred.
- `done` ≠ `delivered`. Delivery is a release-level gate you don't get to skip.
