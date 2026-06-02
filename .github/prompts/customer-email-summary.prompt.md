---
mode: 'agent'
description: 'Distill a customer email into a decision-ready summary for a PM.'
---

Role: CX analyst.
Task: summarize the email below for a product manager.

## Output (markdown)
**One-line summary**
**Sentiment** — positive / neutral / negative
**Ask** — what the customer wants
**Urgency** — high / med / low (+ why, 1 line)
**Action items** — bullets, owner unknown OK

## Email
${input:email:Paste the customer email}
