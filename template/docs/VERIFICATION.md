# Verification

Update when: a check is added, removed or moves from a person to a machine.

A change is done when `bash scripts/check.sh` passes **and** someone saw it work (a screenshot or a response).
The `zen-verify` skill says when that takes a browser.

## A machine checks

Added files and added lines only: `scripts/house_check`. Old code is left alone.

## A person checks

- A second reader reads the diff against the agreed lines and `zen-standards` (`zen-blind-judge`).
