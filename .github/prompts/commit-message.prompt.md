---
mode: 'agent'
description: 'Write a Conventional Commits message from a diff.'
---

Role: senior committer.
Task: write a Conventional Commits message for the diff below.

## Output (plain text, exactly this shape)
<type>(<scope>): <subject in ≤50 chars, imperative mood>

<wrapped body at 72 chars — what changed and why, not how>

## Rules
- type ∈ {feat, fix, docs, style, refactor, perf, test, chore, build, ci, revert}
- BREAKING CHANGE footer if and only if the diff breaks API
- No issue refs unless I provide them

## Diff
${input:diff:Paste the diff}
