// Builds: "Prompt Smarter, Spend Less – The AI Optimization Challenge"
// Uses the Insiders Field Notebook template (lib.js).
const lib = require("./lib.js");
const {
  pptxgen, msLogoSvg, svgToB64,
  slideCover, slideDivider, slideQuote, slideThreeUp,
  slideSpeaker, slideClosing, slideBeforeAfter, slideStatHero, slideFramework
} = lib;

(async () => {
  const msLogoLight = await svgToB64(msLogoSvg("#FAF7EE"));
  const msLogoDark = await svgToB64(msLogoSvg("#0B1726"));

  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Prompt Smarter, Spend Less — The AI Optimization Challenge";
  pres.author = "GitHub Insiders";
  pres.company = "Microsoft";

  const SERIES = "GITHUB INSIDERS  ·  OPTIMIZATION WORKSHOP";
  const DATE = "FY27  ·  GLOBAL";
  const SESSION = "PROMPT SMARTER, SPEND LESS";

  const baseLight = { msLogo: msLogoDark, seriesLabel: SERIES, dateLabel: DATE, sessionLabel: SESSION };
  const baseDark  = { msLogo: msLogoLight, seriesLabel: SERIES, dateLabel: DATE, sessionLabel: SESSION };

  // ───────── 1. COVER
  slideCover(pres, {
    ...baseDark,
    kicker: "INSIDERS LIVE  ·  30–45 MIN  ·  GLOBAL",
    titleLines: ["Prompt Smarter,", "Spend Less."],
    subtitle: "The AI Optimization Challenge — better answers, fewer tokens, real-world impact.",
    meta: [
      { label: "SESSION", name: "Optimization Workshop", detail: "Live challenge + framework + scorecard" },
      { label: "FORMAT", name: "Hands-On", detail: "Optimize. Compare. Vote. Win." }
    ],
    notes: "Open energetically. This is a workshop, not a lecture. Establish that everyone leaves with something they can use on Monday."
  });

  // ───────── 2. STAT HERO — the hook
  slideStatHero(pres, {
    ...baseDark,
    kicker: "WHY THIS MATTERS  ·  THE HOOK",
    stat: "70%",
    statLabel: "of the tokens in most enterprise prompts add zero value to the answer.",
    deck: "Every wasted token is real money, real latency, and — worse — a worse answer. The fix is craft, not budget.",
    notes: "Set up: this number is illustrative but defensible. The point is that prompt waste compounds across millions of calls."
  });

  // ───────── 3. SPEAKER + AGENDA
  slideSpeaker(pres, {
    ...baseLight,
    kicker: "AGENDA  ·  YOUR HOST",
    title: "Forty-five minutes. One skill. Forever useful.",
    deck: "We move fast: a framework you can memorize, a live demo, a hands-on challenge, and a vote.",
    agenda: [
      ["00–05", "The hook: what 'expensive prompts' actually cost"],
      ["05–12", "The CLEAR framework + token primer"],
      ["12–20", "Live optimization demo (before → after)"],
      ["20–35", "The Challenge: you optimize, we compare"],
      ["35–45", "Voting, winners, takeaways, replication kit"]
    ],
    speaker: {
      kicker: "YOUR FACILITATOR",
      initials: "IN",
      name: "Insider Facilitator",
      role: "GitHub Insiders · Developer Productivity",
      bio: "Runs the live challenge, keeps the energy up, narrates the demo, and judges the entries. Swap this card with your own profile before delivery."
    },
    notes: "Replace facilitator card per region. Keep agenda as-is for consistency."
  });

  // ───────── 4. DIVIDER — Chapter 1: Why
  slideDivider(pres, {
    ...baseLight,
    chapter: 1,
    kicker: "CHAPTER 01  ·  WHY OPTIMIZE",
    titleLines: ["Tokens are money.", "Verbosity is debt."],
    deck: "Cost, latency, quality — three reasons the bloated prompt always loses."
  });

  // ───────── 5. THREE-UP — Three reasons
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "THE BUSINESS CASE",
    titleLines: ["Three reasons", "every bloated prompt loses."],
    deck: "Optimization is not a \u201Cnice to have\u201D — it is the difference between a pilot and a production system.",
    cards: [
      { title: "Cost",    body: "Every token in. Every token out. Multiply by 50,000 developers and 200 calls a day. The bill is real." },
      { title: "Latency", body: "Longer prompts = longer time-to-first-token. Slow agents feel broken — even when they're correct." },
      { title: "Quality", body: "Models pay attention to what's emphasized. Bury the ask in fluff and the answer drifts. Less is sharper." }
    ],
    notes: "Anchor with a concrete number from your region or customer if you have one."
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
    notes: "Beginner-friendly. No model math. Just intuition."
  });

  // ───────── 7. DIVIDER — Chapter 2: Framework
  slideDivider(pres, {
    ...baseLight,
    chapter: 2,
    kicker: "CHAPTER 02  ·  THE FRAMEWORK",
    titleLines: ["A five-letter rule", "you'll never forget."],
    deck: "C·L·E·A·R — the only thing you need to remember when you sit down to write a prompt."
  });

  // ───────── 8. FRAMEWORK — CLEAR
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
    notes: "This is the spine of the session. Have participants write CLEAR on a sticky note. They will refer back to it during the challenge."
  });

  // ───────── 9. DIVIDER — Chapter 3: Demo
  slideDivider(pres, {
    ...baseLight,
    chapter: 3,
    kicker: "CHAPTER 03  ·  LIVE DEMO",
    titleLines: ["Watch a bad prompt", "lose 60% of its tokens —", "and get a better answer."],
    deck: "We'll rewrite a real-world PR description prompt in front of you."
  });

  // ───────── 10. BEFORE / AFTER #1 — PR description
  slideBeforeAfter(pres, {
    ...baseLight,
    kicker: "LIVE DEMO  ·  PR DESCRIPTION",
    title: "Pull-request description generator",
    deck: "Real prompt from a real team. Watch the fluff disappear.",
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
    tokenBadge: "≈ 66% TOKEN REDUCTION  ·  HIGHER QUALITY OUTPUT",
    notes: "Walk through CLEAR: Constrained output, Lean wording, Explicit role, Architected sections, Re-usable template."
  });

  // ───────── 11. BEFORE / AFTER #2 — Incident analysis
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
    notes: "Pause here. Ask: which one would you rather get at 3am?"
  });

  // ───────── 12. DIVIDER — Chapter 4: Challenge
  slideDivider(pres, {
    ...baseLight,
    chapter: 4,
    kicker: "CHAPTER 04  ·  THE CHALLENGE",
    titleLines: ["Your turn.", "15 minutes.", "One bad prompt."],
    deck: "Optimize. Submit. Vote. The room picks the winner."
  });

  // ───────── 13. CHALLENGE RULES (three-up)
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "CHALLENGE  ·  HOW IT WORKS",
    titleLines: ["The rules", "are simple."],
    deck: "Solo or pairs. 15 minutes on the clock. One prompt. Three scores.",
    cards: [
      { title: "Pick a prompt",       body: "Grab one from the Bad Prompt Pack (PR / code review / email / architecture / incident)." },
      { title: "Apply CLEAR",         body: "Constrain. Lean. Explicit. Architected. Re-usable. Test it once in your tool of choice." },
      { title: "Submit + defend",     body: "Drop your optimized prompt in chat. 30-second pitch on why it's better. Audience votes." }
    ],
    notes: "Start the timer the moment this slide appears. Keep music on for energy."
  });

  // ───────── 14. STAT HERO — Scoring
  slideStatHero(pres, {
    ...baseDark,
    kicker: "SCORING  ·  THREE EQUAL DIMENSIONS",
    stat: "1·2·3",
    statLabel: "Token efficiency  ·  Output quality  ·  Clarity & reusability",
    deck: "Each judged on a 1–5 scale. Fifteen points total. Highest score — or highest audience vote — wins the title of CLEAR Champion.",
    notes: "Tell the room: 'You're not just being clever — you're being useful to the person who reads your prompt next.'"
  });

  // ───────── 15. INTERACTIVE — Spot the Problem (quote-as-prompt)
  slideQuote(pres, {
    ...baseLight,
    kicker: "INTERACTIVE  ·  SPOT THE PROBLEM",
    segmentLabel: "30 SECONDS",
    quote: "Hey there! I was wondering if maybe you could possibly take a quick look at this code and tell me, like, anything you notice that might possibly be wrong or could perhaps be improved in some way?",
    attribution: "What's broken? Drop your answer in chat.",
    attributionDetail: "HINT — count the hedges. Count the words. Now find the actual ask.",
    notes: "Quick crowd interaction. Reveal: 'possibly', 'maybe', 'like', 'perhaps' — every hedge dilutes the instruction."
  });

  // ───────── 16. DIVIDER — Chapter 5: Takeaways
  slideDivider(pres, {
    ...baseLight,
    chapter: 5,
    kicker: "CHAPTER 05  ·  TAKE IT WITH YOU",
    titleLines: ["Five rules.", "One page.", "Use it Monday."],
    deck: "Cheat sheet, replication kit, and the prompts you optimized today — all in the repo."
  });

  // ───────── 17. TAKEAWAYS (three-up)
  slideThreeUp(pres, {
    ...baseLight,
    kicker: "WHAT TO DO MONDAY",
    titleLines: ["Three moves.", "Compound returns."],
    deck: "You don't have to fix every prompt. Fix the three you run the most.",
    cards: [
      { title: "Audit your top 3",   body: "Find the prompts you (or your team) run daily. Apply CLEAR. Measure before/after token count." },
      { title: "Start a prompt lib", body: "A shared repo, a Loop page, a Teams channel — anywhere. Promote the winners. Retire the bloat." },
      { title: "Teach one person",   body: "Run this workshop with your team in 30 minutes. Replication kit + facilitator script in the repo." }
    ],
    notes: "Pivot from inspiration to action. Point to the GitHub repo URL on the next slide."
  });

  // ───────── 18. CLOSING
  slideClosing(pres, {
    ...baseDark,
    kicker: "THANK YOU  ·  NOW GO PROMPT SMARTER",
    titleLines: ["Prompt smarter.", "Spend less.", "Ship better."],
    deck: "Take the kit. Run it locally. Tag #InsidersOptimization with your wins.",
    credits: "Built for GitHub Insiders  ·  Reusable in APAC, EMEA, AMER  ·  Full kit in the repo",
    notes: "Close strong. Thank participants by name if you can. Drop the repo link in chat one last time."
  });

  const out = "Prompt-Smarter-Spend-Less.pptx";
  await pres.writeFile({ fileName: out });
  console.log("Wrote " + out);
})();
