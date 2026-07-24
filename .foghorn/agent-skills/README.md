# Foghorn agent skills

This folder holds **optional** agent instructions that Foghorn ships to help you drive
orbs through their lifecycle with an AI coding agent. They are deployed here by
`foghorn init` and are **not** wired into any agent automatically — Foghorn keeps them in
its own `.foghorn/` domain rather than writing agent-specific config (like `.claude/`) for
you. Nothing here is required for Foghorn itself to work; apply what you find useful.

## What's here

- **`work.md`** — the Foghorn "work an orb" workflow: interviews you to scope an orb at
  `draft`, works its Build checklist at `in-progress`, then reviews it and gets your
  sign-off. It mutates state only via the CLI (`foghorn orb ...`) so lifecycle/history
  stay honest.
- **`adopt.md`** — a one-time, backward-looking bootstrap for an *established* project:
  mines README/docs, CHANGELOG, git tags/log, and code layout into a coarse
  feature/capability inventory plan, stops for your review, then hands off to
  `foghorn adopt apply` to mint a baseline release and its orbs.

## Applying a skill to your agent

These files are plain Markdown, so any agent can consume them. Apply them by hand:

- **Claude Code** — copy a skill into your project's `.claude/commands/` (or
  `~/.claude/commands/` for all projects) to get it as a slash command, e.g. for `work.md`:

  ```sh
  mkdir -p .claude/commands && cp .foghorn/agent-skills/work.md .claude/commands/work.md
  ```

  (Same for `adopt.md` → `/adopt`.) Each uses Claude Code's `description` / `argument-hint`
  frontmatter and `$ARGUMENTS` placeholder where relevant; other agents can ignore or adapt those.

- **Other agents** — paste `work.md`'s instructions into your agent's custom-command /
  skill / rules mechanism, substituting your orb id wherever `$ARGUMENTS` appears.

Copies you make are yours to customise — `foghorn init` only ever writes files here that
are missing, so re-running it never clobbers your edits.
