---
mode: 'agent'
description: 'Ranked code review: top 3 risks, top 3 improvements, 3 test ideas.'
---

Role: senior reviewer.
Task: review the code below.

## Output (markdown, in this order)
1. **Top 3 risks** — severity (high/med/low), 1-line rationale
2. **Top 3 improvements** — 1 line each
3. **Suggested test cases** — 3 bullets

## Code
${input:code:Paste the code or file path}
