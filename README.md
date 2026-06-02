# Prompt Smarter, Spend Less
## The AI Optimization Challenge — a GitHub Insiders Workshop

> A 30–45 minute live session that teaches participants to optimize prompts for **cost**, **latency**, and **quality** — using a memorable framework (**CLEAR**), a live demo, and a hands-on challenge with audience voting.

Built on the Insiders deck template. Designed to be **fun**, **impactful**, and **globally reusable** with minimal customization.

---

## 🎯 At a glance

| | |
|---|---|
| **Format** | Live workshop + competition |
| **Duration** | 30–45 minutes |
| **Audience** | Any developer / dev-adjacent role using AI assistants |
| **Tools required** | None beyond an AI assistant the audience already uses |
| **Reusability** | Run in any region with the facilitator-card swap |

---

## 🗂 What's in the kit

```
insiders-optimization-workshop/
├── presentation/
│   ├── Prompt-Smarter-Spend-Less.pptx   ← THE DECK (built with Insiders template)
│   ├── lib.js                            ← Insiders template library (reused)
│   └── build-deck.js                     ← Rebuild the deck after edits
│
├── framework/
│   ├── CLEAR-framework.md                ← The five-letter rule, explained
│   └── cheat-sheet.md                    ← Print-and-pin one-pager
│
├── prompts/
│   ├── bad-prompts.md                    ← 15 intentionally bad prompts (chat-ready)
│   └── optimized-examples.md             ← Facilitator reference rewrites
│
├── facilitator/
│   ├── facilitator-script.md             ← Full minute-by-minute script
│   ├── live-demo-script.md               ← The 5-minute PR-description demo
│   └── hands-on-challenge.md             ← Participant guide
│
├── competition/
│   └── scoring.md                        ← 3-dimension rubric + voting formats
│
├── tokens/
│   └── token-primer.md                   ← Plain-language token explainer
│
├── apac/
│   └── replication-guide.md              ← Run it in any region
│
└── follow-up/
    ├── teams-message.md                  ← Post-session message template
    └── resources.md                      ← Next steps + external reading
```

---

## 🚀 Run the session in 4 steps

1. **Open the deck** → `presentation/Prompt-Smarter-Spend-Less.pptx`
2. **Read the script** → `facilitator/facilitator-script.md` (~10 min prep)
3. **Pre-flight checklist** → `apac/replication-guide.md#pre-flight-checklist`
4. **Go live.** Use the script. Hit the timing marks. Have fun.

---

## 🛠 Rebuild the deck (after edits)

```bash
cd presentation
node build-deck.js
# → writes Prompt-Smarter-Spend-Less.pptx
```

Requires `pptxgenjs` and `sharp` installed globally (`npm i -g pptxgenjs sharp`). The library (`lib.js`) is a port of the official **GitHub Insiders Field Notebook** template — same chrome, same palette, same typography.

---

## 🧭 The CLEAR framework (TL;DR)

> The whole workshop fits on one sticky note:

- **C — Constrain** — cap format, length, audience
- **L — Lean** — delete courtesy and hedges
- **E — Explicit** — name role, task, and "good"
- **A — Architected** — use headings, lists, fenced blocks
- **R — Re-usable** — parameterize and promote winners

Full detail: [`framework/CLEAR-framework.md`](framework/CLEAR-framework.md)

---

## 🌍 Replicating in APAC / EMEA / AMER

The kit is built to travel. See [`apac/replication-guide.md`](apac/replication-guide.md) for:
- What to swap (facilitator card, one regional example)
- What to keep (framework, prompts, scoring, deck chrome)
- Regional facilitation styles + timing variants
- Optional localization

---

## 📣 Share your wins

Tag **#InsidersOptimization** when you run this. The best rewrites become the next session's examples.

---

*Built for GitHub Insiders. Reusable everywhere. Optimize once, save everywhere.*
