# Adding Questions

Everything lives in `data/questions.js`. Edit it in any text editor and reload the browser. There is no build step.

---

## Add one question

Append an object to `window.QUESTION_BANK`, before the closing `];`:

```js
{set:"doctrine", ref:"SEC. 19", q:"When does the right to object not apply?",
 hint:"No right under the DPA is absolute. Say that first.", pts:[
  "It yields where processing rests on a legal obligation.",
  "It yields where processing is necessary to fulfil a contract the subject entered.",
  "Say plainly that no right under the DPA is absolute — that framing scores."
], cite:"Secs. 16(b), 19, RA 10173"},
```

### Fields

| Field | Type | Notes |
|---|---|---|
| `set` | string | Must match an `id` in `QUESTION_SETS`. Not `"all"` — that is the view showing everything |
| `ref` | string | Short docket reference on the card. Keep it under about 14 characters |
| `q` | string | The question, phrased the way an interviewer would say it |
| `hint` | string | *Optional.* Shown when the user presses hint. Say what the question is really getting at — never the answer |
| `pts` | array | Points a good answer hits. Wrap emphasis in `<em>` |
| `cite` | string | The authority. This is what you are really memorising |

Trailing commas between objects are fine. A missing comma is not — if the app shows *"No questions loaded"*, open the browser console (`F12`) and look for a syntax error on the line you touched.

---

## Add a whole set

Two steps.

**1.** Add the set to `QUESTION_SETS` in `data/questions.js`:

```js
window.QUESTION_SETS = [
  { id:"all",      label:"Full docket" },
  { id:"basics",   label:"Start here" },
  { id:"role",     label:"The role" },
  { id:"doctrine", label:"Doctrine" },
  { id:"enforce",  label:"Enforcement" },
  { id:"build",    label:"Software" },
  { id:"scenario", label:"Scenarios" },
  { id:"fintech",  label:"Fintech" }        // new
];
```

**2.** Tag questions with `set:"fintech"`. The tab, the count, and the filter all appear on their own.

Order in `QUESTION_SETS` is the order of the tabs and of the welcome-screen picker. Keep `"all"` first.

**Optional:** add a one-line description for the welcome screen in the `BLURB` object near the top of `assets/js/app.js`, keyed by set id. Without one the card simply shows no description.

---

## Writing good practice questions

**Phrase it the way a person would say it.** "Walk me through the breach notification decision" beats "Discuss breach notification requirements." You are rehearsing a conversation, not an exam.

**Points, not a script.** You will never reproduce a paragraph under pressure, and trying to makes you sound rehearsed. Four to six points you can hit in any order is what a fluent answer is actually made of.

**Lead with the framing move.** The best answers open with a distinction rather than a fact — *"start by saying it is prohibited by default"*, *"do not lead with no"*. Put that as the first point.

**One authority per card.** If you cannot name what backs the answer, the question is probably too vague to be useful.

**Write hints that reframe, never answer.** A good hint says *what kind of question this is* — "conflict of interest, say the phrase out loud", "three conditions, all required". A bad hint leaks a point from the answer. If you cannot tell which you have written, ask whether someone could score well on the card using only the hint. If yes, rewrite it.

**Include the trap.** Where candidates commonly go wrong, say so in a point: *"there is no adequacy regime like the GDPR — a common candidate mistake."* Rehearsing the correction is what stops you making it.

---

## Suggested sector sets

Worth building once you know the employer's industry:

| Sector | Add questions on |
|---|---|
| **Fintech / banking** | BSP circulars on consumer protection and IT risk, the SIM Registration Act, AMLA interaction with the Sec. 4 exclusion, e-wallet KYC data |
| **Healthcare** | DOH and PhilHealth data rules, medical records retention, Sec. 13(e) medical treatment basis, telemedicine platforms |
| **BPO / outsourcing** | PIP obligations end to end, client-as-PIC relationships, cross-border flows, PEZA and client audit requirements |
| **Education** | DepEd and CHED issuances, minors' data and parental consent, learning platform vendors |
| **Government** | Public sector registration duties, Sec. 36 disqualification, FOI interaction, agency data sharing |

---

## Tuning the drill

In `assets/js/app.js`, near the top:

```js
var MISS_GAP = 3;   // how many cards until a missed question returns
var TARGET   = 90;  // clock turns amber here
var LONG     = 150; // clock turns red here
```

Lower `MISS_GAP` to hammer weak areas harder. Lower `TARGET` if you are being screened by a recruiter rather than a practitioner — those calls move faster and reward tighter answers.
