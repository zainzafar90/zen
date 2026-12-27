---
name: zen-verify
description: Use to run and check the app end to end in a real browser, and before calling done a change to what a screen shows.
---

# Verify

**Goal:** show that the change works for a user. A passing build or test run does not show that.

**When:** to run the app in a real browser, and before calling done a change to what a screen shows. A
backend-only change that leaves every screen as it was needs no browser check: do not list one under `Not done:`.

If `app.md` is in this folder, read it first: how to start this repo's app and what to try.

## Pick a browser

Use the first that is loaded or can be loaded and opens the URL. Install nothing.

| Tool | For |
|---|---|
| Built-in browser pane (`mcp__Claude_Browser__*`) | default in the Claude desktop app |
| Playwright MCP (`browser_*`) | scripted interaction, console, network |
| Chrome DevTools MCP | console, network, Lighthouse, traces |
| The repo's own `@playwright/test` | no browser tool connected |

- A local `.html` file: serve it over `http://localhost`, since many tools block `file://`.
- No browser at all: say so and stop.

## Steps

1. Before opening the page, name the URL, the changed control and every way it could break.
   - Bad: "check the form renders".
   - Good: "submit empty, a bad email, a wrong password, then valid".
2. Use the changed control. Batch fills. Take a new snapshot only after navigation, submit or a dialog.
3. Wait for async results, then read them back.
4. Count requests or rows. Use a real double click, never a scripted `.click()`.
5. Check console errors and failed requests after each step.
6. Screenshot before, after and every failure.
7. A long pass can go to a subagent.

## Done when

Every item that applies passed. Run them all, even after one fails.

- Empty, invalid, very long (300+ characters).
- Two fast clicks: one effect.
- Keyboard only: Tab, Enter or Space, Escape.
- Slow or failed request.
- Loading, empty and error states.
- About 390px and desktop, light and dark.
- Runs inside another page: checked in an iframe too.
- Public page: Lighthouse, with no Core Web Vitals regression.
- No new console errors or failed requests. An error is "from before" only if the unchanged code shows it.
- A changed screen has before and after screenshots at the same width. Before comes from the base branch.
- The repo keeps browser specs: the changed flow has one saved in the repo, and it passes.

## Report

- The URL, and whether it was local, sandbox or staging.
- One line per check: PASS, FAIL or NOT RUN, with its evidence.
- Any FAIL or NOT RUN means the change is not done. After a fix, rerun the whole pass.
- A check that cannot apply is N/A with the reason.

## Never

- Claim "verified" from reading code.
- Create or delete data on a shared or remote backend.
- Put secrets or customer data in evidence.
