# Contributing

Welcome — and thank you for thinking about contributing. This kit gets better every time a facilitator runs it somewhere new.

There are **three** kinds of contributions we love, and each one has a fast path.

---

## 🥇 1. Submit your CLEAR Champion

Did your audience pick a winner? **PR the prompt.** With permission.

- Open `.github/prompts/` and add a new `<slug>.prompt.md` file
- Or add a one-line entry to `prompts/community-wins.md` linking back to your event
- Title your PR: `champion: <region> <month> — <one-line prompt summary>`

Example: `champion: APAC Aug — incident-triage with severity scoring`

---

## 🌍 2. Drop in a regional bad prompt

Got a great real-world bad prompt your audience laughed at? Add it.

- Append to `prompts/bad-prompts.md` (numbered after #15)
- Follow the existing pattern: fenced block with `PROMPT #N · SCENARIO` header
- Below the block, list the **primary flaws** in italics

> Bonus: include a one-paragraph note about why it landed with your audience.

---

## 🎤 3. Improve the facilitator material

Found a clearer way to teach CLEAR? A timing tweak that worked? A slide that could pop harder?

- Edit `facilitator/facilitator-script.md`, `facilitator/live-demo-script.md`, or any deck content in `presentation/build-deck.js`
- If you change the deck, rebuild it: `cd presentation && node build-deck.js`
- Include a screenshot in your PR description so reviewers see the result

---

## Style and tone

This workshop has a voice. Please keep it:

- **Direct.** No courtesy padding (apply CLEAR to your contributions, too).
- **Practical.** Every change should help a facilitator deliver this *somewhere* better.
- **Globally legible.** Avoid idioms that don't translate.

---

## Quick PR checklist

- [ ] My change is scoped to one of the three contribution paths above
- [ ] I rebuilt the deck if I changed `presentation/`
- [ ] I've checked that my prompt actually runs in at least one tool (Copilot Chat / Playground / etc.)
- [ ] I'm okay with my prompt being shared globally under this repo's MIT license
- [ ] My PR title follows the conventions above

---

## Code of conduct

Be kind. Be useful. Assume good intent. If something is unclear or off-tone, open an issue first — we'll figure it out together.

Thanks for making this kit better. 🚀
