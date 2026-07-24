## Description

_What this feature does and the user-visible value it delivers._

## Acceptance criteria

- [ ] ...
- [ ] ...

## Work breakdown

_This orb's recipe, from a light Draft to Delivered. This is a starting point,
not a fixed script — adjust the checklist as it makes sense for this orb, but
always keep the Scope → Build → Review cycle. Elaborate each phase's tasks as
you go: Scope turns a rough idea into an implementation-ready plan; Build and
Review are then just working the list._

### Scope (draft)

- [ ] Elaborate the description and acceptance criteria above to implementation-ready detail
- [ ] Break the work into concrete tasks and list them under Build
- [ ] Identify dependencies and link them (`orb link <id> --needs <id>`)
- [ ] Set this orb's properties (value, effort, owner, release, ...)
- [ ] Move to ready: `orb move <id> ready`

### Build (ready → in-progress)

- [ ] Build the feature
- [ ] Move to review: `orb move <id> in-review`

### Review (in-review)

- [ ] Verify against the acceptance criteria above (tests, review)
- [ ] Passes → `orb move <id> done`. Fails → fix it, `orb move <id> in-progress`, and repeat Build → Review
- [ ] Commit the changes to the current branch and push

## Notes

_Design decisions, open questions, links to related orbs._
