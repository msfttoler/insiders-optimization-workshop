---
mode: 'agent'
description: 'Generate a clean, mergeable pull-request description from a diff.'
---

Role: senior reviewer.
Task: write a PR description from the diff below.

## Output (markdown, in this order)
**Summary** — 1 sentence
**Changes** — 3 bullets, ≤15 words each
**Risk** — 1 sentence (or "none")

## Diff
${input:diff:Paste the diff or PR URL}
