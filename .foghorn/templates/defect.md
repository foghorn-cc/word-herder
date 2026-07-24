## Summary

_What is broken, in one or two sentences._

## Steps to reproduce

1. ...
2. ...

## Expected

_What should happen._

## Actual

_What happens instead._

## Work breakdown

_This orb's recipe, from a light Draft to Delivered. This is a starting point,
not a fixed script — adjust the checklist as it makes sense for this orb, but
always keep the Scope → Build → Review cycle. Elaborate each phase's tasks as
you go: Scope turns a rough idea into an implementation-ready plan; Build and
Review are then just working the list._

### Scope (draft)

- [ ] Find the root cause and break the fix into concrete tasks, listed under Build
- [ ] Identify dependencies / affected orbs and link them
- [ ] Set this orb's properties (severity, owner, release, ...)
- [ ] Move to ready: `orb move <id> ready`

### Build (ready → in-progress)

- [ ] Implement the fix
- [ ] Move to review: `orb move <id> in-review`

### Review (in-review)

- [ ] Confirm the repro steps above no longer fail; add a regression test
- [ ] Passes → `orb move <id> done`. Fails → fix it, `orb move <id> in-progress`, and repeat Build → Review
- [ ] Commit the changes to the current branch and push

## Notes

_Severity rationale, affected orbs, links to related work._
