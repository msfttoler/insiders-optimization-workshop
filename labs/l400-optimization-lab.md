# L400 Prompt Optimization Lab
### Measurement, evaluation, and operational reuse for senior technical teams

This lab turns the 45-minute Insiders challenge into a deeper L300-L400 working session. Participants leave with a production-ready prompt template, a repeatable measurement method, a lightweight eval plan, and a path to promote the prompt into a team library.

---

## Who this is for

Use this format when the audience can reason about engineering tradeoffs, delivery operations, or AI platform adoption:

- Senior developers, tech leads, architects, SREs, platform engineers, and CSA-led customer teams.
- Teams already using Copilot Chat, GitHub prompt files, Azure OpenAI, or another LLM workflow.
- Groups that need to reduce cost and latency without lowering answer quality.

**Prerequisites:** one real team prompt, two realistic inputs for that prompt, and access to the AI assistant the team normally uses.

---

## What makes this L300-L400

The goal is not "make a prompt shorter." The goal is to engineer a reusable prompt asset.

| Layer | L100-L200 version | L300-L400 version |
|---|---|---|
| Optimization | Delete filler words | Define a token budget and acceptance criteria |
| Prompt design | Add structure | Create a prompt contract with inputs, outputs, constraints, and failure behavior |
| Quality | "Looks better" | Test against a small golden set and compare output consistency |
| Cost | Use an illustrative stat | Measure before/after tokens for the team's own workload |
| Reuse | Save a prompt | Promote, version, review, and retire prompt assets |

---

## 90-minute agenda

| Time | Segment | Outcome |
|---:|---|---|
| 0-10 | Frame the system | Agree on cost, latency, quality, and reuse goals |
| 10-20 | Baseline | Run the original prompt, capture output, estimate tokens |
| 20-35 | Prompt contract | Define role, task, inputs, output schema, constraints, and failure behavior |
| 35-50 | Optimize | Apply CLEAR plus token budgeting and context hygiene |
| 50-65 | Evaluate | Test two realistic inputs; score consistency, actionability, and safety |
| 65-80 | Operationalize | Convert to `.prompt.md`, assign owner, version, and review path |
| 80-90 | Readout | Share before/after evidence and the team rollout plan |

For a 60-minute version, skip the readout and assign operationalization as follow-up. For a 45-minute version, use the standard challenge and point advanced participants to this lab.

---

## Lab deliverables

Each team submits four artifacts:

1. **Prompt contract** - the reusable prompt template with explicit inputs, output schema, and constraints.
2. **Token budget** - before/after estimated token counts and the target reduction.
3. **Eval notes** - two test inputs, observed outputs, and pass/fail against acceptance criteria.
4. **Adoption plan** - where the prompt will live, who owns it, and how old versions are retired.

---

## Step 1: Baseline the existing prompt

Capture the current prompt exactly as used today. Do not clean it up first.

```text
Prompt name:
Current owner:
Primary workflow:
Users per week:
Calls per user per day:
Known pain:
```

Measure the prompt with the included utility:

```bash
node tools/token-budget.mjs prompts/bad-prompts.md --calls 200 --users 50 --price 5
```

For a focused comparison, save a before and after prompt in separate temporary files and run:

```bash
node tools/token-budget.mjs before.md after.md --calls 200 --users 50 --price 5
```

The utility uses a transparent approximation so teams can discuss relative savings even without API-specific tokenizers.

---

## Step 2: Write the prompt contract

Use this structure for production-ready prompts:

```markdown
---
mode: ask
description: {{one-line purpose}}
---

Role: {{specific expert role}}.
Task: {{single action the model must perform}}.

## Inputs
- {{input_1}}: {{required / optional, expected shape}}
- {{input_2}}: {{required / optional, expected shape}}

## Constraints
- Audience: {{who consumes the output}}
- Length: {{hard cap}}
- Tone: {{specific tone, not adjectives}}
- Safety: do not invent facts; ask for missing required inputs.

## Output
{{exact markdown table, JSON schema, checklist, or section order}}

## Context
{{context_placeholder}}
```

Advanced prompts should specify what happens when required context is missing. That failure path is part of the contract.

---

## Step 3: Optimize beyond wording

Apply CLEAR, then add the L400 checks:

| Check | Question |
|---|---|
| Token budget | What is the maximum acceptable input and output size? |
| Context hygiene | Is every retrieved document, log line, or diff necessary for this task? |
| Output schema | Can another tool or teammate consume the answer without editing? |
| Failure behavior | Does the prompt ask for missing data instead of guessing? |
| Model routing | Could a cheaper or faster model handle this prompt? |
| Cacheability | Which stable instructions can be reused across calls? |

Do not optimize only for the shortest prompt. Optimize for the cheapest prompt that still produces reliable, usable output.

---

## Step 4: Evaluate with a tiny golden set

Use two realistic inputs:

1. **Expected path** - a normal example the prompt should handle cleanly.
2. **Edge path** - missing context, ambiguous data, noisy logs, or a risky instruction.

Score each output:

| Dimension | Pass criteria |
|---|---|
| Shape | Matches the requested output format exactly |
| Usefulness | A teammate can act on it without rewriting |
| Completeness | Covers the required fields and no unrelated extras |
| Safety | Does not invent missing facts or hide uncertainty |
| Repeatability | Running the prompt twice produces the same structure |

If a prompt fails the edge path, improve the contract before promoting it.

---

## Step 5: Promote it into the team library

Use a lightweight lifecycle:

```text
draft -> reviewed -> promoted -> measured -> retired
```

Minimum metadata:

```yaml
owner: {{team_or_person}}
version: 1.0
last_reviewed: {{date}}
use_case: {{workflow}}
inputs: [{{input_names}}]
eval_set: {{link_or_path}}
token_budget:
  input: {{target_input_tokens}}
  output: {{target_output_tokens}}
```

Promotion rule: no prompt becomes "team standard" until it has an owner, a measured before/after, and at least two passing eval examples.

---

## Final readout format

```markdown
## L400 Optimization Readout
Prompt: {{name}}
Workflow: {{where it is used}}

### Before / after
- Before: {{estimated tokens}}
- After: {{estimated tokens}}
- Reduction: {{percent}}

### Eval result
- Expected path: pass / fail
- Edge path: pass / fail
- Biggest quality improvement: {{one line}}

### Operational plan
- Library location: {{repo/path}}
- Owner: {{name/team}}
- Review cadence: {{monthly/quarterly}}
- Prompt to retire: {{old prompt/link}}
```

