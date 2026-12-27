---
name: zen-architect
description: Use before building a feature, when asked how to build or to stress-test a design, before changing unfamiliar code, schemas or contracts, and when building or reviewing statuses, multi-step flows or approvals (state machines, flags or timestamps acting as states, double posting, illegal transitions, status races).
---

# Architect

**Goal:** agree the shape in real types and call sites before writing code. Spend care on what is hard to undo.

**When:** before a feature, a design question, a risky change, or anything with statuses.

## Talking about an idea

- Give one recommendation and a short discussion.
- No code until the user says yes.
- Long material goes in a document the user can scan, not in chat.

## Design, in this order, before new files

1. **Call sites.** 2 to 4 snippets of real callers: screen, worker, report, undo. Not tables or endpoints first.
2. **Types.** Illegal states cannot be built. A field that belongs to one state exists only in that state.
3. **Pure core, I/O edge.** Validation, math and state changes are pure and only describe side effects.
   A thin shell does locking, storage and outside calls.
4. **Doors.** Mark what is hard to undo: stored shapes, money, who can see what, public contracts, final states.
   Keep the rest cheap.
5. **First slice.** The smallest end-to-end path that proves the shape in real tests.

```ts
/* bad: a draft can have paidAt */
type Invoice = { status: 'draft' | 'paid'; paidAt?: Date };

/* good: only a paid invoice has it */
type Invoice = { status: 'draft' } | { status: 'paid'; paidAt: Date };
```

## Before changing unfamiliar code, or removing a safeguard

- Read only.
- Trace it from entry to storage with `file:line`.
- Find why it exists (`git log -S`, `git blame`, docs, tests), or say "no history found".
- List every consumer.
- Keep what you saw apart from what you infer.

## Before changing a schema, contract, enum, auth rule or shared helper

Search the whole repo. Report a table: layer, `file:line`, `BROKEN`, `MIGRATE`, `SAFE` or `UNVERIFIED`, action.

Never skip a layer:

- code callers
- stored documents, queries and indexes
- API, webhook and queued payloads already saved
- the web app's types, status maps and caches
- old and new versions running together (expand, backfill, then contract)
- scripts, CI and env

A passing type check proves none of these. Give the rollout order, and what cannot be checked from the repo.

## Statuses or steps

- Building or reviewing statuses, steps or approvals: read `references/statechart-machines.md` first.
- This counts even when no one calls it a state machine: flags, timestamps, scattered `status ==` checks.

## Stress-testing a spec or risky diff

Read only. Try to break it:

- Is this the right operation at all?
- What coupled state is left stale?
- Two callers at once, a crash between writes, a retry after commit?
- Another user's data; empty, zero, negative?
- Where does it drift from the spec?

Report in this order:

1. Proven blockers: location, steps that break it, smallest fix.
2. Gaps.
3. What only the user can answer.

No praise, and nothing you did not trace.

## Done when

- A design: call sites, types, doors and first slice are shown. One that touches data, money, sign-in or
  several apps also needs the user's yes; any other does not.
- A check or review: you traced everything you report.

Some ideas come from pstack. MIT, see `LICENSES.md`.
