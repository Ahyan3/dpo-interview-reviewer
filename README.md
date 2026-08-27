# DPO Practice Docket

Spoken-answer drills for a **Data Protection Officer** interview under the Philippine **Data Privacy Act of 2012 (RA 10173)**, written for someone starting from zero.

**58 questions across six sets.** Each card carries its real statutory reference, so you rehearse the citation alongside the answer.

---

## Run it

Open `index.html` in any browser. That is the whole install — no build step, no server, no dependencies.

```
cd dpo-interview-prep
open index.html         # macOS
start index.html        # Windows
xdg-open index.html     # Linux
```

`index.html` is the practice app; `reviewer.html` is the study guide. All four pages link to each other.

If you use VS Code Live Server, open the folder and start it from `index.html`.

Web fonts load from Google Fonts, so type falls back to system faces offline. Everything else works with no connection.

---

## New to privacy? Read this first

Two things, in order:

1. **[`reviewer.html`](reviewer.html)** — the beginner's reviewer, as a proper reading page with its own contents sidebar. It assumes you know nothing, defines every term before using it, and builds up from there. Part 7 covers how to answer *"you don't have experience"* as a fresh graduate. (The same text lives in [`docs/reviewer.md`](docs/reviewer.md) if you prefer markdown.)
2. **The "Start here" set in the app** — 14 plain-language questions covering the same foundations.

Do **not** open with the full docket. Fifty-eight questions cold is discouraging rather than useful.

---

## How to use it

**Answer out loud before revealing anything.** That is the entire method. The gap between *"I know this"* and *"I can say this fluently under pressure"* is what loses interviews, and silent reading will make you overrate yourself badly.

1. A question appears and the clock starts.
2. Stuck? Press **hint** — it tells you what the question is really getting at without giving away the answer.
3. Answer aloud. The clock turns amber at 90 seconds, red at 150.
4. Reveal the points a good answer hits, then grade yourself.

| Grade | What happens | Use it when |
|---|---|---|
| **Knew it** | Retires for the session | You hit most points unprompted, in a sensible order |
| **Shaky** | Back of the queue | You got there, but slowly or out of order |
| **Missed it** | Returns three cards later | You blanked, or got the substance wrong |

Be honest. Anything less than fluent is *shaky* — being generous only fools you.

At the end you get a review list of everything not retired. Take those back to the reviewer.

**Keyboard:** `space` reveal · `1` knew it · `2` shaky · `3` missed · `h` hint · `s` skip

Session state is memory-only and clears when you close the tab. That is deliberate — you want to answer cold each time, not accumulate a comforting score.

---

## The question sets

| Set | Cards | Covers |
|---|---|---|
| **Start here** | 14 | Plain-language foundations — what the DPA is, who the NPC is, PI vs SPI, PIC vs PIP, lawful bases, breaches, what a DPO does, and how to answer the no-experience question |
| **The role** | 7 | Independence, conflict of interest, DPO vs COP, functions, five pillars, first 90 days |
| **Doctrine** | 12 | Scope, PI vs SPI, Secs. 11–13 lawful bases, data subject rights, anonymisation, cross-border |
| **Enforcement** | 8 | NPC powers, administrative fines, criminal exposure, 72-hour notification, ASIR, registration |
| **Software** | 11 | The five SDLC phases, privacy by design vs default, PIAs, test data, dark patterns, vendors, AI, ADM, scraping, metrics, agile |
| **Scenarios** | 6 | Situational drills — data leak, erasure vs retention, exposed bucket, bought lists, vendor breach, rushed launch |

**Suggested order:** Start here → Doctrine → The role → Enforcement → Software → Scenarios.

**Run Scenarios last, and last again before the interview.** They are where most candidates lose points: they know the law but cannot sequence a response. Every scenario answer follows the same skeleton —

> **contain → assess → notify → document → remediate → review**

Get that automatic and you can handle a scenario you have never seen.

---

## Project structure

```
dpo-interview-prep/
├── index.html                 practice app — welcome, drills, summary
├── reviewer.html              the beginner's reviewer
├── issuances.html             index of every NPC issuance referenced
├── adding-questions.html      how to extend the question bank
├── assets/
│   ├── css/
│   │   ├── docket.css         design tokens, header, footer, app
│   │   └── reviewer.css       long-form reading layer
│   └── js/
│       ├── site.js            shared — stamps the copyright year
│       ├── app.js             welcome screen, queue, clock, grading, summary
│       └── reviewer.js        contents, scroll spy, reading progress, copy buttons
├── data/
│   └── questions.js           the 58 questions — edit this
├── docs/                      markdown sources of the three reading pages
│   ├── reviewer.md
│   ├── issuances.md
│   └── adding-questions.md
├── CHANGELOG.md
└── README.md
```

Four pages, one design system. `docket.css` holds the tokens, header, and footer they all share; `reviewer.css` adds only what a reading page needs. The three reading pages run on the same `reviewer.js`, which builds each contents list from the document itself.

The `docs/*.md` files are kept as editable sources. The HTML pages are what you read — browsers render raw markdown as plain text.

The question bank is a plain script rather than JSON loaded by `fetch`, so the app works from `file://` without a local server. It costs nothing and removes the most common reason a static page like this fails to open.

---

## Adding your own questions

See [`adding-questions.html`](adding-questions.html). Short version: append an object to `window.QUESTION_BANK` in `data/questions.js` and reload. No build step.

Once you know the employer's industry, add a sector set — BSP circulars for fintech, DOH and PhilHealth rules for healthcare, CHED and DepEd for education. Sector-specific answers separate a candidate who read the Act from one who understands the job.

---

## Verify before you rely on it

Content reflects RA 10173 and NPC issuances **as of August 2026**, including Advisory 2025-02 on privacy engineering, Advisory 2024-04 on AI, and Advisory 2026-01 on data scraping.

Two standing cautions:

- **Registration thresholds under NPC Circular 2022-04** are the most commonly misquoted numbers in Philippine privacy practice. Check the Circular's Annex yourself.
- Issuances land regularly. Check **privacy.gov.ph** for anything published after August 2026.

This is interview preparation, not legal advice.

---

## License

© Ryan Francis Romano. Personal study material — use it, fork it, rewrite the bank for your own jurisdiction.
