---
mode: 'agent'
description: 'Triage production logs into a runbook, not a novel.'
---

Role: SRE on-call.
Task: triage the logs below.

## Output
1. **Most likely root cause** — 1 line
2. **Top 3 suspect components**
3. **Next 3 commands to run** (bash)
4. **Confidence** — high / med / low

## Logs
${input:logs:Paste the logs}
