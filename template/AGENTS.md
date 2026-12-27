# Agent rules

Read every file in each row that matches the task. Do not copy their contents here.

| Task | Read |
|---|---|
| any code | the `zen-standards` skill, [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| an endpoint | [zen-standards backend](.agents/skills/zen-standards/references/backend.md), [docs/SECURITY.md](docs/SECURITY.md) |
| business behaviour | [docs/PRODUCT.md](docs/PRODUCT.md), [docs/DOMAIN.md](docs/DOMAIN.md), [docs/GLOSSARY.md](docs/GLOSSARY.md) |
| a screen | [zen-standards web](.agents/skills/zen-standards/references/web.md), [docs/DESIGN.md](docs/DESIGN.md) |
| before saying done | [docs/VERIFICATION.md](docs/VERIFICATION.md) |
| a new feature, a log line, a flag | [docs/OBSERVABILITY.md](docs/OBSERVABILITY.md) |
| commit, PR, release | [docs/RELEASE.md](docs/RELEASE.md) |

Always:

- Run `bash scripts/check.sh` before saying done. Report what you did not check.
- Behaviour changed? Run `zen-blind-judge`, fix what it proves, then say done.
- Plans and specs go in the ticket or in `.work/` (agreed lines in `.work/agreed/`). Never commit them.
- Do not add a document, except a decision record. Add to an existing one; `scripts/approved-docs.list` is the full list.
- After a failure, [docs/LEARNINGS.md](docs/LEARNINGS.md) says where the fix goes.
- A rule is written in one place. Point to it; never copy it.

## Skills

Load the project skill by name before the work, even if no description shows. It wins over a personal skill that
does the same job. Only the user can start `/zen-grill`; suggest it for a new feature.

| Before | Skill |
|---|---|
| designing a feature, statuses or approval flows | `zen-architect` |
| writing, changing or reviewing any code | `zen-standards` |
| simplifying a change | `zen-lean` |
| a polish pass, or "is it done" | `zen-ocd` |
| saying a screen change works | `zen-verify` |
| a second-agent review | `zen-blind-judge` |
| commit, push or PR | `zen-ship` |
