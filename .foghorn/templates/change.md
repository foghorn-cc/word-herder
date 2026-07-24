## Summary

_What is changing._

## Rationale

_Why this change is needed._

## Impact

_What this affects — link the affected orbs with `orb link <id> --affects <id>`._

## Work breakdown

_This orb's recipe, from a light Draft to Delivered. This is a starting point,
not a fixed script — adjust the checklist as it makes sense for this orb, but
always keep the Scope → Build → Review cycle. Elaborate each phase's tasks as
you go: Scope turns a rough idea into an implementation-ready plan; Build and
Review are then just working the list._

### Scope (draft)

- [ ] Break the change into concrete tasks and list them under Build
- [ ] Identify affected orbs and link them (`orb link <id> --affects <id>`)
- [ ] Set this orb's properties (owner, release, ...)
- [ ] Move to ready: `orb move <id> ready`

### Build (ready → in-progress)

- [ ] Apply the change
- [ ] Move to review: `orb move <id> in-review`

### Review (in-review)

- [ ] Verify the affected behaviour (tests, review)
- [ ] Passes → `orb move <id> done`. Fails → fix it, `orb move <id> in-progress`, and repeat Build → Review
- [ ] Commit the changes to the current branch and push

