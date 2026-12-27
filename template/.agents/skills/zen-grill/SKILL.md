---
name: zen-grill
description: Use to agree what to build before any code. Asks only what you must decide.
disable-model-invocation: true
---

# Agree before building

`$ARGUMENTS` = the ticket or idea.

**When:** before any code, to settle what gets built.

**No code, and no new files in the repo outside `.work/`, until the user says yes.**

## 1. Look first

- Read the ticket, the code and the tests it touches.
- Read the glossary and decisions, if the repo has them.
- Say in a few lines how it works today, and whether part of it already exists.
- Facts are yours to find. Never ask the user one.
- Give a slow search to a helper agent. Keep asking what does not depend on it.

## 2. Pick the size

| The request is | Do |
|---|---|
| small or clear | ask the open questions |
| hard to undo (data, API shape, permissions, money, two or more repos) or adds a new domain word | ask, and record each decision and why in the agreement |
| still fuzzy | ask what it is for, one question; then offer 2 or 3 approaches with your pick |

## 3. Grill

- Treat the plan as a tree of decisions and visit every branch.
- Ask in rounds: everything that can be answered now.
- Number each question and give your recommended answer, worded so "yes" accepts it.
- A question that depends on an open one waits for a later round.
- Wait. Then ask what the answers opened up.
- Plain words.
- Skip a question whose answer changes nothing that gets built.

```
1. Should a guest only be able to view it?
   I recommend yes: no editing.
```

Press on these as you go:

- **Words.** One that clashes with the glossary or could mean two things: say so and propose one.
- **Edges.** Make up a concrete case that tests the rule: "two people save at once. Who wins?"
- **Code.** Where what the user says differs from what the code does, show both and ask which is right.
- **Purpose.** What counts as working, and what would make it a failure even if it runs.

The decisions are the user's. Stop asking when no branch is open and nothing is silently assumed.

## 4. Write down what settled

- A settled word goes into the repo's glossary at once, if it has one.
- A decision gets a short record only if all three hold: hard to undo, surprising without its reason, a real
  trade-off.
- Write the record after the yes, in the repo's decisions folder. Add it to the approved-docs list if there is one.

## 5. Agree

- Write 3 to 5 lines the user can check by looking or running.
- Add one line: "Not included".
- Mark anything you assumed as your proposal, not their decision.
- Save as `.work/agreed/<ticket-or-branch>/agreed.md`, unless the user names a place. Never commit it.
- Ask: "Is this what we build?" Only a clear yes counts.

## 6. Say the next step

Name one next step, not the whole list:

1. Hard to undo: `zen-architect`.
2. Build, failing test first for behaviour and bugs.
3. See it work (`zen-verify` says when that takes a browser). Save what was run and the result as `evidence.txt` beside `agreed.md`.
4. Judge with `zen-blind-judge`.
5. Ship with `zen-ship`.

## Done when

No branch is open, nothing is silently assumed, and the user said yes.

The rounds, the decision tree and the word and record rules come from Matt Pocock's `grilling` and `domain-modeling`;
looking first, offering approaches, purpose and marking assumptions from Jesse Vincent's superpowers `brainstorming`.
Both MIT, see `LICENSES.md`.
