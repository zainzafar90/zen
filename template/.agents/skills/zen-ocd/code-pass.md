# OCD code pass

**Goal:** find where the repo disagrees with itself or with `zen-standards`.

A logic bug you trip over gets one line under Bugs. Do not hunt for more (`zen-blind-judge` does).

## Steps

1. Read `AGENTS.md`, `CLAUDE.md` and decision records. What they settle is not a finding. Load `zen-standards`.
2. From the repo root run `bash <this skill folder>/audit-code.sh`. (`audit-code.test.sh` tests it.)
3. Run the repo's lint, types and tests. Red or missing is a finding.
4. App running: run `audit-page.sh` on the main endpoints for TTFB. Output from either audit is a lead.
5. Take the best-kept feature as the yardstick and compare the rest with it.
6. Report as in `SKILL.md`, with `Proof:` (`file:line` or output) for `Shot:`. A weakened test is `blocks polish`.

## Compare

Every rule in `zen-standards` applies. On top, look for what only shows across files:

- The same files beside each feature.
- One word per concept in database, API and web. The database's word wins. Field names and casing match.
- One route shape, one error, pagination and validation style. Every route says who may call it.
- No query or call in a loop. Filtered and sorted columns are indexed.
- One way to fetch, build forms and show errors. No third copy of a primitive.
- Client types match real responses. Every endpoint has a caller. Env names agree with deploy config.
- Real errors are shown in plain words.
- Prices, limits and plans in one place. No fake data on a real screen.
- Debug code, dead files and dependencies, ownerless TODOs, skipped or weakened tests, failing README commands.
