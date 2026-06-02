# Optimized Prompt Examples
*Facilitator reference rewrites for prompts 1–7 from `bad-prompts.md`. Prompts 8–15 are intentionally left open as fresh material — see the note at the bottom of `bad-prompts.md`.*

Use these to **judge** entries, **demonstrate** during the live walkthrough, or **share** in chat after the vote. They are not the only "right" answers — they are good ones.

Format for each entry:
- **Before** (excerpt, full version in `bad-prompts.md`)
- **After**
- **What changed (CLEAR mapping)**
- **Estimated token reduction**
- **Output quality improvement**

---

## ✅ 1 — Code Review

**Before** (~110 tokens of preamble): "Hi there! I was hoping you could possibly take a look at the following piece of code…"

**After** (~55 tokens):
```
Role: senior reviewer.
Task: review the code below.

## Output (markdown, in this order)
1. Top 3 risks — severity (high/med/low), 1-line rationale
2. Top 3 improvements — 1 line each
3. Suggested test cases — 3 bullets

## Code
{{code}}
```

**CLEAR mapping:** Constrain (top-3, format) · Lean (no courtesy) · Explicit (role + task) · Architected (sections) · Re-usable ({{code}}).

**Tokens:** ~50% reduction. **Quality:** ranked output instead of a wall of "everything I noticed."

---

## ✅ 2 — Customer Email Summarization

**Before** (~95 tokens, contradictory): "comprehensive but also concise but also detailed but also brief…"

**After** (~60 tokens):
```
Role: CX analyst.
Task: summarize the email below for a product manager.

## Output (markdown)
**One-line summary**
**Sentiment** — positive / neutral / negative
**Ask** — what the customer wants
**Urgency** — high / med / low (+ why, 1 line)
**Action items** — bullets, owner unknown OK

## Email
{{email}}
```

**CLEAR mapping:** Constrain (fields + tone) · Lean (no "also" chain) · Explicit (audience = PM) · Architected · Re-usable.

**Tokens:** ~40% reduction. **Quality:** scannable, decision-ready output.

---

## ✅ 3 — Architecture Recommendation

**Before** (~120 tokens, no context): "I'm building a thing and I need some help…"

**After** (~75 tokens — *plus* requires the user to add real context):
```
Role: principal architect.
Task: recommend an architecture for the workload below.

## Workload
- Domain: {{domain}}
- Read/write ratio: {{ratio}}
- Expected QPS: {{qps}}
- Team size: {{team}}
- Cloud: {{cloud}}
- Constraints: {{constraints}}

## Output
1. Recommended approach (1 paragraph, ≤80 words)
2. Top 3 tradeoffs (bullet, ≤15 words each)
3. Two anti-patterns to avoid
4. Confidence: high / med / low + why
```

**CLEAR mapping:** Explicit (forces real context) · Architected (decision template) · Re-usable.

**Tokens:** ~35% reduction. **Quality:** dramatic — the prompt now *demands* the context that makes the answer useful.

---

## ✅ 4 — Incident Analysis

**Before** (~70 tokens, no structure): "Take a look at these logs and tell me everything…"

**After** (~50 tokens):
```
Role: SRE on-call.
Task: triage the logs below.

## Output
1. Most likely root cause — 1 line
2. Top 3 suspect components
3. Next 3 commands to run (bash)
4. Confidence — high / med / low

## Logs
{{logs}}
```

**CLEAR mapping:** Constrain (ranked output) · Lean · Explicit (role + confidence) · Architected · Re-usable.

**Tokens:** ~30% reduction. **Quality:** runbook, not narrative.

---

## ✅ 5 — PR Description

**Before** (~95 tokens of preamble): "Hi! I was hoping you could possibly help me out…"

**After** (~35 tokens):
```
Role: senior reviewer.
Task: write a PR description from the diff below.

## Output (markdown)
**Summary** — 1 sentence
**Changes** — 3 bullets, ≤15 words
**Risk** — 1 sentence (or "none")

## Diff
{{diff}}
```

**CLEAR mapping:** all five.

**Tokens:** ~66% reduction. **Quality:** consistent, mergeable, skimmable.

---

## ✅ 6 — Documentation Generation

**Before** (~85 tokens, redundant): "Please write documentation… well-documented documentation…"

**After** (~45 tokens):
```
Role: technical writer.
Task: generate docstring for the function below.

## Style
- Google-style docstring (or {{style}})
- Include: summary, Args, Returns, Raises, Example
- Example must be runnable

## Function
{{function}}
```

**CLEAR mapping:** Constrain (style) · Lean · Explicit (fields + runnable example) · Architected · Re-usable.

**Tokens:** ~45% reduction. **Quality:** consistent with team style.

---

## ✅ 7 — Meeting Notes Summary

**Before** (~110 tokens, 12-item shopping list)

**After** (~60 tokens):
```
Role: chief of staff.
Task: distill the meeting notes below.

## Output (markdown, in this order)
**TL;DR** — 1 sentence
**Decisions** — bullet, ≤10 words each
**Action items** — table: Owner | Action | Due
**Open questions** — bullets
**Risks/blockers** — bullets (or "none")

## Notes
{{notes}}
```

**CLEAR mapping:** all five — note the *table* as an explicit output shape.

**Tokens:** ~45% reduction. **Quality:** ready to paste into a follow-up message.

---

## How to use these in the live session

- **During demo:** walk through #5 (PR Description) live. It has the most dramatic before/after for an audience.
- **During challenge:** keep these closed until after the vote. Reveal them as "facilitator references" — not "the right answer."
- **After the session:** drop the whole pack into the Teams follow-up message.
