# Live Demo Script
### The PR Description Rewrite — 5 minutes, 3 acts

> **Goal:** Show the audience — live, in their tool of choice — what CLEAR looks like in practice.
> A bloated prompt walks in. A surgical one walks out. The output is visibly better. The token count is visibly lower.

---

## 🎬 Setup (do this before the session)

1. Open your tool of choice: **GitHub Copilot Chat**, **Azure OpenAI Playground**, **ChatGPT**, or **Claude**.
2. Pre-load the **diff** you'll use as input. Recommended: a small (≤50-line) real PR. Bug fix or refactor reads best on camera.
3. Have **both prompts ready** in a notes file you can copy/paste from. Don't type them live.
4. Optional: open the platform's **token counter** if available (Playground has one).

---

## 🎬 Act I — "Watch this fail" *(90 seconds)*

**Paste the BEFORE prompt** (from `prompts/bad-prompts.md` #5):

```
Hi! I was hoping you could possibly help me out with something.
I have this pull request and I would really, really appreciate it
if you could write a nice, friendly, detailed, professional, and
helpful description for it. Please make sure it is good and explains
what changed and also why it changed and also who it might affect
and maybe some risks if there are any. Thanks so much in advance!

Diff:
{{paste your diff here}}
```

**Hit run. Stay quiet for the first 5 seconds.** Let the audience read along.

When the response starts streaming, narrate:

> *"Look at the response. It's polite. It's detailed. It tries to do everything I asked. And what did I ask for? Honestly — I'm not sure anymore. 'Nice.' 'Friendly.' 'Detailed.' 'Professional.' 'Helpful.' Those are five adjectives that don't tell the model anything."*

**Pause. Let it finish.**

> *"That output is fine. It's not great. And it took how many tokens to generate?"*

**[Show the token count if your tool exposes it.]**

---

## 🎬 Act II — "Apply CLEAR" *(2 minutes)*

> *"Watch what happens when we rewrite this. I'm going to apply our five-letter rule. Out loud."*

**Open a new chat / clear context.** Paste the AFTER prompt:

```
Role: senior reviewer.
Task: write a PR description from the diff below.

## Output (markdown)
**Summary** — 1 sentence
**Changes** — 3 bullets, ≤15 words
**Risk** — 1 sentence (or "none")

## Diff
{{paste the same diff}}
```

**Before hitting run, walk through CLEAR on this prompt:**

| Letter | What I did |
|---|---|
| **C — Constrain** | "1 sentence summary. 3 bullets ≤15 words. 1-sentence risk." |
| **L — Lean** | "Every greeting is gone. Every hedge is gone. Every adjective is gone." |
| **E — Explicit** | "Role: senior reviewer. The model now knows the audience." |
| **A — Architected** | "Three labeled sections. The model knows the shape of the answer." |
| **R — Re-usable** | "`{{diff}}` is the only thing that changes. This prompt is a template." |

**Hit run.**

---

## 🎬 Act III — "Compare and seal it" *(90 seconds)*

When the response streams in, narrate:

> *"Three sections. Exactly what I asked for. The summary is mergeable. The bullets are scannable. The risk line is unambiguous."*

**[Show the token count.]**

> *"Same diff. Same model. Roughly two-thirds fewer input tokens. The output is shorter, sharper, and consistent — which means I can give this prompt to every developer on the team and get the same shape of answer back."*

> *"That's CLEAR. That's the entire session in one example. The framework scales from PR descriptions to incident triage to architecture reviews to customer email summaries — anywhere you write a prompt more than once."*

---

## 🛑 Teaching moments — pause for engagement

These are the **three places to pause for chat reactions**:

1. **After the BEFORE output:** *"Drop a 1–5 in chat: how useful is this output?"*
2. **Before the AFTER run:** *"Predict in chat — will the answer be better, worse, or the same?"*
3. **After the AFTER output:** *"React with 🚀 if you'd ship this. 🤔 if you'd tweak it."*

---

## 🎯 If the demo breaks (it happens)
- **Don't apologize.** Pivot immediately to the pre-recorded screenshot on Slide 10.
- **Stay in character:** *"Sometimes the model has opinions. Here's what we expected."*
- The slide carries the story even if the live call fails.

---

## 🪄 Bonus moves (if you have an extra 60 seconds)

- Run the AFTER prompt **twice**, with two different diffs. Show consistency.
- Save the AFTER prompt to a snippet / `.prompt.md` file. *"This is now part of my library. I never write this from scratch again."*
- Show the **incident triage** before/after (Slide 11) as a second example if the audience is sharp and the room is hot.
