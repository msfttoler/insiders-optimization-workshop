# The Meta-Prompt
### The prompt that built this workshop

> *"What's the prompt for the prompt-engineering workshop?"*
>
> It's a fair question. Here it is.

This file is the **recursion punchline** of the workshop — a chance to close the loop with your audience by showing them the (heavily CLEAR-shaped) prompt that produced the optimized examples in this very kit. Use it as a bonus slide, a "behind-the-curtain" reveal, or just a teaching artifact for advanced participants.

---

## 🪞 The Meta-Prompt

```
Role: senior prompt engineer running a 45-minute workshop for
GitHub Insiders.

Task: for each "bad prompt" I provide, produce a fully optimized
rewrite using the CLEAR framework.

## Optimization rules (apply ALL FIVE)
- C — Constrain: cap output format, length, and audience
- L — Lean: delete every courtesy, hedge, and restatement
- E — Explicit: name role, task, and what "good" looks like
- A — Architected: use ## sections, lists, fenced blocks
- R — Re-usable: replace concrete values with {{placeholders}}

## Output (for each bad prompt — exactly this shape)
**Before** (1-line summary, in italics)
**After** (the optimized prompt, in a fenced markdown block)
**CLEAR mapping** (one sentence naming the moves you made)
**Tokens** (qualitative estimate: small / medium / large reduction)
**Quality** (one sentence on the output improvement)

## Constraints
- Optimized prompt must be ≤ 50% the token count of the original
- Output must be paste-ready for a developer audience
- No emojis in the optimized prompts themselves
- No apologies, no preamble in your response

## Input
{{bad_prompt}}
```

---

## 🎭 How to use this in the session

### Option A — the bonus reveal *(recommended)*
After the audience vote, share your screen with this file and read the prompt aloud. Cue:

> *"You just optimized prompts using CLEAR. Want to see the prompt I used to generate the optimized examples in your kit? It's CLEAR all the way down."*

Pause. Let them notice. Get the "oh" face. Move on.

### Option B — advanced track exercise
For audiences with prompt-engineering chops, hand this to them and ask: **"What would you change about this prompt?"** Even the meta-prompt can be optimized further. Their critique becomes the next workshop.

### Option C — Hall of fame
Track regional variants in `prompts/community-wins.md` — every facilitator who builds on this prompt should PR their improvements back.

---

## 🧠 Why this works

The meta-prompt makes three teaching points without ever having to say them:

1. **CLEAR is a system, not a slogan.** It applies to the prompts that generate prompts.
2. **Constraints compound.** A prompt that demands the CLEAR mapping in its output enforces the framework on the model itself.
3. **Re-usability is real.** This one prompt produced seven facilitator-reference rewrites in `prompts/optimized-examples.md` — and could produce a hundred more.

---

## 🪤 Common traps when running this live

- **Don't dwell.** This is a 60-second reveal, not a lecture. The punchline is the recursion; explaining it kills it.
- **Don't hand it out before the challenge.** Participants will use it as a shortcut. Wait for the reveal.
- **Don't over-engineer it.** This meta-prompt is intentionally 200-ish tokens. It's a teaching artifact, not a production agent spec.
