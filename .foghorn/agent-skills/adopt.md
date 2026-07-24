---
description: Mine an established project's history into a baseline feature/capability inventory, then apply it via `foghorn adopt apply`.
---

# Adopt: bootstrap Foghorn onto an established project

This is a **one-time, backward-looking** step (fea-031): `foghorn init` gives you an empty
scaffold, fine for greenfield work, but adopting the method on a product that already exists
leaves a model that doesn't connect to its past. `adopt` reverse-engineers that product's
*existing* feature/capability inventory from its history, so the model describes the whole
product at adoption time — not just work done since. From here on, new work uses the regular
Foghorn method; this skill runs once per project.

## 1. Make sure the project is initialized

If `.foghorn/` doesn't exist yet, run `foghorn init` first (idempotent — safe to run even if it's
already there).

## 2. Mine the repo's history

Read broadly before writing anything down:

- **README / docs** — the product's stated purpose and user-facing capabilities.
- **CHANGELOG** (if one exists) — what shipped, and roughly when.
- **git tags / `git log --oneline`** — release cadence and major milestones. Do **not** turn
  individual commits or changelog lines into orbs — see coarseness, below.
- **Code layout** — top-level modules/packages/directories often map directly onto capabilities
  or features.

## 3. Distill a *coarse* inventory — fea + cap only

- **One orb per user-visible feature** (`kind: feature`) — a vertical slice someone outside the
  team would recognise (e.g. "user authentication", "CSV export").
- **One orb per foundational capability** (`kind: capability`) — a horizontal, usually
  non-user-visible pillar that features are built on (e.g. "data storage layer", "CI pipeline").
- **Never** one orb per commit, PR, or changelog line. If you're tempted to mint dozens of orbs,
  zoom out — this is a product inventory, not a history replay.
- **Historical defects and changes are not minted.** They're past flow, not current product
  surface — useful context for understanding the product, but out of scope for the plan
  (`foghorn adopt apply` only ever mints `feature`/`capability` orbs).
- **Links stay empty.** `needs`/`extends`/`affects` can't be inferred reliably from history alone;
  leave them out of the plan and link later, by hand, as new work references the inventory.
- Write each orb's `description` as a short paragraph capturing what it does *today*, in your own
  words — not a changelog dump or a list of commit messages.

## 4. Write the plan

Write `.foghorn/adopt-plan.yaml` — the default path `foghorn adopt apply` reads. Schema:

```yaml
release:
  id: v1.4.0                 # required — the product's current version, as a Foghorn release id
  name: Baseline              # optional
  delivered: 2026-01-15       # optional, ISO YYYY-MM-DD — defaults to the apply date if omitted
orbs:
  - kind: feature             # required: feature | capability
    title: User authentication # required
    description: |             # optional freeform Markdown
      Email/password sign-in with session cookies; no SSO yet.
    tags: [auth]                # optional
  - kind: capability
    title: Data storage layer
    description: |
      Postgres-backed persistence with a repository-per-entity pattern.
```

Only `release.id` and each orb's `kind`/`title` are required — everything else is optional.

## 5. Stop here — this is the human review gate

**Do not run `apply` yet.** Show me the plan (or its path) and wait for my review. I may prune,
merge, split, reword, or drop entries by hand before anything touches the model — nothing is
written to `.foghorn/orbs/` or `.foghorn/releases/` until I say go.

## 6. Apply

Once I confirm: `foghorn adopt apply` (or `foghorn adopt apply <path>` if the plan lives
elsewhere). This mints a single `delivered` baseline release at `release.id` and one `delivered`
orb per plan entry, allocated to it — a snapshot of "the product as of adoption," not a
reconstructed history. Minted orbs carry no fabricated timestamps or transition log; the only
historical fact recorded is the release's delivered date.

It's safe to re-run: a second `apply` reuses the existing baseline release and skips any orb
whose title (case-insensitive) already exists, so fixing a typo in the plan and re-applying won't
create duplicates.

Report what was minted — the release id, and each created orb's id + title — and anything
skipped.
