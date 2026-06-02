# `.github/prompts/` — Prompt Library Starter Kit

Five **production-ready GitHub Copilot prompt files** you can drop into any repository today. Each one is the optimized, CLEAR-aligned version of a common task — the same rewrites we use as facilitator references in the workshop.

## What this is

These are **`.prompt.md` files** — GitHub Copilot's reusable prompt format. Drop them into any repo's `.github/prompts/` folder and Copilot Chat will surface them as **slash commands** (`/code-review`, `/pr-description`, etc.) right inside VS Code, Visual Studio, and the GitHub Copilot Chat web UI.

## What's included

| File | Slash command | Purpose |
|---|---|---|
| `pr-description.prompt.md`        | `/pr-description`        | Clean, mergeable PR description from a diff |
| `code-review.prompt.md`           | `/code-review`           | Ranked review: 3 risks, 3 improvements, 3 tests |
| `incident-triage.prompt.md`       | `/incident-triage`       | Production-log triage as a runbook |
| `customer-email-summary.prompt.md`| `/customer-email-summary`| Decision-ready summary of a customer email |
| `commit-message.prompt.md`        | `/commit-message`        | Conventional Commits message from a diff |

## Use them in 30 seconds

```bash
# In any repo you own:
mkdir -p .github/prompts
curl -L https://raw.githubusercontent.com/msfttoler/insiders-optimization-workshop/main/.github/prompts/pr-description.prompt.md \
  -o .github/prompts/pr-description.prompt.md
```

Or just **clone this repo and copy** the whole folder.

## Why these are different from "regular" prompts

Every file in here demonstrates **CLEAR** end-to-end:

- **C — Constrain** — every output has explicit format and length caps
- **L — Lean** — zero courtesy, zero hedging, zero filler
- **E — Explicit** — every prompt names a role and a task
- **A — Architected** — `##` sections, lists, fenced shapes
- **R — Re-usable** — `${input:name:hint}` placeholders, ready for your inputs

> 💡 **Add your own:** PR welcome. See [`../../CONTRIBUTING.md`](../../CONTRIBUTING.md).
