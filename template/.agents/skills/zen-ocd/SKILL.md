---
name: zen-ocd
description: Use for a polish or consistency pass on screens and code, or to ask if a feature is really done.
---

# OCD pass

**Goal:** find what feels unfinished, on screen and in code. Prove it, rank it, fix only what the user approves.

**When:** a polish or consistency pass, or "is this really done?"

## Rules

- No finding without proof: a screenshot for UI, `file:line` or command output for code.
- No fix before the list is approved.
- A UI fix is done when seen in a browser.
- Install nothing and change no setup without a yes.

## Pick

`$ARGUMENTS` = `[code|screens] [diff|full]`, or plain words.

- Default: both passes, one ranked list.
- **Code:** follow [code-pass.md](code-pass.md), then Report.
- **Screens:** the steps below.
- `diff`: the changed files and the screens they render. A shared component counts all its screens.
- `full`: everything.
- Neither: what the branch touches, or everything on the main branch.

## Screens

1. **Scope**
   - Read `CLAUDE.md`, `AGENTS.md` and design notes. A recorded decision is settled.
   - List every surface: pages, dialogs, menus, toasts, empty and error states, signed out, first run.
   - Signed in against production: stop and use a local or test API.
2. **Capture**
   - Each surface in light and dark, at 1440 and 390 wide, panels open and closed.
   - Save outside the repo as `<surface>--<theme>--<width>.png`.
   - "Be quick" shortens the report, never the capture.
3. **Measure**
   - Evaluate the text of `audit.js` (this folder) in the page at both widths.
   - One dialog: set `window.ocdRoot = '<selector>'`.
   - Public pages also: `bash <this skill folder>/audit-page.sh <url>...`.
   - Output is a lead. Open the screenshot and drop what looks right.
   - Tool tests: `audit-fixture.html` tests `audit.js`; `audit-page.test.sh` tests `audit-page.sh`.
4. **Look**
   - Check every screenshot against [checklist.md](checklist.md).
   - Run each flow to its end, every toggle twice, each destructive action.

## Report

- Start with `Not run:` and why, or `Not run: nothing`.
- Every checklist group, surface, theme and width ends as a finding, clean, or under `Not run`.
- Then **Polish** and **Bugs**, worst first. List every one.

```
3. [noticeable] "Sign out" sits left, "Cancel" is centred, in all 6 confirm dialogs.
   Shot: dialog-signout--light--1440.png
   Cause: .alert-btn has no text-align.
   Fix: centre the label in the shared rule.
```

Rate by effect, not rarity:

- `blocks polish`: a user is broken, a control does nothing, input is lost, a security hole, a public page hidden
  from search or sharing.
- `noticeable`: someone would trip on it.
- `nitpick`: should not be there.

Then:

- One problem per finding. The same one in many places is one finding with a count.
- Attach the screenshots. No summary.
- Stop and wait, unless the user said to fix as you go.

## Fix

- One branch, one small commit per approved finding.
- Fix at the root cause, reusing classes and tokens.
- Do not remove what nobody called wrong.
- Run lint, types and tests.
- Retake what changed in both themes and widths. Show before and after.
- Deferred items go to the debt list. A new rule from the user goes to the project's notes.

## Taste

- Calm over loud: subtle colour, still over moving, no bounce.
- When in doubt remove, never what was not flagged.
- Match the platform.
- Talk short and plain.

## Done when

- The report accounts for every checklist group, surface, theme and width.
- Each approved fix passed the checks and was seen again.
