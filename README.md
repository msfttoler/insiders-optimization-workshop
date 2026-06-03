<div align="center">

# Prompt Smarter, Spend Less

### The AI Optimization Challenge — a GitHub Insiders L300-L400 Workshop

[![License: MIT](https://img.shields.io/badge/License-MIT-D9A441.svg?style=flat-square)](LICENSE)
[![Workshop: 45–90 min](https://img.shields.io/badge/Workshop-45--90%20min-7FA37E?style=flat-square)](facilitator/facilitator-script.md)
[![Framework: CLEAR](https://img.shields.io/badge/Framework-CLEAR-0B1726?style=flat-square)](framework/CLEAR-framework.md)
[![Built with: Insiders Template](https://img.shields.io/badge/Built%20with-Insiders%20Template-C6604E?style=flat-square)](presentation/lib.js)
[![PRs: Welcome](https://img.shields.io/badge/PRs-Welcome-D9A441?style=flat-square)](CONTRIBUTING.md)

<img src="assets/cover.jpg" alt="Workshop cover slide" width="780">

**A reusable Insiders enablement kit that teaches teams to optimize AI prompts for *cost*, *latency*, *quality*, and operational reuse — using CLEAR, live measurement, evaluation criteria, and a hands-on optimization lab.**

*Built on the Insiders deck template. Designed for CSA-led L300-L400 sessions, then reusable by Insiders with their own engineering teams.*

</div>

---

## 🎯 At a glance

| | |
|---|---|
| **Format** | Live workshop + competition |
| **Duration** | 45-minute core, 60-minute practitioner, or 90-minute L400 lab |
| **Level** | L300-L400 for senior practitioners, tech leads, platform teams, and AI champions |
| **Audience** | Developers, architects, SREs, PMs, CSAs, and team leads using AI assistants in real workflows |
| **Tools required** | None beyond an AI assistant the audience already uses |
| **Reusability** | Run as an Insiders session, then reuse with a team rollout kit and prompt-library operating model |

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
├── labs/
│   ├── l400-optimization-lab.md          ← 90-min advanced lab: measure, eval, operationalize
│   └── team-rollout-kit.md               ← How Insiders reuse this with their teams
│
├── tools/
│   ├── token-budget.mjs                  ← Dependency-free before/after token budget utility
│   └── score-prompt.mjs                  ← Pick a bad prompt and score a rewrite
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

1. **Pick the depth** → 45-minute core, 60-minute practitioner, or 90-minute L400 lab.
2. **Open the deck** → `presentation/Prompt-Smarter-Spend-Less.pptx`
3. **Read the script** → `facilitator/facilitator-script.md` and the matching lab guide.
4. **Go live.** Capture a before/after prompt, token estimate, eval notes, and reuse plan.

| Format | Use when | Primary artifact |
|---|---|---|
| **45-min core** | Large Insiders call or awareness event | CLEAR rewrite + audience vote |
| **60-min practitioner** | Team lunch-and-learn or engineering community | Reusable `.prompt.md` candidate |
| **90-min L400 lab** | CSA/customer workshop, platform team, AI champions | Measured prompt asset + eval notes + rollout plan |

For live scoring:

```bash
node tools/score-prompt.mjs --list
node tools/score-prompt.mjs --bad 5 --candidate after.md --calls 200 --users 50 --price 5
```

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

## 🧪 L300-L400 depth model

CLEAR is the entry point. The advanced session adds engineering discipline around it:

| Discipline | What participants do |
|---|---|
| **Measurement** | Estimate before/after tokens and model annualized impact for their own workflow |
| **Prompt contracts** | Specify required inputs, output schema, constraints, and missing-context behavior |
| **Evaluation** | Test expected and edge inputs against explicit pass/fail criteria |
| **Operationalization** | Promote the prompt into a shared library with owner, version, review cadence, and retirement path |

Start here for the advanced format: [`labs/l400-optimization-lab.md`](labs/l400-optimization-lab.md)

---

## 🌍 Replicating in APAC / EMEA / AMER

The kit is built to travel. See [`apac/replication-guide.md`](apac/replication-guide.md) for:
- What to swap (facilitator card, one regional example)
- What to keep (framework, prompts, scoring, deck chrome)
- Regional facilitation styles + timing variants
- Optional localization

For team-level reuse, use [`labs/team-rollout-kit.md`](labs/team-rollout-kit.md). It includes roles, prep, a 30-day adoption plan, and a prompt-library operating model.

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
