# The CLEAR Framework
### Prompt optimization in five moves you can memorize

> Every prompt you write is a tax on cost, latency, and quality.
> CLEAR is the five-letter rule that cuts the tax — without cutting the answer.

---

## C — **Constrain**
Cap the output. Specify **format**, **length**, and **audience** explicitly.

- ❌ "Tell me about this code."
- ✅ "In 3 bullets (≤15 words each), summarize what this function does for a senior reviewer."

> *Constraints don't limit the model — they focus it.*

---

## L — **Lean**
Cut courtesy, hedging, repetition, and restatement. The model is not your colleague.

Words to delete on sight:
`please`, `I was hoping`, `if you could`, `maybe`, `possibly`, `kindly`, `as you know`, `as I mentioned`, `thanks in advance`.

- ❌ "Hi! I was hoping you could possibly help me out by maybe writing…"
- ✅ "Write…"

> *Politeness costs tokens and adds noise. Be direct.*

---

## E — **Explicit**
Name the **role**, the **task**, and what **"good"** looks like. Show one example when in doubt.

- ❌ "Review this PR."
- ✅ "Role: senior reviewer. Task: flag the top 3 risks in this diff. Format: bullet, severity tag, 1-line rationale."

> *Ambiguity is the #1 driver of bad outputs. Kill it at the source.*

---

## A — **Architected**
Use **structure** the model can latch onto. Headings, lists, fenced blocks. Stop writing paragraphs.

```
## Task
Summarize this incident for the on-call channel.

## Context
{{logs}}

## Output
1. Likely root cause (1 line)
2. Top 3 suspect components
3. Next 3 commands to run
```

> *Structured prompts produce structured outputs. Every time.*

---

## R — **Re-usable**
Promote winners. Parameterize what changes. Store the rest.

- Replace one-off values with `{{placeholders}}`.
- Keep the prompt in a shared library (repo, Loop, Teams channel).
- Retire the bloated version so no one regresses.

> *Optimize once. Save everywhere.*

---

## The 5-second mental check, before you hit send
1. Did I **cap** the output?
2. Did I **delete** the hedges?
3. Is the **role + task** stated?
4. Is the prompt **structured** (not a wall of text)?
5. Is this **reusable** — or am I going to rewrite it tomorrow?

If you can't say yes to all five, you haven't sent a prompt — you've sent a draft.
