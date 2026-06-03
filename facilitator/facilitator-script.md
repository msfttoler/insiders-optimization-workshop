# Facilitator Script
### Prompt Smarter, Spend Less — The AI Optimization Challenge
*Core runtime: 45 minutes. Practitioner runtime: 60 minutes. L400 lab runtime: 90 minutes.*

---

## 🎤 Pre-flight (5 min before start)
- Drop the repo link in chat: `https://github.com/msfttoler/insiders-optimization-workshop`
- *Optional (24h before):* fire the warm-up posts from [`follow-up/pre-session-message.md`](../follow-up/pre-session-message.md) — primes the audience and surfaces real bad prompts you can use live.
- Have the **Bad Prompt Pack** open in a second tab.
- Have **Copilot Chat** / **ChatGPT** / **Azure OpenAI Playground** ready — whichever the audience uses most.
- For L300-L400 delivery, have [`labs/l400-optimization-lab.md`](../labs/l400-optimization-lab.md) and the token budget utility ready:
  `node tools/token-budget.mjs before.md after.md --calls 200 --users 50 --price 5`
- Music on (low). Camera on. Energy up.

---

## 🧠 L300-L400 facilitator contract

Do not position this as "prompt tips." Position it as **prompt engineering operations**:

1. **Measure** before/after tokens instead of relying on generic savings claims.
2. **Design** a prompt contract: inputs, output schema, constraints, and missing-context behavior.
3. **Evaluate** expected and edge inputs for shape, usefulness, completeness, safety, and repeatability.
4. **Operationalize** the winner into a prompt library with owner, version, review cadence, and retirement path.

Use CLEAR as the memorable on-ramp. The advanced value is the engineering loop around it.

---

## ⏱ 00:00 – 00:05 — **Open with a punch** *(Slide 1 → 2)*

> *"Welcome to Insiders. In the next 45 minutes you're going to learn one skill that pays you back every single day. It's not a new tool. It's not a new model. It's craft."*

**[Click to slide 2 — the 70% stat]**

> *"Look at this number. 70%. That's how many of the tokens in your average enterprise prompt do nothing. They don't help the model. They cost you money. They slow down the answer. And — here's the part that surprises people — they make the answer worse."*

> *"Today we're going to fix that. Together. With a framework you'll remember tomorrow and a challenge that puts it in your hands in fifteen minutes."*

**Energy check:** *"Who here has rewritten the same prompt three times this week? Drop a 🙋 in chat."*

---

## ⏱ 00:05 – 00:08 — **Agenda + your role** *(Slide 3)*

> *"Five blocks. Four of them are short. One is yours."*

Walk the agenda. Emphasize: *"At minute 20, you stop being the audience and start being the optimizer. In the L400 version, you leave with a measured prompt asset your team can reuse."*

---

## ⏱ 00:08 – 00:12 — **Why optimize** *(Slides 4 → 6)*

**Slide 4 (divider — Tokens are money. Verbosity is debt.)**
> *"Three reasons every bloated prompt loses. Cost. Latency. Quality."*

**Slide 5 (three-up — Cost / Latency / Quality)**
- *Cost:* "Multiply your prompt by 50,000 developers. By 200 calls a day. You don't have a prompt problem, you have a procurement problem."
- *Latency:* "Long prompts mean long time-to-first-token. Your agent doesn't feel slow — it feels broken."
- *Quality:* "Bury the ask in 300 words of preamble and the model loses the plot. Less context is sharper context."

**Slide 6 (token primer)**
> *"60-second crash course on tokens. Pay attention here even if you think you know this — most people don't."*

Hit the three beats: ~4 chars/token · both input and output cost · context windows are finite.

**Advanced depth anchor:** for L300-L400 rooms, do not debate the generic 70% number. Pivot to measurement:

> *"The exact waste percentage is not the point. The point is that your team can measure its own number in five minutes. We included a dependency-free token budget utility for that reason."*

If time allows, show the command with a before/after prompt pair and explain the annualized assumptions.

---

## ⏱ 00:12 – 00:20 — **Measurement loop + CLEAR framework** *(Slides 7 → 9)*

**Slide 7 (L300-L400 engineering loop)**

> *"This is where the session moves from prompt tips to engineering practice. We measure, evaluate, and promote. If you do those three things, this becomes reusable by a team instead of useful for one chat."*

**Slide 8 (divider — Five-letter rule you'll never forget)**

**Slide 9 (CLEAR five-pillar)**
> *"This is the spine. Write CLEAR on a sticky note. It's the only thing you need to remember today."*

Walk each letter in **30 seconds**:
- **C — Constrain:** "Cap the output. Three bullets. Twenty words. For a reviewer."
- **L — Lean:** "Delete every 'please,' every 'maybe,' every 'I was hoping.'"
- **E — Explicit:** "Name the role. State the task. Show 'good.'"
- **A — Architected:** "Structure beats prose. ## Task. ## Context. ## Output."
- **R — Re-usable:** "Parameterize. Promote. Retire the bloat."

> *"That's it. That's the workshop. The next 25 minutes are about making it stick."*

For senior audiences, add:

> *"CLEAR gets the prompt into shape. Engineering discipline keeps it useful: token budget, eval set, owner, version, retirement path."*

---

## ⏱ 00:20 – 00:30 — **Live demo** *(Slides 10 → 12)*

**Slide 10 (divider — watch a bad prompt lose 60% of its tokens)**

**Slide 11 (Before/After PR description) — *live walkthrough***

Pull up the **before** prompt in your tool of choice. Run it. **Don't** narrate yet — let the audience watch the output crawl in.

> *"Look at that response. It's polite. It's thorough. It's also five paragraphs of nothing useful. Watch what happens when we apply CLEAR."*

Open the **after** prompt. Run it.

> *"Same diff. Same model. 66% fewer input tokens. And the output is shorter, sharper, and ready to paste into a PR."*

Map each CLEAR letter to a change you made. Out loud.

**L300-L400 add-on:** ask the room what they would need before promoting this into a team prompt library. Land these answers:

- Required inputs are explicit.
- Output shape is stable.
- Missing context behavior is defined.
- Two representative examples pass.
- An owner reviews it periodically.

**Slide 12 (Before/After incident analysis) — *quick reveal***

> *"One more. Same pattern. 3am, you're on call. Which one of these would you rather get?"*

**Pause for chat reactions.** Don't skip the pause.

---

## ⏱ 00:30 – 00:45 — **The Challenge** *(Slides 13 → 16)*

**Slide 13 (divider — Your turn)**

> *"Here's where it gets fun. You've got the framework. You've seen it work. Now you do it."*

**Slide 14 (Challenge rules — three cards)**

Read each card. Then **set expectations**:
1. Solo or pairs — your call.
2. 15 minutes on the clock.
3. Pick **one** prompt from the Bad Prompt Pack (link in chat).
4. Submit your rewrite + 30-sec pitch.
5. Audience vote at the end.

For the 60- or 90-minute version, require the advanced submission format from [`labs/l400-optimization-lab.md`](../labs/l400-optimization-lab.md):

1. Prompt contract.
2. Token budget.
3. Two-input eval notes.
4. Adoption plan.

**Slide 15 (scoring stat)**

> *"Three dimensions. Token efficiency. Output quality. Clarity and reusability. Audience votes — or I score if it's close."*

**Slide 16 (Spot the Problem interactive)** — *while the timer runs*

Use this as a **warm-up** if needed. Read the bad prompt aloud. Ask chat to spot the hedges. Reveal the count.

**Start the timer. Music on. Energy up. Move yourself off camera if the platform allows — let them work.**

**Optional check-ins:**
- T-10: *"Ten minutes left. Don't perfect. Ship."*
- T-5: *"Five minutes. If you're stuck, ship what you have."*
- T-2: *"Two minutes. Get it in chat."*

**L400 check-ins:**
- T-25: *"Your prompt is not done until the output contract is testable."*
- T-15: *"Run the edge input. If the prompt guesses, fix the missing-context behavior."*
- T-5: *"Capture the owner, library path, and old prompt to retire."*

---

## ⏱ 00:45 – 00:60 — **Vote, wrap, take it home** *(Slides 17 → 19)*

**Voting (2 min):**
- Read the top 3 submissions (or as many as time allows).
- 30-second pitch from each author.
- Audience reactions decide the winner. Crown the **CLEAR Champion**.

**Slide 17 (divider — Take it with you)**

**Slide 18 (Takeaways three-up)**
> *"Three moves. Compound returns."*
1. Audit your top 3 daily prompts.
2. Start a shared prompt library — **we shipped one for you**: `.github/prompts/` in the repo. Five slash commands. Drop them in any project today.
3. Reuse the team rollout kit — **we shipped that too**: `labs/team-rollout-kit.md`.

**🪞 The recursion reveal (optional, ~30s — *land it if you have time, it's the best laugh of the session*):**
> *"Oh — one more thing. I should be honest with you. The optimized prompts I just showed you? I didn't write them. I wrote a prompt that wrote them. Then I used CLEAR to optimize that prompt. It's in the repo — `prompts/the-meta-prompt.md`. The framework taught itself."*

*(Pause for the laugh. That's the closer.)*

**Slide 19 (Closing)**
> *"Prompt smarter. Spend less. Ship better. The whole kit — script, cheat sheet, prompt pack, `.prompt.md` library, replication guide, meta-prompt — is in the GitHub repo. Tag your wins with #InsidersOptimization, and PR a champion into our hall of fame."*

For L300-L400 rooms:

> *"The ask after today is not 'write nicer prompts.' The ask is to promote one measured, evaluated prompt into your team's library and retire the old one."*

> *"Thank you. See you in the next session."*

---

## 🎯 Facilitator energy notes
- **Don't read slides.** They're posters, not scripts.
- **Don't apologize** for the simplicity of CLEAR. Its memorability *is* the point.
- **Don't skip the pause** after the live demo. The "oh" face is the whole session.
- **Don't go over time.** The kit handles the depth. Your job is momentum.
