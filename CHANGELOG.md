# Changelog

## 1.3.0 — 27 August 2026

Every document is now a page.

**New**
- **`issuances.html`** — the index of NPC circulars, advisories, and statutory sections, as a reading page with its own contents
- **`adding-questions.html`** — the contributor guide, with syntax-highlighted code blocks and copy buttons
- **`assets/js/site.js`** — shared script that stamps the current year into the footer, so the copyright never goes stale
- Copyright line across all four pages: © *current year* Ryan Francis Romano
- Copy buttons on every code block, with a fallback for browsers without clipboard access

**Changed**
- Footers now link to `issuances.html` and `adding-questions.html` rather than the raw `.md` files
- `reviewer.js` guards against missing elements so the three reading pages can share one script
- `docs/*.md` retained as editable sources for the three reading pages

---

## 1.2.0 — 27 August 2026

The reviewer becomes a real page.

**New**
- **`reviewer.html`** — the beginner's reviewer as a styled reading page instead of raw markdown, in the same design system as the practice app. Contents sidebar on desktop, contents drawer on mobile, scroll spy, and a reading progress bar
- **`assets/css/reviewer.css`** — long-form reading layer on top of the shared tokens in `docket.css`
- **`assets/js/reviewer.js`** — contents generated from the document itself, so adding a section needs no manual updating
- Callout styles for plain-terms explanations, traps, and interview-winning framings
- Checklist in Part 10 is now tickable
- Tables scroll horizontally on small screens rather than squashing

**Changed**
- Footer and welcome screen now link to `reviewer.html` rather than the raw `.md`, which browsers render as plain text
- `docs/reviewer.md` stays as the markdown source

---

## 1.1.0 — 27 August 2026

Rebuilt for beginners.

**New**
- **Welcome screen** — explains the method before dropping you into questions, with a set picker and guidance on where to start
- **Site header** — brand block doubling as a home button, plus a progress rail showing how much of the set is retired
- **Site footer** — links to the study docs and official NPC sources, currency caveat, and version
- **"Start here" set** — 14 plain-language foundation questions covering what the DPA is, who the NPC is, PI vs SPI, PIC vs PIP, lawful bases, breaches, what a DPO does, and how to answer the no-experience question
- **Hints** — every question now carries a one-line reframing of what is really being asked, on a button or the `h` key. Hints reframe; they never leak the answer
- Summary screen offers "choose another set" alongside "run again"

**Changed**
- `docs/reviewer.md` rewritten from scratch for a reader starting from zero: vocabulary defined before use, plain-language explanations, worked examples, a glossary-style Part 2, study paths by time available, and a new Part 7 on interviewing as a fresh graduate
- Question bank grows from 44 to 58
- Keyboard shortcuts now scoped to the card screen, so they do not fire on the welcome or summary views

---

## 1.0.0 — 27 August 2026

First release.

**App**
- 44 questions across five sets: the role, doctrine, enforcement, software, scenarios
- Spoken-answer drill with a count-up clock; amber at 90s, red at 150s
- Self-grading with adaptive requeue — missed cards return after three, shaky cards to the back, known cards retire
- End-of-session summary listing everything not retired
- Keyboard control throughout; responsive to mobile; reduced motion respected

**Content**
- Verified against NPC issuances current to August 2026, including Advisory 2025-02 (privacy engineering in the systems life cycle), Advisory 2024-04 (AI systems), Advisory 2026-01 (data scraping), Advisory 2026-02 (DBNMS breach filing), and Advisory 2025-01 (data sharing agreements are optional)
- Cites the October 2025 Tools for Humanity cease and desist order on incentivised consent

**Docs**
- `docs/reviewer.md` — full study reviewer
- `docs/issuances.md` — index of every authority cited
- `docs/adding-questions.md` — extending the bank

---

## Keeping it current

The NPC publishes regularly. Before relying on this again:

1. Check **privacy.gov.ph/pips-and-pics/advisories-circulars** for issuances after August 2026.
2. Re-verify the registration thresholds in **NPC Circular 2022-04** — the most commonly misquoted numbers in Philippine privacy practice.
3. Watch for amendments to RA 10173; bills raising penalties have been filed in successive Congresses without passing so far.
4. Add any new enforcement action to the `enforce` set. A recent, correctly cited case is worth more in an interview than another doctrinal card.
