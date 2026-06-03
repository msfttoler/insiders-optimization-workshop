// Builds: "Prompt Smarter, Spend Less – The AI Optimization Challenge"
// Uses the Insiders Field Notebook template (lib.js).
const path = require("path");
const lib = require("./lib.js");
const {
  pptxgen, msLogoSvg, svgToB64,
  slideCover, slideDivider, slideQuote, slideThreeUp,
  slideSpeaker, slideClosing, slideBeforeAfter, slideStatHero, slideFramework
} = lib;

function speakerNotes(...blocks) {
  return blocks.join("\n\n");
}

(async () => {
  const msLogoLight = await svgToB64(msLogoSvg("#FAF7EE"));
  const msLogoDark = await svgToB64(msLogoSvg("#0B1726"));

  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Prompt Smarter, Spend Less — The AI Optimization Challenge";
  pres.author = "GitHub Insiders";
  pres.company = "Microsoft";

  const SERIES = "GITHUB INSIDERS  ·  L300-L400 OPTIMIZATION WORKSHOP";
  const DATE = "FY27  ·  GLOBAL";
  const SESSION = "PROMPT SMARTER, SPEND LESS";

  const baseLight = { msLogo: msLogoDark, seriesLabel: SERIES, dateLabel: DATE, sessionLabel: SESSION };
  const baseDark  = { msLogo: msLogoLight, seriesLabel: SERIES, dateLabel: DATE, sessionLabel: SESSION };

  // ───────── 1. COVER
  slideCover(pres, {
    ...baseDark,
    kicker: "INSIDERS LIVE  ·  45–90 MIN  ·  GLOBAL",
    titleLines: ["Prompt Smarter,", "Spend Less."],
    subtitle: "The AI Optimization Challenge — measured savings, reliable outputs, reusable team prompts.",
    meta: [
      { label: "SESSION", name: "L300-L400 Workshop", detail: "Framework + measurement + eval + reuse" },
      { label: "FORMAT", name: "Hands-On Lab", detail: "Optimize. Measure. Promote." }
    ],
    notes: speakerNotes(
      "Goal: establish that this is an L300-L400 working session, not a generic prompt tips talk.",
      "Talk track: \"Welcome to Insiders. Today is about turning prompt craft into engineering discipline. We are going to optimize for cost, latency, quality, and reuse. The win is not a prettier prompt. The win is a measured prompt asset your team can adopt.\"",
      "Set expectations: the 45-minute path gives the core challenge; the 60- and 90-minute paths add measurement, evaluation, and prompt-library operations.",
      "Facilitator move: ask participants to keep one real workflow in mind: PR descriptions, incident triage, architecture review, test generation, customer summaries, or code review."
    )
  });

  // ───────── 2. STAT HERO — the hook
  slideStatHero(pres, {
    ...baseDark,
    kicker: "WHY THIS MATTERS  ·  THE HOOK",
    stat: "70%",
    statLabel: "of the tokens in most enterprise prompts add zero value to the answer.",
    deck: "Every wasted token is real money, real latency, and — worse — a worse answer. The L400 move is to measure your team's number.",
    notes: speakerNotes(
      "Goal: create urgency without over-indexing on the headline number.",
      "Talk track: \"The exact percentage will vary by team, model, and workflow. The important point is that waste compounds. A few extra sentences in a prompt become millions or billions of unnecessary tokens when reused across an enterprise.\"",
      "L300-L400 pivot: \"For a senior audience, I do not want you to trust my number. I want you to measure yours. That is why this kit includes a token-budget utility and a scorer.\"",
      "Optional prompt: \"Drop in chat: where do you see the most repeated AI prompting in your team today?\""
    )
  });

  // ───────── 3. SPEAKER + AGENDA
  slideSpeaker(pres, {
    ...baseLight,
    kicker: "AGENDA  ·  YOUR HOST",
    title: "One skill. Three depths. Reusable by every team.",
    deck: "Run it as a 45-minute challenge, a 60-minute practitioner session, or a 90-minute L400 lab.",
    agenda: [
      ["00–10", "Cost, latency, quality: the optimization case"],
      ["10–20", "CLEAR framework + token measurement"],
      ["20–30", "Live demo: before → after → measured"],
      ["30–60", "Practitioner lab: optimize and evaluate"],
      ["60–90", "L400 add-on: promote into a team library"]
    ],
    speaker: {
      kicker: "YOUR FACILITATOR",
      initials: "IN",
      name: "Insider Facilitator",
      role: "GitHub Insiders · Developer Productivity",
      bio: "Runs the live challenge, keeps the energy up, narrates the demo, and judges the entries. Swap this card with your own profile before delivery."
    },
    notes: speakerNotes(
      "Goal: help the room understand which depth path they are in.",
      "Talk track: \"This session is reusable at three depths. In 45 minutes, you learn the framework and compete. In 60 minutes, you produce a reusable team prompt candidate. In 90 minutes, you leave with a measured prompt, eval notes, owner, review cadence, and retirement plan.\"",
      "Facilitator instruction: before delivery, choose one path and say it explicitly. Do not try to run the full 90-minute lab in a 45-minute slot.",
      "Transition: \"First, let's make the business case. Why does prompt optimization matter beyond personal productivity?\""
    )
  });

  // ───────── 4. DIVIDER — Chapter 1: Why
  slideDivider(pres, {
    ...baseLight,
    chapter: 1,
    kicker: "CHAPTER 01  ·  WHY OPTIMIZE",
    titleLines: ["Tokens are money.", "Verbosity is debt."],
    deck: "Cost, latency, quality — three reasons the bloated prompt always loses.",
    notes: speakerNotes(
      "Goal: shift the room from individual prompting to enterprise impact.",
      "Talk track: \"Every prompt is part of a system. If a prompt is copied into a slash command, an agent instruction, a runbook, or a team template, its inefficiency scales with usage. That is why verbosity is debt.\"",
      "Emphasize: the target is not short prompts at all costs. The target is the smallest prompt that reliably produces the required outcome.",
      "Transition: \"There are three ways this debt shows up: cost, latency, and quality.\""
    )
  });

  // ───────── 5. THREE-UP — Three reasons
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "THE BUSINESS CASE",
    titleLines: ["Three reasons", "every bloated prompt loses."],
    deck: "Optimization is not a \u201Cnice to have\u201D — it is the difference between a demo prompt and a production prompt asset.",
    cards: [
      { title: "Cost",    body: "Every token in. Every token out. Multiply by 50,000 developers and 200 calls a day. The bill is real." },
      { title: "Latency", body: "Longer prompts = longer time-to-first-token. Slow agents feel broken — even when they're correct." },
      { title: "Quality", body: "Models pay attention to what's emphasized. Bury the ask in fluff and the answer drifts. Less is sharper." }
    ],
    notes: speakerNotes(
      "Goal: make the optimization case concrete for technical and business stakeholders.",
      "Cost talk track: \"Input tokens and output tokens both count. If a bad prompt is embedded in a repeated workflow, the waste is recurring, not one-time.\"",
      "Latency talk track: \"Long prompts often mean slower time-to-first-token, but latency is not only prompt length. Model choice, retrieval size, tool calls, network path, and output length all matter. The advanced move is to measure the workflow, not guess.\"",
      "Quality talk track: \"Models respond to emphasis. If the actual ask is buried below greetings, hedges, and repeated requirements, the model has to infer priority. CLEAR makes priority explicit.\"",
      "Facilitator move: ask, \"Which of these three hurts your team most today: cost, latency, or quality?\""
    )
  });

  // ───────── 6. TOKEN PRIMER (three-up, plain-language)
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "TOKEN PRIMER  ·  60 SECONDS",
    titleLines: ["What a token is —", "in plain language."],
    deck: "You don't need to be a researcher. You do need to feel the cost of a sentence.",
    cards: [
      { title: "A token ≈ 4 chars", body: "Roughly ¾ of an English word. 'Optimization' is 2 tokens. A 500-word email is ~650 tokens." },
      { title: "Both ways count",   body: "You pay for the prompt AND the response. Long outputs cost as much as long inputs — often more." },
      { title: "Context has a ceiling", body: "Every model has a window. Fill it with filler and you push out the part that matters: the answer." }
    ],
    notes: speakerNotes(
      "Goal: give enough token intuition to make measurement meaningful.",
      "Talk track: \"A token is the unit the model reads and writes. You do not need tokenizer theory to use this, but you do need to feel that every sentence is a transaction.\"",
      "Explain: \"You pay on the way in and often on the way out. A vague prompt tends to produce a vague and long answer, so it wastes both sides.\"",
      "Context-window point: \"The prompt competes with system instructions, conversation history, retrieved docs, tool output, and the answer. Filler can push out signal.\"",
      "L400 note: \"For production cost modeling, validate with the provider tokenizer. For workshops, our utility is intentionally approximate and transparent.\""
    )
  });

  // ───────── 7. THREE-UP — L400 depth
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "L300-L400  ·  THE ENGINEERING LOOP",
    titleLines: ["Don't just rewrite.", "Operationalize."],
    deck: "CLEAR gets the prompt into shape. The advanced session makes it measurable, testable, and reusable.",
    cards: [
      { title: "Measure", body: "Estimate before/after tokens with real usage assumptions. Replace generic savings claims with your team's data." },
      { title: "Evaluate", body: "Run expected and edge inputs. Check output shape, usefulness, safety, completeness, and repeatability." },
      { title: "Promote", body: "Assign owner, version, review cadence, and retirement path. A prompt without lifecycle is just a snippet." }
    ],
    notes: speakerNotes(
      "Goal: make the session credible for L300-L400 audiences.",
      "Talk track: \"CLEAR is the mnemonic. This slide is the operating model. Senior teams do not need another list of tips; they need a loop: measure the baseline, evaluate the rewrite, and promote the winner into a managed library.\"",
      "Measure: \"Use real usage assumptions: users, calls per day, days per year, and price per million tokens.\"",
      "Evaluate: \"Run a normal input and an edge input. Score output shape, usefulness, completeness, safety, and repeatability.\"",
      "Promote: \"A prompt is not reusable until it has an owner, version, review cadence, and a retirement path for the old prompt.\""
    )
  });

  // ───────── 8. DIVIDER — Chapter 2: Framework
  slideDivider(pres, {
    ...baseLight,
    chapter: 2,
    kicker: "CHAPTER 02  ·  THE FRAMEWORK",
    titleLines: ["A five-letter rule", "you'll never forget."],
    deck: "C·L·E·A·R — the only thing you need to remember when you sit down to write a prompt.",
    notes: speakerNotes(
      "Goal: introduce CLEAR as the simple front door into the deeper engineering loop.",
      "Talk track: \"The framework is intentionally memorable. It is not the entire discipline; it is the checklist you can apply in the moment before you hit send.\"",
      "Facilitator move: tell participants they will use these five letters during the challenge and during scoring.",
      "Transition: \"Let's walk the five moves quickly, then we will apply them live.\""
    )
  });

  // ───────── 9. FRAMEWORK — CLEAR
  slideFramework(pres, {
    ...baseLight,
    kicker: "THE C·L·E·A·R FRAMEWORK",
    titleLines: ["CLEAR.", "Five moves. Better prompts."],
    items: [
      { letter: "C", title: "Constrain",   body: "Cap the output. Specify format, length, audience. 'Three bullets, max 20 words each.'" },
      { letter: "L", title: "Lean",        body: "Cut courtesy, hedging, restatement. The model doesn't need 'please' or 'I was hoping…'" },
      { letter: "E", title: "Explicit",    body: "Say what 'good' looks like. Show one example. Name the role. Banish ambiguity." },
      { letter: "A", title: "Architected", body: "Use structure: ## Task, ## Context, ## Output. Lists beat paragraphs every time." },
      { letter: "R", title: "Re-usable",   body: "Promote winners to a prompt library. Optimize once, save everywhere." }
    ],
    notes: speakerNotes(
      "Goal: teach the five moves with concise examples.",
      "C talk track: \"Constrain the output: format, length, audience, and acceptance criteria. 'Be detailed' is not a constraint. 'Three bullets, fifteen words each' is.\"",
      "L talk track: \"Lean means deleting courtesy, hedges, repeated asks, and emotional framing. The model does not need 'I was hoping' to be helpful.\"",
      "E talk track: \"Explicit means role, task, and what good looks like. If the model must infer the job, the output will drift.\"",
      "A talk track: \"Architected prompts use headings, lists, tables, schemas, and fenced blocks. Structure in creates structure out.\"",
      "R talk track: \"Reusable prompts replace hard-coded context with placeholders and live somewhere the team can find, review, and improve.\"",
      "Interaction: ask the audience which letter they most often skip."
    )
  });

  // ───────── 10. DIVIDER — Chapter 3: Demo
  slideDivider(pres, {
    ...baseLight,
    chapter: 3,
    kicker: "CHAPTER 03  ·  LIVE DEMO",
    titleLines: ["Watch a bad prompt", "lose 60% of its tokens —", "and get a better answer."],
    deck: "We'll rewrite a real-world PR description prompt in front of you.",
    notes: speakerNotes(
      "Goal: set up a live before/after demonstration.",
      "Talk track: \"Now we move from framework to evidence. We will use the same task, same model, same input style. The only thing changing is the prompt.\"",
      "Facilitator instruction: have the before and after prompts ready to paste. Do not type them live. If the model call fails, use the slide and continue.",
      "Transition: \"First, watch the bad prompt produce a plausible but inefficient answer.\""
    )
  });

  // ───────── 11. BEFORE / AFTER #1 — PR description
  slideBeforeAfter(pres, {
    ...baseLight,
    kicker: "LIVE DEMO  ·  PR DESCRIPTION",
    title: "Pull-request description generator",
    deck: "Real prompt from a real team. Watch the fluff disappear — then measure the operating impact.",
    beforeTitle: "350 tokens. Wandering answer.",
    afterTitle: "120 tokens. Sharper answer.",
    before:
      "Hi! I was hoping you could possibly help me out with something. " +
      "I have this pull request and I would really, really appreciate it " +
      "if you could write a nice, friendly, detailed, professional, and " +
      "helpful description for it. Please make sure it is good and explains " +
      "what changed and also why it changed and also who it might affect " +
      "and maybe some risks if there are any. Thanks so much in advance!",
    after:
      "Role: senior reviewer.\n" +
      "Task: write a PR description from the diff below.\n\n" +
      "## Output (markdown)\n" +
      "**Summary** — 1 sentence\n" +
      "**Changes** — 3 bullets, ≤15 words\n" +
      "**Risk** — 1 sentence (or 'none')\n\n" +
      "## Diff\n{{diff}}",
    tokenBadge: "≈ 66% TOKEN REDUCTION  ·  TEAM-REUSABLE OUTPUT",
    notes: speakerNotes(
      "Goal: show the entire CLEAR transformation in one concrete example.",
      "Before talk track: \"This prompt sounds polite and professional, but the model has to infer priority. Nice, friendly, detailed, professional, and helpful are adjectives, not requirements.\"",
      "After talk track: \"Now the role is clear, the task is clear, and the output shape is constrained. The reusable part is the template; the variable part is the diff.\"",
      "CLEAR mapping: C = one summary, three bullets, one risk line. L = greetings and hedges removed. E = senior reviewer plus task. A = markdown sections. R = diff placeholder.",
      "L400 prompt: \"Before this becomes a team standard, what evidence do we need?\" Land: token reduction, output consistency, edge-case behavior, owner, and library path.",
      "Demo command: node tools/score-prompt.mjs --bad 5 --candidate after.md --calls 200 --users 50 --price 5"
    )
  });

  // ───────── 12. BEFORE / AFTER #2 — Incident analysis
  slideBeforeAfter(pres, {
    ...baseLight,
    kicker: "DEMO  ·  INCIDENT ANALYSIS",
    title: "Production incident triage",
    deck: "Same logs, two prompts. One produces a novel. One produces a runbook.",
    beforeTitle: "Verbose, ambiguous",
    afterTitle: "Structured, scannable",
    before:
      "Can you take a look at these logs and tell me everything you " +
      "see and also what might be wrong and what we might do about it " +
      "and any patterns and anything else you think is important? Be " +
      "thorough. Don't miss anything. Logs follow…",
    after:
      "Role: SRE on-call.\n" +
      "Task: triage the logs below.\n\n" +
      "## Output\n" +
      "1. Most likely root cause (1 line)\n" +
      "2. Top 3 suspect components\n" +
      "3. Next 3 commands to run\n" +
      "4. Confidence: high / medium / low\n\n" +
      "## Logs\n{{logs}}",
    tokenBadge: "≈ 55% REDUCTION  ·  ACTIONABLE OUTPUT",
    notes: speakerNotes(
      "Goal: show that CLEAR applies beyond PR descriptions and into operational workflows.",
      "Talk track: \"At 3am, you do not want a beautiful essay. You want a likely root cause, suspect components, next commands, and confidence. This is the same optimization pattern: reduce ambiguity, constrain the output, and make the answer actionable.\"",
      "L400 angle: \"Incident prompts need explicit uncertainty handling. If logs are incomplete, the prompt should surface that instead of inventing certainty.\"",
      "Interaction: ask, \"Which output would you rather paste into an on-call channel?\"",
      "Transition: \"Now you are going to apply the same pattern.\""
    )
  });

  // ───────── 13. DIVIDER — Chapter 4: Challenge
  slideDivider(pres, {
    ...baseLight,
    chapter: 4,
    kicker: "CHAPTER 04  ·  THE CHALLENGE",
    titleLines: ["Your turn.", "Optimize.", "Then prove it."],
    deck: "Core path: submit and vote. Advanced path: measure, evaluate, and promote.",
    notes: speakerNotes(
      "Goal: move participants from observing to doing.",
      "Talk track: \"The challenge is not to be clever. It is to produce something reusable. In the core path, rewrite and pitch. In the advanced path, capture measurement, eval notes, and an adoption plan.\"",
      "Facilitator instruction: repeat the submission format before starting the timer. Point to facilitator/hands-on-challenge.md if participants need the template.",
      "Transition: \"Pick one prompt or one real workflow. Apply CLEAR. Then prove the improvement.\""
    )
  });

  // ───────── 14. CHALLENGE RULES (three-up)
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "CHALLENGE  ·  HOW IT WORKS",
    titleLines: ["The rules", "scale by depth."],
    deck: "Solo or pairs. One prompt. Core challenge for energy; L400 lab for reusable team assets.",
    cards: [
      { title: "Pick a real workflow", body: "Use the Bad Prompt Pack or bring a high-frequency team prompt that already costs time." },
      { title: "Apply CLEAR + eval",   body: "Constrain, lean, structure, then test expected and edge inputs for consistency." },
      { title: "Promote the winner",   body: "Capture owner, library path, review cadence, and the old prompt to retire." }
    ],
    notes: speakerNotes(
      "Goal: make the challenge instructions unambiguous.",
      "Talk track: \"You can use the Bad Prompt Pack or bring a real prompt from your team. If you are doing the advanced lane, do not stop at the rewrite. Run the edge case and write down where the prompt will live.\"",
      "Core timing: 15 minutes rewrite, 2 minutes shortlist, 3-5 minutes vote.",
      "Advanced timing: 25-30 minutes lab time. Check in halfway: 'Does your prompt define missing-context behavior?'",
      "Facilitator moves: encourage pairs, keep the timer visible, and remind people that done beats perfect."
    )
  });

  // ───────── 15. STAT HERO — Scoring
  slideStatHero(pres, {
    ...baseDark,
    kicker: "SCORING  ·  THREE EQUAL DIMENSIONS",
    stat: "5",
    statLabel: "Prompt contract  ·  Measurement  ·  Eval evidence  ·  Operational reuse  ·  Risk control",
    deck: "For live demos, run the scorer: pick a bad prompt, compare the rewrite, and show token reduction + CLEAR checks.",
    notes: speakerNotes(
      "Goal: explain scoring and introduce the CLI scorer for the demo.",
      "Talk track: \"For a fast room, we score three things: token efficiency, output quality, and clarity/reusability. For the L400 lab, we add prompt contract, measurement, eval evidence, operational reuse, and risk control.\"",
      "Live scorer talk track: \"If you want a repeatable demo score, use the scorer. Pick the bad prompt number, point it at the rewrite, and it prints token reduction, estimated annual input savings, and CLEAR checks.\"",
      "Command: node tools/score-prompt.mjs --list",
      "Command: node tools/score-prompt.mjs --bad 5 --candidate after.md --calls 200 --users 50 --price 5",
      "Important caveat: \"This is a deterministic pre-filter. Finalists still need to run the prompt against realistic inputs.\""
    )
  });

  // ───────── 16. INTERACTIVE — Spot the Problem (quote-as-prompt)
  slideQuote(pres, {
    ...baseLight,
    kicker: "INTERACTIVE  ·  SPOT THE PROBLEM",
    segmentLabel: "30 SECONDS",
    quote: "Hey there! I was wondering if maybe you could possibly take a quick look at this code and tell me, like, anything you notice that might possibly be wrong or could perhaps be improved in some way?",
    attribution: "What's broken? Drop your answer in chat.",
    attributionDetail: "HINT — count the hedges. Count the words. Now find the actual ask.",
    notes: speakerNotes(
      "Goal: keep the room active while reinforcing Lean and Explicit.",
      "Talk track: \"Before you optimize, you need to see the waste. Count the hedges first. Then ask: what is the actual task?\"",
      "Expected answers: possibly, maybe, like, perhaps, quick look, anything you notice, might possibly be wrong, improved in some way.",
      "Teaching point: \"The prompt asks for everything and nothing. A better version would name the role, task, output format, and limit.\"",
      "Use this slide if energy dips during the hands-on block or while participants finish submissions."
    )
  });

  // ───────── 17. DIVIDER — Chapter 5: Takeaways
  slideDivider(pres, {
    ...baseLight,
    chapter: 5,
    kicker: "CHAPTER 05  ·  TAKE IT WITH YOU",
    titleLines: ["Five rules.", "One page.", "Use it Monday."],
    deck: "Cheat sheet, replication kit, and the prompts you optimized today — all in the repo.",
    notes: speakerNotes(
      "Goal: shift from session energy to adoption.",
      "Talk track: \"If this ends when the call ends, we failed. The kit exists so you can run the same motion with your team: pick a repeated workflow, optimize it, measure it, test it, and promote it.\"",
      "Point out assets: README for navigation, facilitator script for delivery, labs/l400-optimization-lab.md for advanced sessions, labs/team-rollout-kit.md for reuse, tools/score-prompt.mjs for demo scoring.",
      "Transition: \"Here are the three moves I want you to take after today.\""
    )
  });

  // ───────── 18. TAKEAWAYS (three-up)
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "WHAT TO DO MONDAY",
    titleLines: ["Three moves.", "Make it stick."],
    deck: "The outcome is not a better chat message. The outcome is a reusable prompt asset with evidence.",
    cards: [
      { title: "Audit your top 3",    body: "Find the prompts your team runs daily. Apply CLEAR. Measure before/after token count." },
      { title: "Promote with evidence", body: "Owner, version, eval notes, token budget, review cadence. No orphan prompt snippets." },
      { title: "Run it with your team", body: "Use the team rollout kit for a 60- or 90-minute reusable lab." }
    ],
    notes: speakerNotes(
      "Goal: give concrete next steps that make the workshop reusable.",
      "Talk track: \"First, audit your top three repeated prompts. Do not start with the hardest prompt; start with the prompt you run most often. Second, promote with evidence: owner, version, eval notes, token budget, and review cadence. Third, run this with your team.\"",
      "CSA angle: \"For customer or field teams, the artifact is the story: before prompt, after prompt, measured reduction, quality evidence, and adoption path.\"",
      "Facilitator instruction: invite participants to PR strong prompts into the community wins file or share them in the Insiders channel."
    )
  });

  // ───────── 19. CLOSING
  slideClosing(pres, {
    ...baseDark,
    kicker: "THANK YOU  ·  NOW GO PROMPT SMARTER",
    titleLines: ["Prompt smarter.", "Spend less.", "Ship better."],
    deck: "Take the kit. Run it with your team. Promote one measured prompt and retire the old one.",
    credits: "Built for GitHub Insiders  ·  Reusable by regions and teams  ·  Full L400 lab in the repo",
    notes: speakerNotes(
      "Goal: close with a crisp commitment.",
      "Talk track: \"Prompt smarter. Spend less. Ship better. The next step is simple: promote one measured prompt and retire the old one.\"",
      "Call to action: \"Run the 60-minute team rollout with one squad. Bring one real prompt, two realistic inputs, and leave with a reusable prompt asset.\"",
      "Final chat drop: repo link, L400 lab path, team rollout kit path, and score-prompt command.",
      "Close: thank participants, name the CLEAR Champion if applicable, and ask them to share wins with #InsidersOptimization."
    )
  });

  const out = path.join(__dirname, "Prompt-Smarter-Spend-Less.pptx");
  await pres.writeFile({ fileName: out });
  console.log("Wrote " + out);
})();
