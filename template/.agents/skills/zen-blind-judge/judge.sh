#!/usr/bin/env bash
set -euo pipefail

usage="usage: judge.sh codex|claude|agy|packet <agreed.md> <base> [evidence.txt]"
die() { echo "$1" >&2; exit 1; }

[ $# -ge 3 ] || die "$usage"
judge=$1 agreed=$2 base=$3 evidence=${4:-}
case $judge in codex | claude | agy | packet) ;; *) die "$usage" ;; esac
[ -s "$agreed" ] || die "no agreed lines in $agreed"
[ -z "$evidence" ] || [ -f "$evidence" ] || die "no evidence file $evidence"
git rev-parse --verify --quiet "$base^{commit}" >/dev/null || die "unknown base $base"
changes() {
  local status
  status=$(git status --porcelain) || return 1
  grep -vE '^\?\? "?\.work/' <<<"$status" || [ $? -eq 1 ]
}
left=$(changes) || die "cannot check the working tree"
[ -z "$left" ] || die "commit or remove these first, the judge reads only commits:
$left"
! git diff --quiet "$base...HEAD" || die "no change since $base"

out=$(mktemp -d "${TMPDIR:-/tmp}/judge.XXXXXX")
{
  cat "$(dirname "$0")/judge-prompt.md"
  printf '\n## Agreed lines\n\n'
  cat "$agreed"
  printf '\n## Standards\n\n'
  cat "$(dirname "$0")"/../zen-standards/{SKILL.md,references/*.md}
  printf '\n## Diff\n\n'
  git diff "$base...HEAD"
  printf '\n## Evidence\n\n'
  if [ -n "$evidence" ]; then cat "$evidence"; else echo "none given"; fi
} >"$out/packet.md"

model=${JUDGE_MODEL:-}
case $judge in
  packet)
    echo "$out/packet.md"
    exit 0
    ;;
  codex)
    codex exec --sandbox read-only --ephemeral --ignore-user-config -m "${model:-gpt-6.2-sol}" \
      -c model_reasoning_effort="${JUDGE_EFFORT:-max}" \
      -o "$out/verdict.md" - <"$out/packet.md" >"$out/run.log" 2>&1 || die "codex failed, see $out/run.log"
    ;;
  claude)
    claude -p --safe-mode --tools "Read,Grep,Glob" --strict-mcp-config --no-session-persistence \
      ${model:+--model "$model"} <"$out/packet.md" >"$out/verdict.md"
    ;;
  agy)
    agy -p "$(cat "$out/packet.md")" --mode plan --sandbox ${model:+--model "$model"} >"$out/verdict.md"
    ;;
esac

left=$(changes) || left=unknown
[ -z "$left" ] || echo "WARNING: the judge may have changed files, check git status by hand" >&2
cat "$out/verdict.md"
echo "verdict: $out/verdict.md"
