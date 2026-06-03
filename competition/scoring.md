# Competition Framework
### The CLEAR Champion scoring system

A scoring system designed to be **runnable in 5 minutes by a single facilitator** — and just as easily replaced by an audience vote.

---

## 🎯 The three dimensions (equal weight)

Each entry is scored on three 1–5 scales:

### 1. Token Efficiency (1–5)
*Did the rewrite materially reduce wasted tokens?*

| Score | Looks like |
|---|---|
| **5** | ≥60% reduction. Nothing left but signal. |
| **4** | 40–60% reduction. Tight and purposeful. |
| **3** | 20–40% reduction. Visible improvement, some fat left. |
| **2** | <20% reduction. Reordered but not slimmed. |
| **1** | Same size or larger. Missed the point. |

### 2. Output Quality (1–5)
*When run, does the new prompt produce a more useful answer?*

| Score | Looks like |
|---|---|
| **5** | Output is paste-ready. Format, tone, length all on target. |
| **4** | Clear improvement. Minor edits needed. |
| **3** | Comparable to before. Sometimes better, sometimes not. |
| **2** | Slightly worse — over-constrained or missing key signal. |
| **1** | Worse — model is confused or output is unusable. |

### 3. Clarity & Reusability (1–5)
*Could a teammate pick this up and use it tomorrow on a different input?*

| Score | Looks like |
|---|---|
| **5** | Template-ready. Clear `{{placeholders}}`. Could ship to a prompt library as-is. |
| **4** | Mostly reusable. One or two values still hard-coded. |
| **3** | Reusable with light edits. Structure is clear. |
| **2** | One-off rewrite. Hard to generalize. |
| **1** | Personal, opaque, or context-bound. Not portable. |

**Total possible: 15 points.** The **CLEAR Champion** has the highest combined score. Ties broken by audience reaction.

---

## ⏱ Format options (pick one per delivery)

### 🅰 Audience Voting (recommended for energy)
- After all submissions are posted, facilitator reads the top 3 (or top 5 if time allows).
- Each author gets **30 seconds** to pitch.
- Audience uses **chat reactions / emoji vote / poll** to pick.
- Total: ~5 minutes. Best for large rooms.

### 🅱 Facilitator Scoring (recommended for small groups / async)
- Facilitator scores each entry on the three dimensions during the challenge.
- Top 3 read aloud, with scores explained.
- Total: ~5 minutes. Best for ≤20 participants.

### 🅲 Hybrid (best of both)
- Facilitator pre-filters to top 5 using the rubric.
- Audience picks the winner from the top 5 by vote.
- Total: ~7 minutes.

### 🅲-plus Demo Scorer (best for live facilitation)
- Facilitator selects the original bad prompt number.
- Participant saves the rewritten prompt to a file.
- The scorer compares token reduction and CLEAR structure, then prints a repeatable scorecard.

```bash
# See available bad prompts
node tools/score-prompt.mjs --list

# Score a rewrite against Bad Prompt #5
node tools/score-prompt.mjs --bad 5 --candidate after.md --calls 200 --users 50 --price 5
```

Use this to pre-filter submissions quickly. It is deterministic and transparent, but it does **not** replace testing the finalist prompts against realistic inputs.

### 🅳 L400 Lab Scoring (best for technical teams)
- Use after a 60- or 90-minute lab, not during the fast 15-minute challenge.
- Score the reusable artifact, not just the prompt text.
- Total: ~15 minutes for readouts and judging.

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| **Prompt contract** | Task is still vague | Inputs and output are mostly clear | Inputs, output schema, constraints, and missing-context behavior are explicit |
| **Measurement** | No before/after evidence | Token estimate exists but usage assumptions are unclear | Before/after estimate plus usage assumptions and savings calculation |
| **Eval evidence** | Only one happy-path run | Two runs, limited criteria | Expected and edge inputs scored against explicit pass/fail criteria |
| **Operational reuse** | One-off prompt | Reusable with edits | Owner, version, library path, review cadence, and retirement path are defined |
| **Risk control** | May invent or overreach | Some uncertainty handling | Refuses or asks for missing required context; avoids unsupported claims |

**Total possible: 25 points.** Use this for practitioner and L400 formats only. Keep the three-dimension scorecard for fast audience voting.

---

## 🧾 Quick scorecard (printable)

```
ENTRY: ___________________________  AUTHOR: __________________

┌────────────────────────────┬───┬───┬───┬───┬───┐
│ Token efficiency           │ 1 │ 2 │ 3 │ 4 │ 5 │
│ Output quality             │ 1 │ 2 │ 3 │ 4 │ 5 │
│ Clarity & reusability      │ 1 │ 2 │ 3 │ 4 │ 5 │
└────────────────────────────┴───┴───┴───┴───┴───┘

TOTAL: ___ / 15        NOTES: _________________________________
```

---

## 🏆 Awards

- 🥇 **CLEAR Champion** — highest total score (or audience pick).
- 🥈 **Sharpest Cut** — highest token-efficiency score.
- 🥉 **Most Re-usable** — highest clarity-and-reusability score.

> Keep awards purely reputational — no shipping, no swag, no logistics overhead. The post-session Teams message names the winners and shares their prompts.

---

## 🌍 Replication notes
- For APAC delivery: shorten pitch time to **20 seconds**; voting often runs better in chat-only mode.
- For EMEA delivery: keep 30-second pitches; audiences enjoy the verbal debate.
- For AMER delivery: hybrid format (Option C) keeps energy highest.
- For team reuse: use Option D and capture the winning artifact in the team's prompt library.
