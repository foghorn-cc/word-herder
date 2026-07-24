---
description: Finalize and ship a Foghorn release — doctor → freeze → version bump → deliver → build distributables → commit → PR/merge → tag.
argument-hint: <version, e.g. v1.7.1>
---

Release: $ARGUMENTS

Drive release **$ARGUMENTS** from "all its orbs are done" to "tagged on `main` with
distributables built". Mutate Foghorn state **only via the CLI** (`npm run cli -- release ...`)
so lifecycle/history stay honest, and **stop for my sign-off** before anything outward-facing
(the PR merge and the tag). Work top to bottom; don't skip a gate.

Throughout, let `<ver>` = `$ARGUMENTS` (e.g. `v1.7.1`) and `<num>` = the same without the
leading `v` (e.g. `1.7.1`). Get the release's human name from `npm run cli -- release show <ver>`
— you'll reuse it in the commit, PR, and tag.

## 1. Doctor — is it deliverable?

Run `npm run cli -- release doctor <ver>` and resolve every blocker it names:

- **"release is active; freeze it"** — expected; you'll freeze in step 2. Leave it for now.
- **A cancelled orb is allocated** (e.g. one superseded by another) — it doesn't belong in the
  shipped set: `npm run cli -- release deallocate <ver> <orb-id>`.
- **An orb is not done** (`draft`/`ready`/`in-progress`/`in-review`) — do **not** force it. Either
  finish it (work it through `/work <orb-id>`) or, if it's genuinely out of this release,
  deallocate it — **ask me which**.

Re-run `release doctor <ver>` until the *only* remaining item is the freeze.

## 2. Freeze

`npm run cli -- release freeze <ver>`, then `release doctor <ver>` once more — it must now print
**deliverable**. (If you need to change scope after freezing, `release unfreeze <ver>`, fix, and
re-freeze.)

## 3. Bump the version (one place, then propagate)

The version lives only in the root `package.json`. Edit its `"version"` to `<num>`, then
`npm run sync-version` (propagates into every `packages/*/package.json` and the `ENGINE_VERSION`
literal in `packages/engine/src/version.ts`). Confirm with `npm run sync-version:check` →
"All versions in sync at <num>". Never hand-edit sub-package versions.

## 4. Deliver

`npm run cli -- release deliver <ver>`, then `release show <ver>` to confirm the release is
`delivered` and every orb flipped to `delivered`. `delivered` is immutable — this is the point of
no return for the model, so make sure doctor was green first.

## 5. Build the distributables (every shippable package)

Rebuild so the artifacts carry `<num>`, then build both distributables:

- **VS Code extension (.vsix)** — `npm run package:extension`. Produces
  `packages/extension/dist/foghorn-<num>.vsix`. This bundles the extension host + webviews **and**
  the `@foghorn/store` asset bundles (orb templates + agent-skills). Sanity-check it contains them:
  `unzip -l packages/extension/dist/foghorn-<num>.vsix | grep assets` should list
  `extension/assets/{templates,agent-skills}/`.
- **Standalone CLI (.exe)** — `npm run package:cli-exe`. Produces `packages/cli/dist/pkg/exe/foghorn.exe`
  with its sibling `packages/cli/dist/pkg/assets/` (both must ship together). Sanity-check:
  `packages/cli/dist/pkg/exe/foghorn.exe --version` prints `<num>`.

(`@foghorn/engine` and `@foghorn/store` are libraries consumed by the two surfaces above — they have
no independent binary, so nothing extra to build for them.) The `dist/` outputs are git-ignored, so
these artifacts are for install/testing or attaching to a GitHub Release — they are **not** committed.

## 6. Verify green

Run and confirm each is clean before committing:
`npm run build` · `npm test` · `npm run lint` · `npm run sync-version:check`.
(A pre-existing `no-undef` lint on `packages/cli/scripts/package-exe.mjs` is not a release
regression — note it, don't chase it, unless it's genuinely new.)

## 7. Commit

Stage the version bumps and the release/orb state files (`package.json`, every
`packages/*/package.json`, `packages/engine/src/version.ts`, `.foghorn/releases/<ver>.md`, the
released orbs' `.md`). Also `git status --short` for any other in-flight changes (e.g. draft orbs
being refined) and include them or ask — don't assume they're out of scope. Commit with the repo's
release convention:

```
Release <ver>: <release name>
```

## 8. Push, PR, merge — onto `main`

- Push the current branch: `git push`.
- Open the PR: `gh pr create --base main --head <current-branch>` with a title of
  `Release <ver>: <release name>` and a body summarising the delivered orbs + release mechanics.
- **Pause for my sign-off here** (Approve / hold) — merging to `main` is outward-facing.
- On approval: `gh pr merge <n> --merge`, then `git fetch origin` and confirm `origin/main`'s tip
  is the merge commit.

## 9. Tag the release on `main`

Annotated tag on the **merge commit** (get its oid from the fetched `origin/main`):

```
git tag -a <ver> <merge-commit-oid> -m "Release <ver>: <release name>"
git push origin <ver>
```

Confirm with `git show <ver> --stat --no-patch`.

## 10. (Optional) Publish a GitHub Release with the artifacts

If I want the build outputs distributed, create a GitHub Release from the tag and upload both
distributables as assets:

```
gh release create <ver> \
  packages/extension/dist/foghorn-<num>.vsix \
  packages/cli/dist/pkg/exe/foghorn.exe \
  --title "Release <ver>: <release name>" --notes "<summary>"
```

---

Report the final state plainly: release `delivered`, PR # and merge commit, tag pushed, and the
exact paths of the built `.vsix` and `.exe`. If any gate failed, say so with its output rather than
declaring success.
