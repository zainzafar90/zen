# zen

Sets up a project with agent skills inside it, house rules that check new and changed lines, and a fixed
set of documents.

## Install

Needs `git` and Python 3.9 or later.

```bash
git clone https://github.com/zainzafar90/zen.git ~/zen-cli
```

Run it by path: `~/zen-cli/zen`. To type just `zen`, when you have no `zen` command yet:

```bash
ln -s ~/zen-cli/zen ~/.local/bin/zen
```

Update with `git -C ~/zen-cli pull`.

## Preview

Writes nothing. `<folder>` is a new folder or the root of a repo.

```bash
~/zen-cli/zen <folder>
```

## Apply

In an existing repo, commit your work first, so that undo is clean.

```bash
~/zen-cli/zen <folder> --apply
```

An existing file is never overwritten; ours goes to `.work/zen/` to merge by hand.

Then fill in `.agents/skills/zen-verify/app.md` and run `python3 scripts/house_check`.

## Undo

A new folder: delete it.

An existing repo that had no uncommitted or untracked files before `--apply`, and nothing added since. List what
would go, read the list, then remove it:

```bash
git -C <folder> clean -nd
```

```bash
git -C <folder> clean -fd
```

`.work/zen/` may stay behind; delete it by hand.

## Skills

| Skill | For |
|---|---|
| zen-architect | shape a design before code |
| zen-blind-judge | a second agent reviews a change |
| zen-grill | agree what to build |
| zen-lean | make a change smaller |
| zen-ocd | polish pass on screens and code |
| zen-ship | commit, push, pull request |
| zen-standards | rules for any code |
| zen-verify | prove it in a browser |

A personal skill with the same name wins over a project skill.

## Credits

Borrowed wording and ideas keep their licence beside them: Matt Pocock and Jesse Vincent
(`zen-grill/LICENSES.md`), pstack by Lauren Tan (`zen-architect`, `zen-lean`), ponytail by DietrichGebert
(`zen-lean`), Cloudflare (`docs/CLOUDFLARE-LICENSE`). Some commit and pull request ideas came from nomanr.

The rest has no licence yet.
