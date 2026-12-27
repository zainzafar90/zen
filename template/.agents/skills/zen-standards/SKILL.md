---
name: zen-standards
description: Use before adding, changing, fixing or reviewing any code, however small (endpoints, components, hooks, types, comments, file names, spacing; API, React, TypeScript, Python).
---

# Standards

**Goal:** a change that reads top to bottom, names its business rules and is proven.

**When:** before adding, changing, fixing or reviewing any code.

## Steps

1. Read the repo's instructions, nearby code and tests. The repo's `AGENTS.md` or `CLAUDE.md` wins over these pages.
2. Name the callers and the rules that must stay true.
3. Follow the rules below, plus only what the change touches:

| You touch | Read |
|---|---|
| API handlers, auth, stored data, webhooks, workers, outside calls | `references/backend.md` |
| UI, React, state, forms, accessibility | `references/web.md` |
| TypeScript | `references/web.md`, the TypeScript section |
| Python | `references/backend.md`, the Python section |
| Status fields, multi-step flows, approvals | `zen-architect`, its `references/statechart-machines.md` |

Write boring, concrete code. Correct first, then readable, owned, changeable, testable. Abstraction comes last.

## The change

- Make the smallest change.
- Keep moves, clean-ups and behaviour changes separately reviewable. Move old files only when asked.
- Test the behaviour before a risky restructure. Test behaviour, not private structure.
- Remove code your change made dead. Keep a shim only for a named caller.
- Asked only to review: give findings, no edits.
- A rule and the code disagree: say so. Do not copy the bad pattern.
- Keep public APIs, payloads, permissions, defaults and errors unless the change means to alter them. Say which did.
- Nothing here allows a new dependency or tool. Use the lockfile's package manager (pnpm if new).

## Files and folders

- **200 lines per file, hard limit**, every language and file type. Split by responsibility before crossing it.
  Other pages may tighten this, never loosen it. One exemption: `zen-ocd/audit.js`, pasted into the page whole.
- One concept and one main job per file.
- Split when owners or reasons to change differ, not by syntax. Constants, types, parsing and validation of one
  thing can stay together. Do not scatter one concept over tiny files.
- Folders by feature, not by type. About 15 files before splitting.
- Feature rules, types and helpers live with the feature. Share only what is truly generic.
- No `utils`, `helpers`, `common`, `misc` or `manager`. A narrow shared module (`format-currency.ts`) is fine.
- No empty architecture: base services, speculative interfaces, deep inheritance, registries, event buses.
- A little duplication beats the wrong abstraction. Extract on the third copy.
- Entry points only handle their boundary. Decisions live in owned, testable code, not in handlers,
  serializers, rendering or repeated conditions.

## Functions

- One function, one operation. The main path reads top to bottom.
- Pure by default: values in, values out. I/O and mutation stay at the edges.
- No global mutable state outside one named owner.
- Pass dependencies in, or use the framework's way.
- Guard clauses and shallow nesting. **Two levels is a review signal**, not a hard limit.
- Braces and multiline bodies always. No one-line guards. No nested ternaries.
- Extract only when the name explains a real idea. A vague `handle`, `process` or `finalize` helper that only
  shortens the caller is worse than inline code.

Guard first, success path last:

```python
# bad: two different failures both return None
def reserve(store, user, room_id, hour):
    room = store.find_room(room_id, user)
    if room:
        if 0 <= hour < room.open_hours:
            return store.reserve(room.id, hour)


# good
room = require_room(store, room_id, user)
ensure_room_open(hour, room.open_hours)

return store.reserve(room.id, hour)
```

Pure means the caller brings the clock, the random value and the data:

```ts
/* bad */
export const isExpired = (expiresAt: number) => expiresAt < Date.now();

/* good */
export const isExpired = (expiresAt: number, now: number) => expiresAt < now;
```

## Naming

- Names show intent and name the business thing. Booleans start `is`, `has`, `can`.
- Good: `canCancelOrder`, `calculateRefund`. Bad: a repeated condition, `processData`.
- Name decisions, not every expression.
- One word per concept everywhere: screen, API, code and glossary. New words join the glossary.
- Longer scope, longer name.
- File names carry the domain: `invoice-export.service.ts`, not `service.ts`.
- kebab-case; Python snake_case.

## Spacing

- Blank line after imports and before `return`.
- Blank lines around every function, class, type, interface and export.
- Blank lines around `if`, `for`, `while`, `try` and `switch`, and after a group of declarations.
- Where a lint rule exists, enforce it, added in its own whitespace-only PR. Elsewhere (inside Python
  functions), space by hand.
- After autofix, rewrite one-liners it broke. No doubled blank lines.
- Never copy cramped code. Keep intentional section spacing.
- Tell subagents these rules, not "match the style".

## Comments

- Only when removing it would let someone break the code.
- Never narration or history; git has it. A better name beats a comment.
- No routine docstrings. Keep public-contract docs, legal notices, owned TODOs and tool directives.
- `/* */` (`#` in Python and shell), **10 words or fewer**, naming the constraint.
- For a critical rule, record rule, owner, protection and tests the way the repo already does.

```ts
/* bad: here we check whether we already handled this event */
/* good: */ /* webhooks retry; dedupe by id */
```

## Safety

- Validate untrusted input at its boundary.
- Keep absent, empty, zero and failed distinct.
- Money in integer minor units or decimal. Keep units and time zones.
- Never show a failure as success, an empty list or a default.
- Read and validate config in one place. Fail early.
- Anything sent to a client is public.
- Never commit or log secrets.
- Never weaken a check, type or test to go green.

## Done when

- The main path reads top to bottom and decisions are named.
- Every file keeps the 200-line rule above.
- The repo's lint, types, tests and build ran.
- The report ends with `Not done:`, one line for each step skipped or unable to run (a test, lint, types, a browser
  check `zen-verify` asks for): why, and how to get it done (by you now, or by the user). `Not done: nothing` if none. Finish
  the rest; do not wait for an answer.
- A bug fix has a test that failed first. A new feature ships with its tests.
- You read your diff for stray files, suppressions, weakened tests and stale docs.
- You reported the change, behaviour differences and checks run.
- In a review, bugs are listed apart from preferences.
