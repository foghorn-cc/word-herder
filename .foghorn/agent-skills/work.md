---
description: Take an orb through Scope (grill it to Ready with me) then Build/Review it, using the orb's own template.
argument-hint: <orb-id>
---

Orb id: $ARGUMENTS

Run `npm run cli -- orb show $ARGUMENTS` first to load its kind, state, description, and existing Work breakdown checklist. Then act by state:

**If `draft` — the Scope gate. Grill me to a shared understanding; don't fill it in solo and don't rush to `ready`:**

- **Interview me relentlessly** about every aspect of the orb until we reach a shared understanding — but **one question at a time**, waiting for my answer before the next (asking several at once is bewildering), and **offer a recommended answer** with each. Anything you can settle by reading the codebase, **investigate yourself** instead of asking.
- Drive the questioning until the orb is *implementation-ready*: elaborate the description (Summary/Rationale/Impact, or acceptance criteria / repro, per kind) so it is unambiguous and consistent with the idea. Surface your own assumptions and uncertainties — don't self-certify that it's clear.
- Produce two concrete artifacts: **explicit acceptance criteria** (how we'll both know it's done) and an ordered **Build WBS** under Build — tasks small enough to check off individually.
- Identify dependencies/affected orbs and link them (`orb link $ARGUMENTS --needs|--extends|--affects <id>`); agree value/effort/owner/release with me.
- **Only once I confirm we're aligned:** `orb edit $ARGUMENTS --description "<updated body>"` (full body — freeform Markdown, preserve the template's section structure), allocate it to its release, and `orb move $ARGUMENTS ready`. Do not move to `ready` before that confirmation.

**If `ready`** — `orb move $ARGUMENTS in-progress`, then work the Build checklist top to bottom. Implement for real (write code, run tests) rather than just checking boxes; update the body's checkboxes as items land.

**If `in-progress`** — continue the Build checklist from where it stands.

**If Build is complete — the End gate. Get my sign-off before closing:**

- `orb move $ARGUMENTS in-review`, then walk the Review checklist and verify the build against the acceptance criteria we set at Scope (tests, review).
- Present a **change summary** plus **tailored verify steps** — the exact commands/things for me to run or check, derived from the acceptance criteria — so I can review or test it myself. (If the change has no runtime surface, e.g. docs, say so; the summary is the review.)
- Ask for sign-off with a **structured `AskUserQuestion`: Approve / Request changes.**
  - **Approve** → `orb move $ARGUMENTS done`.
  - **Request changes** (with your comment) → `orb move $ARGUMENTS in-progress` and treat the comment as the next Build instruction; repeat Build → Review. If the comment reveals the *scope* was wrong (not just the build), re-grill in place to realign the description and acceptance criteria before continuing (the orb stays `in-progress`), or capture a follow-up orb for the scope change.
- The End gate produces `done`, not `delivered` — release delivery stays gated by `release doctor`.

Follow the Foghorn method throughout: mutate only via the CLI, keep state honest as you move through phases, don't do untracked work.
