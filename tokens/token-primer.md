# Token Awareness — Plain-Language Primer
*A 60-second crash course. No model math. No researcher jargon.*

---

## 🧩 What is a token?

A **token** is the unit a language model reads and writes. It's not quite a word and not quite a syllable — somewhere in between.

> **Rough rule of thumb:** 1 token ≈ **4 characters** ≈ **¾ of an English word**.

| Text | Tokens |
|---|---|
| `cat` | 1 |
| `optimization` | 2 |
| `Hello, world!` | 4 |
| A typical sentence (15 words) | ~20 |
| A typical email (300 words) | ~400 |

Different languages tokenize differently — Japanese, Chinese, and Arabic often use more tokens per character than English. Useful to know if you're delivering this session in APAC.

---

## 💸 Why tokens matter

Three reasons. All of them compound.

### 1. **Cost**
You pay for **every** token in the prompt **and** every token in the response. Wasted tokens are a recurring tax.

> *50,000 developers × 200 calls/day × 100 wasted tokens/call = 1 billion wasted tokens/day.*
> At any commercial rate, that's a real line item.

### 2. **Latency**
Longer prompts mean **longer time-to-first-token**. Users perceive slow agents as broken — even when they're correct.

> Cutting prompt size by 60% can cut perceived response time by **30–50%**.

### 3. **Quality**
Models pay attention to what's **emphasized**. Bury the ask in 300 words of preamble and the model loses the plot — it answers the wrong question, or hedges, or invents.

> *Less context isn't worse context. Sharper context is better context.*

---

## 🪟 The context window

Every model has a **context window** — a hard ceiling on how many tokens it can "see" at once. Modern models range from ~8K to several million tokens.

It sounds like a lot. Until you remember:

- The system prompt is in there.
- Conversation history is in there.
- Retrieved documents are in there.
- Tool outputs are in there.
- **Your** prompt is in there.
- The model's response counts too.

When the window fills, **older context gets truncated** — and the part that gets dropped is often the part that matters.

> *Verbose prompts don't just cost more. They push out the signal that produces good answers.*

---

## 🔧 How prompt design influences token usage

Three levers — and they all sit in your hands.

| Lever | Cheap fix | Expected impact |
|---|---|---|
| **Delete courtesy** | Remove "please", "I was hoping", "thanks in advance" | 5–15% reduction, no quality loss |
| **Constrain output** | "Max 3 bullets, ≤15 words each" | 30–70% reduction in *output* tokens |
| **Structure the prompt** | Use `##` headings, lists, fenced blocks | Higher quality at same or lower cost |

---

## 🎯 The takeaway

You don't need to count tokens. You need to **feel** them.

Every sentence in your prompt is a transaction. The model trades attention for words. **Make every word earn its place.**

> If you can't read your prompt aloud in under 20 seconds, it's probably leaking tokens.
