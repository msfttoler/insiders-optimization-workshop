# APAC Replication Guide
### Running this session in any region with minimal customization

This kit is designed to travel. The framework, the prompts, and the scoring system all work in any language and any region. Here's how to deliver it.

---

## ✅ What you can reuse **as-is**

These assets need **zero changes** for any region:

- The **CLEAR framework** (`framework/`) — concepts translate cleanly.
- The **Bad Prompt Pack** (`prompts/bad-prompts.md`) — generic enterprise scenarios.
- The **Optimized examples** (`prompts/optimized-examples.md`) — facilitator reference.
- The **Scoring rubric** (`competition/scoring.md`) — universally applicable.
- The **Token primer** (`tokens/token-primer.md`) — plain-language, region-neutral.
- The **Presentation deck** (`presentation/Prompt-Smarter-Spend-Less.pptx`) — Insiders template, ready to project.

---

## 🌏 What to swap for regional fit

### 1. **The facilitator card** (Slide 3)
Open `presentation/build-deck.js`, find the `slideSpeaker` block, and replace:
```js
speaker: {
  initials: "IN",
  name: "Insider Facilitator",
  role: "GitHub Insiders · Developer Productivity",
  bio: "Runs the live challenge…"
}
```
with the local facilitator's details. Then `node build-deck.js` to rebuild.

### 2. **The opening hook** (Slide 2)
The 70% stat resonates globally. If you have a **regional customer story**, drop it into the facilitator script as the opener instead. Example:
- APAC: a Tokyo bank that cut Copilot agent latency by 40% via prompt slimming.
- EMEA: a German automaker that audited its prompt library and reduced monthly token spend by 35%.
- AMER: a US healthcare provider that standardized PR descriptions across 600 engineers.

### 3. **One Bad Prompt scenario** (optional)
The 15 prompts are generic. For higher engagement, replace **one** with a regional scenario your audience deals with daily:
- APAC: customer support ticket triage (multilingual).
- EMEA: GDPR-compliant data extraction prompt.
- AMER: SEC-style financial summary generation.

Keep the *same* CLEAR-mappable issues (verbosity, no structure, no constraints).

---

## ⏱ Timing adjustments

The base timing is 30–45 minutes. Adjust as follows:

| Audience | Format | Suggested timing |
|---|---|---|
| **Large global Insiders call** | 45 min | As specified |
| **APAC regional call** | 30 min | Cut Slide 11 (2nd before/after). Shorten challenge to 10 min. Keep voting. |
| **Internal team workshop** | 60 min | Keep all slides. Extend challenge to 25 min. Do a group debrief after voting. |
| **Lightning version** | 15 min | Cover/Stat/CLEAR/one Before-After/one CTA. No challenge. |

---

## 🗣 Suggested facilitation approach by region

### APAC
- **Style:** Slightly more formal. Less improv.
- **Energy:** Steady; let participants read in silence after each prompt is posted.
- **Voting:** Prefer chat-only voting over verbal pitches. Many audiences are camera-off.
- **Pacing:** Shorten pitches to **20 seconds**.

### EMEA
- **Style:** Conversational. Audiences enjoy verbal debate.
- **Energy:** Medium-high. Encourage challenge from the floor.
- **Voting:** Verbal pitches + audience vote work well.
- **Pacing:** Standard 30-second pitches; expect lively discussion to add ~5 minutes.

### AMER
- **Style:** High energy. Lean into the competition framing.
- **Energy:** High. Use music. Use the timer visibly.
- **Voting:** Hybrid format (facilitator picks top 5, audience picks winner).
- **Pacing:** Tight to 45 minutes. Don't let pitches overrun.

---

## 🧰 Pre-flight checklist for any region

A 10-minute setup before going live:

- [ ] **Repo link** ready to paste in chat (`https://github.com/msfttoler/insiders-optimization-workshop`).
- [ ] **Bad Prompt Pack** open in second tab.
- [ ] **Live demo tool** logged in (Copilot Chat / Playground / etc.).
- [ ] **Diff** preloaded for the live demo.
- [ ] **Before/After prompts** copied to a notes file for fast paste.
- [ ] **Music** queued (optional but recommended for the challenge block).
- [ ] **Timer** ready (visible to the room if possible).
- [ ] **Backup**: screenshots of the demo output saved locally, in case the live call fails.

---

## 📦 Localization (optional)

The deck text is in English by default. If your region requires translation:

1. Open `presentation/build-deck.js`.
2. Translate the strings (titles, kickers, deck text, card bodies) inline.
3. Keep CLEAR as `C·L·E·A·R` — the framework name doesn't translate; the descriptions do.
4. Rebuild with `node build-deck.js`.

> 💡 **Pro tip:** Keep the English version of the cheat sheet (`framework/cheat-sheet.md`) available alongside the translated version. Many participants will want both.

---

## 📣 Cross-region promotion

After your delivery, post to the **#insiders** channel with:

- Region delivered + audience size
- The **winning prompt** (with the author's permission)
- Any **new bad prompt** worth adding to the global pack
- One sentence of feedback for the next facilitator

Compounding the kit across regions is how this becomes a permanent asset, not a one-time event.
