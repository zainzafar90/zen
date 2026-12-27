---
name: zen-lean
description: Use to simplify or clean up a change. Not a bug hunt.
---

# Lean

**Goal:** the change gets smaller, flatter and quieter. It behaves the same.

**When:** to simplify or clean up a change. Not a bug hunt.

## What to look at

- Uncommitted work (`git diff HEAD` plus untracked files).
- None? The branch diff. None? What the user names.
- Touch only changed code and what it calls.
- Other problems, bugs included, get one line under "Noticed".
- Before building onto messy code, subtract first.

## Steps

1. List every change: `file:line`, what.
2. Apply them.
3. Run lint, types and tests. Revert what breaks them. A check that could not run is reported as not run.
4. `git add -N` new files so the diff counts them.
5. Report line counts before and after, and what you left.
6. Commit nothing.

## Cut

**Not needed**

- Unused parameters, dead branches, speculative checks, code "for later".

**Already exists**

- In the repo, standard library, platform or an installed dependency.
- Never add a dependency.
- The replacement differs for any input? Keep the code and note it.

**Layers**

- Layers that only pass through, even with several callers.
- One-use wrappers.
- Chains deeper than 3.
- A flag drilled through types. Resolve it at the edge.
- The same rule decided in two places.
- Raw database or wire shapes leaking inward.

**State and flow**

- Mutable state: pull it down (pure return, then local, field, module, global).
- Nesting: flatten with early returns. Merge duplicate branches.
- State that can be derived.
- Repeated work in a loop.
- The same request sent twice.

A new reader should answer in 30 seconds: where does this come from, and what can change it?

## Comments

Apply the comment rules in `zen-standards`. Delete the rest: narration, repeated names or types, banners, "Added X",
commented-out code, signature docblocks. Never edit a file only to restyle.

## Never cut

- Input validation.
- Error handling against silent failure or data loss.
- Security and accessibility.
- Public behaviour.
- Anything the user asked for.

## Done when

- Every listed change is applied or reverted.
- Checks ran, or are reported as not run.
- Line counts and what you left are reported.

Some ideas come from pstack and ponytail. Both MIT, see `LICENSES.md`.
