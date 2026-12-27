#!/usr/bin/env bash
# House rules, then this project's own checks.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

python3 scripts/house_check

# Add your test and type commands below.
