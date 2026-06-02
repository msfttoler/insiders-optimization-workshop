# The Bad Prompt Pack
### 15 intentionally inefficient prompts — copy/paste straight into your chat

Every prompt below is **self-contained in a single fenced code block** so participants can grab one with a single click and drop it into the session chat.

Pick one. Apply [CLEAR](../framework/CLEAR-framework.md). Defend your rewrite in 30 seconds.

---

## ⚡ Quick share index

| # | Scenario | Primary flaw |
|---|---|---|
| 1 | Code review | Courtesy bloat + no output format |
| 2 | Customer email summary | Contradictory constraints, "also" chain |
| 3 | Architecture recommendation | Zero concrete context |
| 4 | Incident analysis | No structure, "everything" trap |
| 5 | PR description | ~70 wasted opening tokens |
| 6 | Documentation generation | Word repetition, no style guide |
| 7 | Meeting notes summary | 12-item shopping list |
| 8 | SQL query generation | Vague schema + open-ended ask |
| 9 | Unit test generation | No spec, no framework, "all the tests" |
| 10 | Commit message | Anxious draft, no convention |
| 11 | Refactoring suggestion | No goal, no constraints |
| 12 | Status update summary | Restated three different ways |
| 13 | Regex explanation | Asks for "everything" about one symbol |
| 14 | Onboarding doc | No audience, no scope, no format |
| 15 | Slack/Teams message rewrite | Conflicting tone instructions |

---

## 🐛 PROMPT 1 — Code Review *(the "polite paragraph")*

```
PROMPT #1 · CODE REVIEW

Hi there! I was hoping you could possibly take a look at the following
piece of code and let me know what you think of it. I want you to be
really thorough and detailed and please don't miss anything important.
Make sure to look at everything carefully and tell me about bugs, style
issues, security problems, performance things, readability, maintainability,
and anything else that comes to mind. Be professional and friendly.
Thanks so much in advance for your help, I really appreciate it!

Code:
{{code}}
```

**Flaws:** courtesy bloat · no role · no output format · no priority · no length cap.

---

## 🐛 PROMPT 2 — Customer Email Summary *(the "kitchen sink")*

```
PROMPT #2 · CUSTOMER EMAIL SUMMARY

Could you please summarize the following customer email for me?
I need a summary that captures all the important points and also the
sentiment of the customer and also what they are asking for and also
any urgency and also any product or feature mentions and also any
complaints and also any praise and also any action items and also
anything else that might be useful for me to know. Please make sure
the summary is comprehensive but also concise but also detailed but
also brief.

Email:
{{email}}
```

**Flaws:** contradictory constraints (comprehensive AND concise) · "also" chain · no format · no length.

---

## 🐛 PROMPT 3 — Architecture Recommendation *(the "wandering ask")*

```
PROMPT #3 · ARCHITECTURE RECOMMENDATION

I'm building a thing and I need some help thinking through the
architecture. So basically what I'm trying to do is build a system
that does some stuff with data, and I want to know what you would
recommend. I'm thinking maybe microservices but I'm not sure, or maybe
a monolith, or maybe serverless, I don't know. Can you walk me through
your thinking on what the best approach would be and explain the
tradeoffs and also tell me what tools and services I should use and
also any patterns I should follow and also any anti-patterns to avoid
and also how to think about scaling and also security and also cost
and also developer experience? Try to be comprehensive.
```

**Flaws:** zero concrete context · vague problem · "everything" output · no priority.

---

## 🐛 PROMPT 4 — Incident Analysis *(the "throw it over the wall")*

```
PROMPT #4 · INCIDENT ANALYSIS

Take a look at these logs and tell me everything you see and what's
wrong and what to do about it and also any patterns and also any
anomalies and also any recommendations and also anything else that
might be helpful or interesting or noteworthy. Be thorough and don't
miss anything important.

{{logs}}
```

**Flaws:** no role · no triage structure · no confidence scoring · "everything" trap.

---

## 🐛 PROMPT 5 — PR Description *(the "anxious draft")*

```
PROMPT #5 · PR DESCRIPTION

Hi! I was hoping you could possibly help me out with something. I have
this pull request and I would really, really appreciate it if you could
write a nice, friendly, detailed, professional, and helpful description
for it. Please make sure it is good and explains what changed and also
why it changed and also who it might affect and maybe some risks if
there are any. Thanks so much in advance!

Diff:
{{diff}}
```

**Flaws:** ~70 wasted opening tokens · five adjectives that don't constrain · no format.

---

## 🐛 PROMPT 6 — Documentation Generation *(the "echo chamber")*

```
PROMPT #6 · DOCUMENTATION GENERATION

Please write documentation for the following function. The documentation
should document what the function does, what the parameters are, what
the function returns, what errors the function might throw, and any
examples of how to use the function. Make sure the documentation is
well-documented and follows good documentation practices.

{{function}}
```

**Flaws:** "documentation" used 6× · self-referential ("well-documented documentation") · no style guide.

---

## 🐛 PROMPT 7 — Meeting Notes Summary *(the "list of everything")*

```
PROMPT #7 · MEETING NOTES SUMMARY

Below are the notes from a meeting I just had. Please go through them
and pull out: the key points, the decisions made, the action items,
the owners of the action items, the deadlines, any open questions,
any risks, any blockers, any follow-ups needed, any people mentioned,
any projects mentioned, any tools mentioned, and any context that
might be useful. Make sure to be thorough.

{{notes}}
```

**Flaws:** 12-item shopping list · no prioritization · no output format · "be thorough" = unbounded.

---

## 🐛 PROMPT 8 — SQL Query Generation *(the "guess what I want")*

```
PROMPT #8 · SQL QUERY GENERATION

Hey can you write me a SQL query to get some data? I have a database
with users and orders and products and stuff, and I want to know
which customers are doing well and which aren't doing well, and also
some trends, and maybe top sellers too. Make it run fast. Use best
practices. I'm on Postgres I think. Or maybe MySQL. Just give me
the query.
```

**Flaws:** no schema · undefined ("doing well") · unknown dialect · contradictory ("just give me" + "best practices").

---

## 🐛 PROMPT 9 — Unit Test Generation *(the "all the tests")*

```
PROMPT #9 · UNIT TEST GENERATION

I need unit tests for this function. Please write me all the unit tests
that I would need. Test all the edge cases and all the happy paths and
all the error cases and all the boundary conditions and all the input
types and basically everything. Use good test practices. I'm not sure
what testing framework I'm using, just pick one.

{{function}}
```

**Flaws:** "all the tests" is infinite · no framework specified · no coverage target · no mocking strategy.

---

## 🐛 PROMPT 10 — Commit Message *(the "anxious draft")*

```
PROMPT #10 · COMMIT MESSAGE

Hey could you maybe please possibly write a commit message for me?
I made some changes and I want a really good commit message that
explains everything I did and why I did it and what the impact is.
Please make it nice and professional and not too long but also
descriptive enough. Thanks so much!

Diff:
{{diff}}
```

**Flaws:** politeness padding · no convention named (Conventional Commits? Angular?) · contradictory length guidance.

---

## 🐛 PROMPT 11 — Refactoring Suggestion *(the "make it better")*

```
PROMPT #11 · REFACTORING SUGGESTION

Look at this code and make it better. I want it to be more readable
and more maintainable and more performant and more idiomatic and more
testable and also follow SOLID principles and clean code principles
and also be more modern. Please show me the refactored version.

{{code}}
```

**Flaws:** five competing goals · no language idiom anchor · no measurable definition of "better".

---

## 🐛 PROMPT 12 — Status Update Summary *(the "say it three ways")*

```
PROMPT #12 · STATUS UPDATE SUMMARY

I need to write a weekly status update. Can you help me write one
that summarizes what I did this week, and also lists my
accomplishments, and also goes through what I worked on, and also
calls out the things I shipped, and also mentions the wins. Make
it sound good for my manager. Here's what I did:

{{activity}}
```

**Flaws:** five rewordings of the same thing · no audience persona detail · no format · no length.

---

## 🐛 PROMPT 13 — Regex Explanation *(the "explain everything")*

```
PROMPT #13 · REGEX EXPLANATION

Can you explain this regex to me? Please explain every single character
and every single symbol and every single group and what they all do
and why they're there and what would happen if I changed them and
how this regex compares to other regexes that do similar things and
also give me some examples of strings that match and don't match and
also tell me if there are any edge cases or gotchas.

{{regex}}
```

**Flaws:** scope creep ("compare to other regexes") · no audience level · no format.

---

## 🐛 PROMPT 14 — Onboarding Doc *(the "for everyone")*

```
PROMPT #14 · ONBOARDING DOC

Write an onboarding document for our team. It should help new people
get started and be useful for anyone joining at any level. Make sure
to cover everything they need to know. Be thorough and don't leave
anything out. Make it engaging too.

{{context}}
```

**Flaws:** undefined audience (intern? senior? PM?) · "everything" · "engaging" with no tone guide · no sections.

---

## 🐛 PROMPT 15 — Slack/Teams Message Rewrite *(the "conflicting tone")*

```
PROMPT #15 · SLACK/TEAMS MESSAGE REWRITE

Rewrite this message for me. Make it more professional but also more
casual, and friendlier but also more authoritative, and shorter but
also more detailed. Make sure it's clear and not too direct but also
not too soft. It should sound like me.

{{message}}
```

**Flaws:** every requirement contradicts the next · "sound like me" with no voice samples.

---

## 🎯 How to share in the session

**For facilitators**, three options for pushing prompts to the room:

1. **Drop the whole pack** — paste the link to this file in chat at the start.
   `https://github.com/msfttoler/insiders-optimization-workshop/blob/main/prompts/bad-prompts.md`

2. **Drop one prompt at a time** — copy the fenced block for each prompt as you call it out. Each block is self-contained and chat-ready.

3. **Let participants self-serve** — share the link + the index table above. Participants pick whichever scenario resonates with their day job.

> 💡 **Pro tip:** Each block opens with a `PROMPT #N · SCENARIO` header line so when someone pastes their entry in chat, the rest of the room knows immediately which prompt is being optimized.

---

## 🛠 For facilitators

Reference rewrites for prompts 1–7 are in [`optimized-examples.md`](./optimized-examples.md). Prompts 8–15 are intentionally left open — they're great fresh material for repeat audiences, regional variations, or "round 2" if the room is hot.
