<div align="center">

# Prompt Smarter, Spend Less

### The AI Optimization Challenge — a GitHub Insiders Workshop

[![License: MIT](https://img.shields.io/badge/License-MIT-D9A441.svg?style=flat-square)](LICENSE)
[![Workshop: 30–45 min](https://img.shields.io/badge/Workshop-30--45%20min-7FA37E?style=flat-square)](facilitator/facilitator-script.md)
[![Framework: CLEAR](https://img.shields.io/badge/Framework-CLEAR-0B1726?style=flat-square)](framework/CLEAR-framework.md)
[![Built with: Insiders Template](https://img.shields.io/badge/Built%20with-Insiders%20Template-C6604E?style=flat-square)](presentation/lib.js)
[![PRs: Welcome](https://img.shields.io/badge/PRs-Welcome-D9A441?style=flat-square)](CONTRIBUTING.md)

<img src="assets/cover.jpg" alt="Workshop cover slide" width="780">

**A 30–45 minute live session that teaches participants to optimize prompts for *cost*, *latency*, and *quality* — using a memorable framework (CLEAR), a live demo, and a hands-on challenge with audience voting.**

*Built on the Insiders deck template. Designed to be **fun**, **impactful**, and **globally reusable** with minimal customization.*

</div>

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
│   ├── optimized-examples.md             ← Facilitator reference rewrites
│   ├── the-meta-prompt.md                ← 🪞 The recursion: the prompt that wrote the prompts
│   └── community-wins.md                 ← 🏆 Hall of fame — submit yours via PR
│
├── .github/prompts/                      ← 🎁 Drop-in .prompt.md library (5 slash commands)
│   ├── pr-description.prompt.md
│   ├── code-review.prompt.md
│   ├── incident-triage.prompt.md
│   ├── customer-email-summary.prompt.md
│   └── commit-message.prompt.md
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
│   └── token-primer.md                   ← Plain-language explainer + $-per-year calculator
│
├── apac/
│   └── replication-guide.md              ← Run it in any region
│
├── follow-up/
│   ├── pre-session-message.md            ← 24h-out warm-up + morning-of appetizers
│   ├── teams-message.md                  ← Post-session message template
│   └── resources.md                      ← Next steps + external reading
│
└── CONTRIBUTING.md                       ← 3 ways to add to the kit
```

### 🎨 What the kit looks like

| The framework | Before / after | Scoring |
|---|---|---|
| <img src="assets/clear-framework.jpg" width="260"> | <img src="assets/before-after.jpg" width="260"> | <img src="assets/scoring.jpg" width="260"> |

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

## 🎁 Take the kit to work — `.prompt.md` library

We ship **five production-ready GitHub Copilot prompt files** in [`.github/prompts/`](.github/prompts/). Drop them into any repo and Copilot Chat surfaces them as slash commands:

| Slash command | What it does |
|---|---|
| `/pr-description`        | Clean, mergeable PR description from a diff |
| `/code-review`           | Ranked review: 3 risks, 3 improvements, 3 tests |
| `/incident-triage`       | Production-log triage as a runbook |
| `/customer-email-summary`| Decision-ready summary of a customer email |
| `/commit-message`        | Conventional Commits message from a diff |

Each one is the CLEAR-aligned version of a common task — the same rewrites we reference live. **Steal them.** That's why they're here.

---

## 🪞 The recursion

We didn't write the optimized examples by hand. We wrote *a prompt that wrote them.* Then we used CLEAR to optimize *that* prompt.

See [`prompts/the-meta-prompt.md`](prompts/the-meta-prompt.md) — the punchline that lands at the end of every session.

---

## 🤝 Contribute

Three ways in — none take more than 15 minutes:

1. 🏆 **[Submit a champion prompt](CONTRIBUTING.md#1-add-a-champion-prompt)** → joins the hall of fame
2. 🌍 **[Add a regional bad prompt](CONTRIBUTING.md#2-add-a-regional-bad-prompt)** → keeps the pack fresh worldwide
3. 🎙 **[Improve the facilitator script](CONTRIBUTING.md#3-improve-the-facilitator-script)** → make the next run smoother

Full guide: [`CONTRIBUTING.md`](CONTRIBUTING.md) · Wins wall: [`prompts/community-wins.md`](prompts/community-wins.md)

---

## 📣 Share your wins

Tag **#InsidersOptimization** when you run this. The best rewrites become the next session's examples — and the hall of fame.

---

<div align="center">

*Built for GitHub Insiders. Reusable everywhere.*

**Optimize once. Save everywhere.**

</div>
