#!/bin/sh
# serve-decks.sh — Start Slidev on a specific deck with auto port assignment
# Usage:  ./serve-decks.sh [deck-name] [port]
# Example: ./serve-decks.sh pr-approval-tool 3030
#
# If deck-name is omitted, it defaults to the SLIDEV_ENTRY env var or pr-approval-tool.md
# If port is omitted, it defaults to 3030

WORKDIR="/app/demo/starter"
DECK="${1:-${SLIDEV_ENTRY:-./pr-approval-tool.md}}"
PORT="${2:-3030}"

# If deck doesn't end in .md, append it
case "$DECK" in
  *.md) ;;
  *) DECK="./${DECK}.md" ;;
esac

cd "$WORKDIR"
echo "▶ Starting Slidev: $DECK on port $PORT"
exec npx slidev "$DECK" --port "$PORT" --open=false --remote