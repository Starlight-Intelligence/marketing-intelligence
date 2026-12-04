#!/usr/bin/env bash
set -e
# Only .agents/product-marketing.md from the Ledgerly fixture: setup must create .marketing/ itself.
mkdir -p .agents
cat > .agents/product-marketing.md <<'FIXTURE_EOF'
# Ledgerly product marketing

## Buyer
Freelance designers billing 30k to 150k a year who do their own books.

## Positioning
Bookkeeping that reads your invoices so you do not have to.

## Learnings
- 2026-10: "tax-time panic" outperformed "save time" in subject lines (newsletter, 2 sends).
FIXTURE_EOF
git init -q . 2>/dev/null || true
