# API, workers and Python

## Handlers only translate

- Read input, resolve identity, call one operation, shape the reply.
- Webhooks and workers too. Never a second copy of the use case.

```python
# bad: the rule lives in the route
if order.status == "paid" and order.shipped_at is None:
    ...

# good: a named, pure rule
ensure_order_can_be_cancelled(order)
```

## Endpoint shape

| Rule | Good | Bad |
|---|---|---|
| Version in the path | `/api/v1/lists/{id}/items` | `/getItems?list=1` |
| Strict input | unknown field is refused | silently ignored |
| Owner from the token | taken from auth | `owner_id` in the body |
| Lists are an object | `{"items": [...]}` | a bare array |
| One error shape | `{"error": {"code", "message"}}` | a different shape per route |
| Status means something | `422` rule broken, `404` not yours (never `403`) | `200` with `success: false` |
| Errors mapped once | at the app boundary | `try` in every route |

A delete or bulk change has a test that its neighbour survives.
A feature flag that is off hides the data and refuses the write. Test both.

Refuse a caller before reading the body.

Decide each of these for every new endpoint, and record the choice in docs/DOMAIN.md, "none" included:

- Pagination (`limit`, `cursor`) and a maximum size.
- Rate limit, and quota if it costs money.
- Idempotency for a create that may be retried.
- Only additive changes. Removing or renaming a field needs a new version.

## Operations and rules

- The operation reads like a workflow.
- Split a growing service by capability or use case, not by method count.
- Business rules are named, pure, testable functions.
- Rules never hide in serializers or queries, or repeat as near-identical conditions.
- Rules never read env or do I/O.
- Keep domain decisions apart from infrastructure. Repositories and adapters only do I/O.
- Keep the repo's structure.
- A simple operation is one feature function. No four layers, pass-through service, domain layer for basic CRUD,
  `BaseService`, generic CRUD framework or DI container.

## Security and errors

- Authorize the object on the server.
- Never trust a client's ID, ownership claim or permission. The owner comes from auth.
- Never build SQL or shell commands from input.
- CORS names real origins.
- Separate expected refusal from infrastructure failure. Map errors once, at the boundary.
- Log IDs and codes for debugging, never customer data.

## Writes and outside calls

- One operation owns commit and rollback. Helpers never commit.
- No session shared across requests. Close and pool connections.
- A transaction alone does not stop read-modify-write races: use a constraint, conditional update, lock or version.
- Every outside call has a timeout.
- Retry only transient failures, a bounded number of times, in one layer.
- A timeout means unknown, not failed. Never retry a write unless it is idempotent.
- Remote success, then local failure: say how it is noticed and fixed without doing it twice.
- Never call something atomic or exactly-once unless it is.

## Python

- Pydantic for data from outside, dataclasses inside, enums for states.
- Do not copy every entity into request, domain and storage types.
- Raise domain exceptions. Rules never import the web framework.
- Plain functions and constructor arguments. No DI container, deep inheritance, metaclass or decorator magic,
  and no local imports hiding a cycle.
- No mutable default arguments.
- Time-zone aware datetimes.
- No `assert` for validation or authorization.
- No `eval` or pickle on untrusted input. Never swallow unexpected errors.
- `uv`, Ruff, pytest and the repo's type checker. Never replace a working toolchain.

## Done when

- Tests cover the refusals where they apply: not yours, invalid, duplicate, partial failure, concurrent writes.
- A guarantee is checked in stored data. A mocked repository proves nothing about the database.
