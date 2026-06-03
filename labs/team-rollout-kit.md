# Team Rollout Kit
### How Insiders can reuse the workshop with their own teams

This kit helps an Insider convert the session from a one-time event into a team practice. The target outcome is a measured prompt improvement, a reusable prompt library entry, and a lightweight operating model for keeping prompts healthy.

---

## Choose the right format

| Format | Duration | Best for | Outcome |
|---|---:|---|---|
| Awareness | 30-45 min | Large team meeting | Shared vocabulary and one optimized example |
| Practitioner | 60 min | Engineering squad | One reusable team prompt and scorecard |
| L400 lab | 90 min | Platform, SRE, architecture, or AI champions | Measured prompt asset with eval notes and adoption plan |

Use the standard deck for awareness. Use [`l400-optimization-lab.md`](./l400-optimization-lab.md) for practitioner and L400 sessions.

---

## Roles

| Role | Responsibility |
|---|---|
| Facilitator | Keeps time, teaches CLEAR, drives the readout |
| Prompt owner | Brings the real prompt and owns the promoted version |
| Skeptic | Tests edge cases and calls out vague constraints |
| Scribe | Captures before/after tokens, eval notes, and decisions |

For small teams, one person can hold multiple roles. Do not skip the skeptic; that role is what keeps the lab from becoming a formatting exercise.

---

## Prep checklist

- [ ] Pick one high-frequency team workflow: PRs, incidents, architecture reviews, customer updates, test generation, or code review.
- [ ] Bring the real prompt currently used by the team.
- [ ] Bring two realistic inputs: one normal path and one edge path.
- [ ] Decide where reusable prompts live: `.github/prompts/`, shared repo, Loop page, or Teams channel.
- [ ] Run the included token estimate utility once so the facilitator understands the output.

---

## Team measurement worksheet

```text
Team:
Workflow:
Prompt owner:

Usage estimate
- Users:
- Calls per user per day:
- Days per year:
- Price per million input tokens:

Before
- Estimated input tokens:
- Estimated output tokens:
- Known quality issues:

After
- Estimated input tokens:
- Estimated output tokens:
- Quality acceptance criteria:

Operational decision
- Promote? yes / no
- Owner:
- Library path:
- Review cadence:
- Old prompt retired from:
```

---

## Prompt library operating model

Keep the process lightweight enough that teams will actually use it.

1. **Draft** - anyone can submit a prompt, but it must include inputs, output format, and owner.
2. **Review** - a teammate checks CLEAR alignment, failure behavior, and token budget.
3. **Promote** - the prompt becomes the recommended version for a workflow.
4. **Measure** - the owner captures usage feedback and at least one before/after example.
5. **Retire** - old versions are removed from docs, snippets, and chat posts.

Recommended naming:

```text
{{domain}}.{{task}}.v{{major}}.prompt.md
incident.triage.v1.prompt.md
pull-request.description.v1.prompt.md
architecture.review.v1.prompt.md
```

---

## 30-day adoption plan

| Week | Action | Evidence |
|---:|---|---|
| 1 | Run the workshop and promote one prompt | Before/after prompt and token estimate |
| 2 | Add two more high-frequency prompts | Prompt library has at least three reviewed entries |
| 3 | Ask users for failure cases | Edge cases added to eval notes |
| 4 | Retire old prompts and publish the win | Team post with measured savings and quality improvement |

---

## Reuse message for team leaders

```markdown
We're running a 60-minute prompt optimization lab for our team.

Bring one real prompt you use today and two realistic inputs. We'll turn it into a reusable prompt template, measure before/after token usage, test it against an edge case, and decide where it should live in our shared prompt library.

Outcome: one promoted prompt asset the team can reuse immediately.
```

