# Hands-On Challenge — Participant Guide
### Prompt Smarter, Spend Less

Welcome to **The AI Optimization Challenge**. In the next 15 minutes you will rewrite a real-world bad prompt and see — in front of your peers — how much sharper, cheaper, and better it gets.

No setup. No special tools. Any AI assistant you already use will do.

---

## ⚡ How it works

1. **Pick one prompt** from the [Bad Prompt Pack](../prompts/bad-prompts.md). Any of the fifteen.
2. **Rewrite it** using the [CLEAR framework](../framework/CLEAR-framework.md). 15 minutes on the clock.
3. **Test it** in the AI tool you use most (Copilot Chat, ChatGPT, Azure OpenAI, Claude — any of them).
4. **Submit** your rewrite in the session chat / channel.
5. **Pitch it** in 30 seconds. The audience votes. The room picks a CLEAR Champion.

---

## 🎯 What "good" looks like

A winning entry has all five of these:

- ✅ **Constrained output** — explicit format, length, audience.
- ✅ **Lean wording** — no courtesy, hedges, or restatement.
- ✅ **Explicit role + task** — the model knows who it is and what it must do.
- ✅ **Architected** — uses headings, lists, or fenced blocks; not a wall of text.
- ✅ **Re-usable** — anything variable is a `{{placeholder}}`; you'd save this to a library.

If you can read your rewrite aloud in **under 20 seconds**, you're probably in good shape.

---

## 🧪 How to test your prompt

A quick three-step sanity check:

1. **Run it** in your AI tool with realistic sample input.
2. **Read the output** as if you were the person who has to act on it.
3. **Ask yourself:** *"Could I paste this into Slack / a PR / a ticket without editing?"* If yes — you're done.

> 💡 **Pro tip:** Run your rewrite **twice** with two different inputs. If the shape of the output stays consistent, your structure is working.

---

## 📝 Submission format

Drop this into chat:

```
🏆 CHALLENGE ENTRY — {{your name}}
Original prompt #: {{1-15}}

—— MY REWRITE ——
{{your rewritten prompt}}

—— WHY IT'S BETTER ——
- {{one line on what you constrained}}
- {{one line on what you removed}}
- {{one line on the structure you added}}
```

---

## 🗣 Your 30-second pitch

When the facilitator calls on you, hit three beats:

1. **What was broken** (1 sentence)
2. **What you changed** (1–2 sentences — name the CLEAR letters)
3. **Why it's better** (1 sentence — output quality OR token reduction)

That's it. Don't read your prompt aloud. The audience can see it in chat.

---

## 🚦 Skill-level lanes

Use whichever lane fits you. There is no "right" lane.

| Lane | If this is you… | Try this approach |
|---|---|---|
| 🟢 **Just starting** | "I've used Copilot but never thought about prompts" | Pick prompt **#5** (PR Description), **#10** (Commit Message), or **#15** (Message Rewrite). They have the most obvious bloat. Apply just **L** (Lean) — delete everything that doesn't tell the model what to do. |
| 🟡 **Comfortable** | "I write prompts every day" | Pick **#2**, **#4**, **#9**, or **#12**. Apply all five CLEAR letters. Add a structured output template. |
| 🔴 **Advanced** | "I build agents / prompt libraries" | Pick **#3**, **#8**, or **#14**. Add `{{placeholders}}` for every piece of context. Bonus: write the prompt so it asks the user for missing context instead of guessing. |

---

## ❓ FAQ

**Q: Can I work in a pair?**
A: Yes. Pairs often win — one person rewrites, the other plays "skeptic" and counts wasted words.

**Q: Do I have to use a specific AI tool?**
A: No. The framework is tool-agnostic. Use what you already use.

**Q: What if I don't finish in 15 minutes?**
A: Ship what you have. Done > perfect. You can always polish after the session.

**Q: What if my rewrite is shorter but the output is worse?**
A: That's a great teaching moment — bring it. We'll diagnose live.

---

## 🏆 Prizes

- 🥇 **CLEAR Champion** — bragging rights + featured in the post-session follow-up.
- 🥈 **Sharpest Cut** — biggest visible token reduction.
- 🥉 **Most Re-usable** — best template-ready rewrite.

(No physical prizes. The win is the skill.)
