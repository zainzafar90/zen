# Statechart machines

**Goal:** one pure table of states and events, proven by search, enforced where the data is stored.

## Spot the hidden machine

- A status with 3+ values.
- A final state that must never change.
- Booleans or nullable timestamps that together mean a state (`isPaid`, `approvedAt`, `voidedAt`).
- `status ==` checks spread over handlers, jobs, retries and clean-ups.
- Buttons with their own conditions.
- One status written from several places.
- Symptoms: double posting, a stale write winning, an illegal jump under retries or concurrency.

Skip a plain active/archived toggle with no side effects or rules.

## Reviewing existing code

- Read only.
- Find every write of the field and every condition on it.
- Build the state by event table from what the code does, with `file:line`.
- Report: unguarded writes, moves out of final states, unreachable states, dead ends, retries not replayed,
  side effects outside the transaction, the same rule in two places.
- Mark what you inferred.

## Build: all four layers, in order

### 1. Pure machine (`<entity>.machine.ts`, `<entity>_machine.py`; no I/O)

- `State`, `Event`, `GuardContext`, `terminalStates`.
- One map: `(state, event, ctx)` gives `{ from, to, event, effects }` or `InvalidTransitionError`.
- Named events with guards, never bare `from -> to` lists.
- `transition(state, event, ctx)` and `getAllowedEvents(state, ctx)`. The API and the buttons share them.
- Derived statuses (`partially_paid`) come from the numbers (`balanceDueMinor`), never from the caller.

```ts
/* bad */
if (invoice.status !== 'void') invoice.status = 'paid';

/* good */
const { to } = transition(invoice.status, 'pay', { balanceDueMinor });
```

### 2. Tests

Write the matrix **and** the search in the same change. A machine without the search is not finished.

- **Matrix:** every state against every event. Allowed moves succeed, all others are refused.
- **Actors:** every rule about who may act, run as each actor. Check what each step overwrites.
- **Search (`checkStatechart`):** breadth-first from the initial states.
  - Fail on: an unreachable state, a non-final state with no way out, a move out of a final state, a broken
    invariant.
  - Print the shortest path to the failure.
  - The project writes this function; no script ships with the skill.
- **Diagram:** generate Mermaid `stateDiagram-v2` from the table. Never draw it by hand.

### 3. Atomic handler, one transaction

1. Look up the idempotency key `(account_id, scope, key)`. A retry replays the stored reply, not a `409`.
2. Lock the rows (`SELECT ... FOR UPDATE`, children in ID order).
3. Call `transition()`. No second status check inline.
4. Compare and swap: `UPDATE ... SET status = $next WHERE id = $id AND status = $from`. 0 rows is a `409`.
5. Commit side effects (ledger, stock) and the idempotency record together.

### 4. Database guards

- A `BEFORE UPDATE OR DELETE` trigger that blocks leaving a final state.
- `CHECK` constraints tying status to numbers (`paid` needs `balance_due_minor = 0`).

**Firestore** has no triggers or row locks:

- Read and write in one transaction, or write with a `last_update_time` precondition.
- Create the idempotency document create-only.
- Server SDKs skip security rules, so every writer must call the machine, and tests prove the final states.

## Excuses that do not hold

| Excuse | Reality |
|---|---|
| "A `Record<Status, Status[]>` map is enough" | It hides the event, skips guards and drifts. |
| "`UPDATE ... WHERE status` handles retries" | A retry after commit gets a false `409`. |
| "The app already checks final states" | Scripts, migrations and new routes skip the app. |
| "A few happy-path tests cover it" | They miss dead ends, unreachable states and illegal moves. |

## Done when

- Build: all four layers are in, the matrix and search pass, the diagram is generated.
- Review: the report is written, and inferred parts are marked.
