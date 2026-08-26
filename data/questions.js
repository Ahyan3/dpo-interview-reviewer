/* ==========================================================================
   Question bank — DPO Practice Docket

   Loaded as a plain script (not JSON via fetch) so the app runs by
   double-clicking index.html, with no local server. See docs/adding-questions.md.

   Schema per entry:
     set   string   one of the ids in QUESTION_SETS below
     ref   string   short docket reference, shown on the card
     q     string   the interview question
     hint  string   plain-English framing of what is really being asked (optional)
     pts   string[] the points a good answer hits; <em> marks emphasis
     cite  string   the statute, circular, or advisory behind the answer
   ========================================================================== */

window.QUESTION_SETS = [
  { id:"all",      label:"Full docket" },
  { id:"basics",   label:"Start here" },
  { id:"role",     label:"The role" },
  { id:"doctrine", label:"Doctrine" },
  { id:"enforce",  label:"Enforcement" },
  { id:"build",    label:"Software" },
  { id:"scenario", label:"Scenarios" }
];

window.QUESTION_BANK = [


/* ==========================================================================
   START HERE — foundations for someone new to privacy work.
   Plain-language questions that build the vocabulary everything else uses.
   ========================================================================== */
{set:"basics", ref:"WHAT IS IT", q:"What is the Data Privacy Act, in your own words?", hint:"They want to hear you explain it simply, not recite the title.", pts:[
  "A law that lets organisations use people's personal information, but only under conditions.",
  "It gives people rights over their own data — to know, to object, to correct, to delete.",
  "Republic Act No. 10173, in force since 2012.",
  "Enforced by the National Privacy Commission, which has been operational since 2016.",
  "Do not recite the long title. Explaining it plainly is the point of the question."
], cite:"RA 10173, Data Privacy Act of 2012"},

{set:"basics", ref:"THE NPC", q:"Who is the National Privacy Commission and what do they do?", hint:"Know the regulator before you know the rules.", pts:[
  "The government body that enforces the Data Privacy Act.",
  "They write binding rules called <em>circulars</em> and interpretive guidance called <em>advisories</em>.",
  "They investigate complaints, adjudicate, and impose administrative fines.",
  "They can order a company to stop processing data entirely through a cease and desist order.",
  "They refer criminal cases to the DOJ — the NPC does not prosecute those itself."
], cite:"Sec. 7, RA 10173"},

{set:"basics", ref:"PERSONAL INFO", q:"What counts as personal information?", hint:"The test is simple: could someone work out who this is?", pts:[
  "Information from which a person's identity is apparent, or can reasonably and directly be worked out.",
  "Also covers data that would identify someone when combined with other information you hold.",
  "Examples: name, email, phone number, address, employee ID, photo, IP address.",
  "The test: <em>could someone figure out who this is?</em> If yes, it is personal information.",
  "It does not have to be secret or sensitive to be covered."
], cite:"Sec. 3(g), RA 10173"},

{set:"basics", ref:"SPI", q:"What is sensitive personal information, and why does it matter?", hint:"A protected subset. Getting it wrong hurts people more, so the law guards it harder.", pts:[
  "Race, ethnic origin, marital status, age, colour, religious, philosophical, or political affiliation.",
  "Health, education, genetic or sexual life.",
  "Any proceeding for an offence committed or alleged.",
  "Government-issued numbers — SSS, GSIS, TIN, PhilHealth, licences, passports.",
  "It matters because processing SPI is <em>prohibited by default</em> — you need a specific justification under Sec. 13.",
  "Penalties for mishandling SPI run roughly double those for ordinary personal information."
], cite:"Sec. 3(l) and Sec. 13, RA 10173"},

{set:"basics", ref:"PROCESSING", q:"What does 'processing' mean under the DPA?", hint:"Broader than beginners expect — it is not a technical term.", pts:[
  "Any operation performed on personal data.",
  "Collecting, recording, storing, updating, retrieving, consulting, using, sharing, blocking, erasing, destroying.",
  "It does not have to be computerised — writing a name on paper and filing it is processing.",
  "This breadth is deliberate: it means every touch of personal data needs a lawful basis."
], cite:"Sec. 3(j), RA 10173"},

{set:"basics", ref:"PIC / PIP", q:"What is the difference between a PIC and a PIP?", hint:"Use an example. The hospital-and-cloud-provider one works every time.", pts:[
  "The <em>PIC</em> — Personal Information Controller — decides why and how personal data is used.",
  "The <em>PIP</em> — Personal Information Processor — handles data on the PIC's behalf, under instructions.",
  "Example: a hospital collects medical records and decides how they are used, so it is the PIC. The cloud company storing them is the PIP.",
  "The PIC carries the main responsibility and <em>stays accountable even for what happens at the PIP</em>.",
  "One organisation can be both — a BPO is a PIP for its client's data and a PIC for its own employees'."
], cite:"Secs. 3(h), 3(i), 14, 21, RA 10173"},

{set:"basics", ref:"DATA SUBJECT", q:"Who is a data subject, and what rights do they have?", hint:"Name the rights in plain words; you do not need the section numbers.", pts:[
  "The living person the information is about — you are a data subject of your bank and your employer.",
  "To be informed that their data is being collected, and why.",
  "To object, including to marketing and to profiling.",
  "To access a copy, and to know who it was shared with.",
  "To have wrong information corrected, and to have data erased or blocked in defined circumstances.",
  "To damages, to data portability, and to complain to the NPC. Rights pass to lawful heirs."
], cite:"Secs. 16, 17, 18, RA 10173"},

{set:"basics", ref:"WHY 3 RULES", q:"What are the three general privacy principles?", hint:"Every processing activity has to satisfy all three, not just one.", pts:[
  "<em>Transparency</em> — does the person know what you are doing with their data and why?",
  "<em>Legitimate purpose</em> — is your reason legal and not against public policy?",
  "<em>Proportionality</em> — are you collecting only what you actually need?",
  "All three must be satisfied, not just one.",
  "Proportionality does most of the real work — if the purpose could be met with less data, you are collecting too much."
], cite:"Sec. 11, RA 10173"},

{set:"basics", ref:"LAWFUL BASIS", q:"What is a lawful basis, and do you always need consent?", hint:"This is the single most common beginner misconception. Get it right.", pts:[
  "A lawful basis is the legal justification for processing — you need one <em>before</em> you start.",
  "There are six for ordinary personal information under Sec. 12.",
  "Consent; contract; legal obligation; vital interests; public authority or national emergency; legitimate interests.",
  "<em>No — consent is not always required.</em> It is one of six, and often the weakest.",
  "Consent must be freely given. If someone cannot realistically refuse — an employee, or a person who needs the service — it is not real consent."
], cite:"Sec. 12, RA 10173"},

{set:"basics", ref:"BREACH 101", q:"What is a personal data breach, and when must it be reported?", hint:"Not every incident is a breach, and not every breach is reportable.", pts:[
  "A security incident where personal data is destroyed, lost, altered, disclosed, or accessed without authorisation.",
  "Report to the NPC <em>and</em> the affected people within <em>72 hours</em> when all three conditions are met.",
  "<em>One:</em> sensitive personal information, or data that could enable identity fraud, is involved.",
  "<em>Two:</em> there is reasonable belief it was acquired by someone unauthorised.",
  "<em>Three:</em> it is likely to give rise to a real risk of serious harm.",
  "The clock starts when you <em>know or reasonably believe</em>, not when you finish investigating. If unsure, report — concealment is a separate crime."
], cite:"Sec. 20(f) and Sec. 30, RA 10173 · NPC Circular 16-03"},

{set:"basics", ref:"THE JOB", q:"In simple terms, what does a DPO actually do all day?", hint:"Describe the work, not the legal definition.", pts:[
  "Know what personal data the organisation holds, and keep that record current.",
  "Review new systems, vendors, and campaigns <em>before</em> they launch — that is what a PIA is.",
  "Handle requests from people who want to see, correct, or delete their data.",
  "Run breach response, and decide whether the 72-hour notification is triggered.",
  "Train everyone else, because most privacy failures are ordinary people making ordinary mistakes.",
  "Be the contact point for both data subjects and the NPC."
], cite:"IRR Rule XI, Sec. 50 · NPC Advisory 2017-01"},

{set:"basics", ref:"PIA 101", q:"What is a Privacy Impact Assessment?", hint:"Think of it as a fire-safety check, but for personal data.", pts:[
  "A structured review you run <em>before</em> building or launching anything that handles personal data.",
  "It asks: what data, why, who can see it, what could go wrong, and how do we reduce that risk.",
  "Triggered by a new system or process, or a material change to an existing one — new purpose, new recipient, new retention.",
  "The system owner runs it; the DPO ensures it happens and reviews the result.",
  "Run after launch, it is documentation rather than risk management. The value is in doing it early."
], cite:"NPC Advisory 2017-03 · NPC Advisory 2025-02, phase one"},

{set:"basics", ref:"NO EXPERIENCE", q:"You're a fresh graduate with no privacy experience. Why should we hire you?", hint:"They read your CV and invited you anyway. This tests how you handle it, not whether it is true.", pts:[
  "Acknowledge it plainly — do not pretend, and do not apologise.",
  "Pivot to what you did instead: read the Act, the IRR, and the current NPC circulars and advisories.",
  "Name something specific to prove it — Advisory 2025-02 on privacy engineering is ideal for a software employer.",
  "Claim your real edge: you are <em>current</em>. Someone trained in 2018 may never have read the 2025 and 2026 issuances.",
  "Offer a rough 90-day plan — it shows you think in structure, not tasks.",
  "Say what you would want to learn first. Naming your gaps specifically is more convincing than claiming you have none."
], cite:"Honesty plus initiative beats bluffing — interviewers screen for both"},

{set:"basics", ref:"DON'T KNOW", q:"What do you do when you don't know the answer to a privacy question?", hint:"There is a strong version of 'I don't know'. Practise it.", pts:[
  "Say you do not know — a DPO who guesses is genuinely dangerous, and interviewers know it.",
  "Then show your reasoning: which part of the law you think it falls under, and why.",
  "Then say where you would look — the Act, the IRR, the NPC circulars and advisories at privacy.gov.ph.",
  "Add the sector regulator where relevant: BSP for banking, DOH for health.",
  "Escalate rather than guess when someone needs the answer in order to act.",
  "This is a good answer, not a failure. Knowing where to look beats bluffing every time."
], cite:"Judgement question — the process is the answer"},

/* ==========================================================================
   THE ROLE
   ========================================================================== */
{set:"role", ref:"SEC. 21", q:"What does independence actually mean for a DPO?", hint:"Independence is the word everyone says and few can define.", pts:[
  "No one can instruct you <em>how to reach a conclusion</em> on a privacy question.",
  "You cannot be penalised or dismissed for performing the role properly.",
  "You report directly to the highest management level, not through a functional head.",
  "You get budget, staff, and unrestricted access to every processing activity.",
  "Independence is not veto power — you advise and monitor; management still decides and owns the risk."
], cite:"Sec. 21, RA 10173 · IRR Rule XI · NPC Advisory 2017-01"},

{set:"role", ref:"ADV 2017-01", q:"Can our Head of IT also serve as the DPO?", hint:"Conflict of interest. Say the phrase out loud.", pts:[
  "No — that is a textbook conflict of interest.",
  "IT determines the <em>means</em> of processing, so the person would be auditing their own decisions.",
  "The same problem applies to the CEO, Head of Marketing, and Head of HR.",
  "If a small organisation truly cannot separate them, document the mitigation and appoint a COP with a clean reporting line — but say plainly that it is a weak arrangement."
], cite:"NPC Advisory 2017-01 on Designation of Data Protection Officers"},

{set:"role", ref:"ADV 2017-01", q:"What is the difference between a DPO and a Compliance Officer for Privacy?", hint:"A delegation, not a replacement. Know which way the reporting runs.", pts:[
  "A COP covers a branch, regional office, or component unit.",
  "The COP reports <em>to</em> the DPO — it is a delegation, not a replacement.",
  "Every PIC and PIP must still designate one DPO regardless of how many COPs exist.",
  "Only the DPO is registered with the NPC as the accountable person."
], cite:"NPC Advisory 2017-01 · NPC Circular 2022-04"},

{set:"role", ref:"DUTIES", q:"Run through the DPO's core functions.", hint:"Six functions. Group them rather than listing at random.", pts:[
  "Monitor compliance with the DPA, its IRR, and NPC issuances.",
  "Ensure Privacy Impact Assessments are conducted.",
  "Advise on privacy risk and on the Privacy Management Program and manual.",
  "Act as contact point for data subjects and as liaison to the NPC.",
  "Own breach response, notification, and the incident register.",
  "Maintain records of processing activities and run capacity-building."
], cite:"IRR Rule XI, Sec. 50 · NPC Advisory 2017-01"},

{set:"role", ref:"5 PILLARS", q:"What are the NPC's five pillars of compliance?", hint:"Asked almost verbatim. Memorise the five.", pts:[
  "Appoint a Data Protection Officer.",
  "Conduct a Privacy Impact Assessment.",
  "Create a Privacy Management Program and privacy manual.",
  "Implement privacy and data protection measures — organisational, physical, technical.",
  "Exercise breach reporting procedures."
], cite:"NPC compliance framework — expect this one verbatim"},

{set:"role", ref:"90 DAYS", q:"Walk me through your first 90 days as our DPO.", hint:"Structure matters more than detail. Use three blocks of thirty days.", pts:[
  "<em>Days 1–30:</em> build the records of processing, check NPC registration status and expiry, read any existing PIA and privacy manual, meet engineering, HR, marketing, and vendor management.",
  "<em>Days 31–60:</em> gap assessment against the five pillars, stand up a breach runbook with a named 72-hour owner, review every PIP contract.",
  "<em>Days 61–90:</em> launch the PIA intake process, deliver role-based training, report a first metrics pack to management.",
  "Name one thing you would fix in week one — usually the breach runbook, because the clock is unforgiving."
], cite:"Structure the answer in three blocks; it signals you have done this before"},

{set:"role", ref:"ESCALATE", q:"Management overrules your privacy advice. What do you do?", hint:"Not 'I resign' and not 'I overrule them'. Something in between.", pts:[
  "Put the advice in writing, including the specific risk and the legal exposure.",
  "Record the residual risk and have the accepting executive named in the record.",
  "Escalate to the highest management level — that access is the point of the reporting line.",
  "Keep the record. If the NPC ever asks, that document protects both you and the organisation.",
  "You do not resign over one disagreement, and you do not sign off on something you flagged."
], cite:"Accountability principle, Sec. 21 — risk acceptance belongs to management"},

/* ==========================================================================
   DOCTRINE
   ========================================================================== */
{set:"doctrine", ref:"SEC. 3", q:"Distinguish a PIC from a PIP, and explain why the distinction matters.", hint:"Use an example \u2014 abstract definitions sound memorised.", pts:[
  "The PIC controls the collection, use, and disclosure — it decides purpose and means.",
  "The PIP processes personal data on behalf of the PIC, under instructions.",
  "The PIC stays accountable even after transferring data, including overseas.",
  "There must be a written contract or legal act governing the PIP relationship.",
  "A PIP is still directly liable for its own violations — it is not a liability shield."
], cite:"Secs. 3, 14, 21, 44 · IRR Rule IX"},

{set:"doctrine", ref:"SEC. 3(l)", q:"Distinguish personal, sensitive personal, and privileged information.", hint:"Three categories. Give one concrete example of each.", pts:[
  "<em>PI:</em> identity is apparent, or can reasonably and directly be ascertained, or would directly and certainly identify the person when combined with other data.",
  "<em>SPI:</em> race, ethnicity, marital status, age, colour, religious/philosophical/political affiliation; health, education, genetic or sexual life; any offence proceeding; government identifiers such as SSS, GSIS, TIN; anything classified by law.",
  "<em>Privileged:</em> communications privileged under the Rules of Court and other laws.",
  "SPI is prohibited by default under Sec. 13 and carries heavier criminal penalties."
], cite:"Sec. 3(g), (l) and Sec. 13, RA 10173"},

{set:"doctrine", ref:"SEC. 11", q:"State the three general data privacy principles and the test each applies.", hint:"Three principles, all required together.", pts:[
  "<em>Transparency:</em> the data subject knows the nature, purpose, and extent of processing, their rights, and how to exercise them.",
  "<em>Legitimate purpose:</em> the purpose is not contrary to law, morals, or public policy.",
  "<em>Proportionality:</em> processing is adequate, relevant, suitable, necessary, and not excessive — the purpose could not reasonably be met by other means.",
  "Proportionality is where most over-collection arguments are actually won or lost."
], cite:"Sec. 11, RA 10173"},

{set:"doctrine", ref:"SEC. 12", q:"List the lawful bases for processing personal information.", hint:"Six bases. Consent is only the first.", pts:[
  "Consent of the data subject.",
  "Necessary to fulfil a contract, or to take steps at the data subject's request before entering one.",
  "Necessary for compliance with a legal obligation of the PIC.",
  "Necessary to protect vitally important interests, including life and health.",
  "Necessary in response to a national emergency, public order and safety, or a public authority mandate.",
  "Necessary for the legitimate interests of the PIC or a third party, unless overridden by the data subject's fundamental rights."
], cite:"Sec. 12, RA 10173 — six bases"},

{set:"doctrine", ref:"SEC. 13", q:"On what grounds may sensitive personal information be processed?", hint:"Open with the framing: prohibited by default.", pts:[
  "Start by saying it is <em>prohibited by default</em> — that framing matters.",
  "Consent, given prior to processing; for privileged information, consent of all parties to the exchange.",
  "Existing laws and regulations provide for it, with guarantees, and consent is not required.",
  "To protect life and health where the data subject cannot legally or physically consent.",
  "Lawful, non-commercial objectives of public organisations, confined to members, no third-party transfer.",
  "Medical treatment by a practitioner or institution with adequate safeguards; or establishment, exercise, or defence of legal claims."
], cite:"Sec. 13, RA 10173"},

{set:"doctrine", ref:"CONSENT", q:"When is consent the wrong lawful basis to rely on?", hint:"The answer that separates strong candidates from memorisers.", pts:[
  "When refusal is not a real option — employment, or a service the person needs.",
  "When you would continue processing anyway after withdrawal; then the consent was never real.",
  "When another basis genuinely fits better — contract or legal obligation are usually stronger.",
  "Consent must be freely given, specific, informed, evidenced in writing or electronically, and withdrawable.",
  "The NPC's 2025 order against Tools for Humanity turned on exactly this: <em>financially incentivised consent is not freely given</em>."
], cite:"Sec. 3(b), Sec. 12(a) · NPC cease and desist order, October 2025"},

{set:"doctrine", ref:"SEC. 16", q:"Enumerate the rights of a data subject.", hint:"Eight rights. Plain words are fine; section numbers are not required.", pts:[
  "To be informed, before entry into the processing system or at the next practical opportunity.",
  "To object, including to direct marketing, automated processing, and profiling.",
  "To access — contents, sources, recipients, manner and reasons for disclosure, date of last access.",
  "To rectification of inaccurate or erroneous data.",
  "To erasure or blocking, where data is incomplete, outdated, false, unlawfully obtained, or no longer necessary.",
  "To damages; to data portability (Sec. 18); to file a complaint with the NPC. Rights are transmissible to lawful heirs and assigns."
], cite:"Secs. 16, 17, 18, RA 10173"},

{set:"doctrine", ref:"SEC. 4", q:"Does the DPA reach a company with no office in the Philippines?", hint:"Yes \u2014 and the exclusions are narrower than people assume.", pts:[
  "Yes, in defined cases — the Act has extraterritorial reach.",
  "It applies where the entity uses equipment located in the Philippines, or maintains an office, branch, or agency here.",
  "It reaches processing of Philippine citizens' and residents' data connected to that presence.",
  "Note the Sec. 4 exclusions are <em>information-specific, not entity-wide</em> — a newsroom is not exempt from the DPA for its HR records."
], cite:"Secs. 4 and 6, RA 10173"},

{set:"doctrine", ref:"ANON", q:"Is anonymised data covered by the DPA? What about pseudonymised data?", hint:"A distinction interviewers use specifically to catch beginners.", pts:[
  "Properly and irreversibly anonymised data falls outside the DPA — there is no identifiable data subject.",
  "Pseudonymised data <em>is still personal data</em>, because a re-identification key exists somewhere.",
  "The test is whether identity can reasonably and directly be ascertained, alone or combined with other data.",
  "Weak anonymisation on small or unique datasets is re-identifiable — treat those as personal data.",
  "Practical line: if anyone in your organisation can reverse it, it is pseudonymisation, not anonymisation."
], cite:"Sec. 3(g) definition of personal information"},

{set:"doctrine", ref:"SEC. 20", q:"What security measures does the DPA require?", hint:"Three categories. Give examples in each, not just the labels.", pts:[
  "Reasonable and appropriate <em>organisational, physical, and technical</em> measures.",
  "Organisational: policies, DPO, training, access governance, vendor contracts.",
  "Physical: facility access controls, workstation and storage rules, secure disposal.",
  "Technical: encryption, access controls, logging, backups, vulnerability management.",
  "Calibrated to the nature of the data, the risks, the size and complexity of operations, current best practice, and cost."
], cite:"Sec. 20, RA 10173 · IRR Rules VI–VIII"},

{set:"doctrine", ref:"CROSS-BORDER", q:"How does the DPA govern cross-border transfers?", hint:"If you studied the GDPR, this is where it will mislead you.", pts:[
  "There is <em>no adequacy decision or standard clause regime</em> like the GDPR — a common candidate mistake.",
  "The control is the accountability principle: the PIC remains responsible for data transferred to a third party, including overseas.",
  "Manage it through due diligence, contractual commitments, and security requirements on the recipient.",
  "Registration and records still need to reflect that the transfer happens."
], cite:"Sec. 21, RA 10173"},

{set:"doctrine", ref:"ADV 2025-01", q:"Do we need a Data Sharing Agreement before sharing data with a partner?", hint:"Recent change. Knowing it signals you follow current issuances.", pts:[
  "As clarified in 2025, executing a DSA is <em>optional</em>, not mandatory.",
  "There is no NPC pre-execution or post-execution review or approval requirement.",
  "What the NPC reviews is the <em>data sharing activity itself</em>, on its own initiative or on a verified complaint.",
  "So: still document your lawful basis, purpose limitation, and security terms — a DSA remains the cleanest way to evidence them."
], cite:"NPC Advisory 2025-01 clarifying NPC Circular 2020-03"},

/* ==========================================================================
   ENFORCEMENT
   ========================================================================== */
{set:"enforce", ref:"NPC POWERS", q:"What enforcement powers does the NPC actually hold?", hint:"Note the one thing the NPC cannot do itself.", pts:[
  "Receive complaints, investigate, and adjudicate.",
  "Issue compliance orders and cease and desist orders.",
  "Impose a temporary or permanent ban on processing.",
  "Impose administrative fines after notice and hearing.",
  "Recommend prosecution to the DOJ — the NPC does not prosecute criminal cases itself.",
  "Decisions are immediately executory unless restrained by the Court of Appeals or Supreme Court."
], cite:"Sec. 7, RA 10173 · NPC Circular 20-02 on CDOs"},

{set:"enforce", ref:"CIRC 2022-01", q:"What administrative fines can the NPC impose?", hint:"They want numbers. Know the tiers and the cap.", pts:[
  "<em>Grave infractions:</em> 0.5% to 3% of annual gross income.",
  "<em>Major infractions:</em> 0.25% to 2% of annual gross income.",
  "Other infractions carry fixed peso amounts set in the Circular.",
  "Hard cap of ₱5,000,000 for a single act, even if it produces multiple infractions.",
  "Only after notice and hearing. Factors: negligence versus intent, harm caused, mitigation, cooperation.",
  "Refusal to pay can trigger a CDO and contempt proceedings."
], cite:"NPC Circular 2022-01, effective 27 August 2022"},

{set:"enforce", ref:"SECS. 25–34", q:"What is the criminal exposure under the DPA?", hint:"Range, plus the three aggravators.", pts:[
  "Roughly six months to seven years imprisonment, with fines of ₱100,000 to ₱5,000,000.",
  "Offences include unauthorised processing, access due to negligence, improper disposal, processing for unauthorised purposes, unauthorised access, malicious and unauthorised disclosure.",
  "<em>Sec. 34:</em> responsible officers of a juridical person are personally liable.",
  "<em>Sec. 35:</em> data of at least 100 persons draws the maximum penalty.",
  "<em>Sec. 36:</em> public officers face disqualification from public office.",
  "Administrative and criminal tracks run in parallel — a fine does not close criminal exposure."
], cite:"Secs. 25–37, RA 10173"},

{set:"enforce", ref:"SEC. 30", q:"Why is concealing a breach treated separately from the breach itself?", hint:"The rule that should settle your instinct on close calls.", pts:[
  "Concealment of security breaches is its own criminal offence under Sec. 30.",
  "It carries roughly 18 months to 5 years and ₱500,000 to ₱1,000,000.",
  "The offence is committed by knowingly and intentionally failing to notify when notification is required.",
  "Practical consequence: the cover-up is prosecutable even where the underlying breach was excusable.",
  "This is the strongest argument you have for over-reporting rather than under-reporting."
], cite:"Sec. 30, RA 10173"},

{set:"enforce", ref:"72 HOURS", q:"Walk me through the breach notification decision.", hint:"Three conditions, all required. And know when the clock starts.", pts:[
  "Clock starts on knowledge of, or reasonable belief in, a personal data breach — not on confirmation.",
  "Notify NPC <em>and</em> affected data subjects within 72 hours when all three conditions are met.",
  "<em>One:</em> SPI or information that may enable identity fraud is involved.",
  "<em>Two:</em> there is reasonable belief that unauthorised acquisition occurred.",
  "<em>Three:</em> the breach is likely to give rise to a real risk of serious harm.",
  "A full breach report follows the initial notification. If unsure, notify — Sec. 30 punishes concealment."
], cite:"Sec. 20(f) · NPC Circular 16-03 · NPC Advisory 2026-02 on DBNMS filing"},

{set:"enforce", ref:"ASIR", q:"What ongoing reports does a PIC owe the NPC?", hint:"Ongoing duties, not just incident-driven ones.", pts:[
  "The Annual Security Incident Report, due 31 March covering the prior year.",
  "It covers <em>all</em> security incidents, including those that did not meet the notification threshold.",
  "Individual breach notifications and full breach reports as they arise.",
  "Registration renewal — the certificate is valid for one year.",
  "Amendments to registration when systems materially change or automated decision-making is introduced."
], cite:"NPC Circular 16-03 · NPC Circular 2022-04"},

{set:"enforce", ref:"CIRC 2022-04", q:"What has to be registered with the NPC, and how long does it last?", hint:"Verify the thresholds yourself \u2014 they are widely misquoted.", pts:[
  "The personal data processing system, the DPO designation, and any automated decision-making or profiling.",
  "Filed through the NPC Registration System; a Seal of Registration may be issued.",
  "The certificate is valid for one year unless earlier revoked, for example for misrepresentation.",
  "Commonly cited triggers: 250 or more employees; SPI of 1,000 or more individuals; processing that risks rights and freedoms and is not occasional; plus the sectors in the Annex.",
  "Failure or revocation exposes you to enforcement orders, CDOs, processing bans, or fines."
], cite:"NPC Circular 2022-04 — verify current thresholds and Annex before the interview"},

{set:"enforce", ref:"TFH 2025", q:"Name a recent NPC enforcement action and what it established.", hint:"One current case is worth more than another doctrinal answer.", pts:[
  "October 2025 — cease and desist order against Tools for Humanity, operator of World App.",
  "The subject was collection of biometric iris data.",
  "The doctrinal point: <em>financially incentivised consent is not freely given consent</em>.",
  "Compliance paperwork did not save them; the NPC looked at the <em>quality</em> of consent, not its existence.",
  "Read across: any product offering a reward for data should expect its consent basis to fail."
], cite:"NPC cease and desist order, 8 October 2025"},

/* ==========================================================================
   SOFTWARE DEVELOPMENT
   ========================================================================== */
{set:"build", ref:"ADV 2025-02", q:"How would you embed privacy into our software development lifecycle?", hint:"Your strongest card for a software employer. Learn the five phases.", pts:[
  "<em>Planning and requirements:</em> establish the lawful basis before any processing, run the PIA here, write privacy into acceptance criteria, refuse over-collection at requirements stage.",
  "<em>Design and development:</em> PETs, encryption in transit and at rest, role-based access, secure coding, privacy-protective defaults, no deceptive design patterns.",
  "<em>Testing and evaluation:</em> synthetic or anonymised test data, test the privacy controls themselves, verify rights request flows end to end.",
  "<em>Deployment and integration:</em> secure configuration review, vendor and SDK assessment, update records and registration, notify automated decision-making.",
  "<em>Operation and maintenance:</em> audit logging, patching, retention and disposal automation, periodic reassessment, detection tuned to the 72-hour clock.",
  "The measures apply regardless of phase — new builds, live systems, and updates alike."
], cite:"NPC Advisory 2025-02, Guidelines on Privacy Engineering in Systems Life Cycle Processes"},

{set:"build", ref:"PBD", q:"What is the difference between privacy by design and privacy by default?", hint:"Two terms that sound alike and mean different things.", pts:[
  "<em>By design:</em> privacy is engineered into the architecture from the requirements stage, not bolted on before launch.",
  "<em>By default:</em> the out-of-the-box configuration is the most privacy-protective one — the user opts in to more sharing, never out of it.",
  "Concretely: location off until enabled; profile private until made public; analytics off until consented.",
  "The NPC operationalised both across the five lifecycle phases in 2025, so this is now a documented expectation, not just best practice."
], cite:"NPC Advisory 2025-02 · compare GDPR Art. 25"},

{set:"build", ref:"PIA", q:"When is a PIA triggered, and who runs it?", hint:"When it fires, and whose job it is.", pts:[
  "New system or process that will handle personal data; material change to an existing one.",
  "New data source, new purpose, new recipient, or a change in retention.",
  "Any processing involving SPI, profiling, automated decision-making, or vulnerable data subjects.",
  "The business or system owner runs it; the DPO <em>ensures</em> it happens and reviews the outcome.",
  "It belongs in the planning phase — a PIA completed after go-live is documentation, not risk management."
], cite:"NPC Advisory 2017-03 · NPC Advisory 2025-02, phase one"},

{set:"build", ref:"TEST DATA", q:"Our engineers use a production data dump to test. What do you do?", hint:"Common in real teams. They may be asking because they do it.", pts:[
  "Stop it — this is processing for an unauthorised purpose and it multiplies your breach surface.",
  "Test environments almost never carry production-grade access control, logging, or retention.",
  "Replace with synthetic data, or properly anonymised extracts where realism is genuinely needed.",
  "Where partial realism is required, mask or tokenise the identifying fields and restrict access.",
  "Add a pipeline control so refreshes cannot copy production personal data downstream, and purge what already exists."
], cite:"Sec. 28 processing for unauthorised purposes · NPC Advisory 2025-02, phase three"},

{set:"build", ref:"DARK PATTERNS", q:"What is a deceptive design pattern, and how would you catch one?", hint:"Give concrete examples \u2014 vague answers die here.", pts:[
  "An interface tactic that steers, nudges, or pressures someone into a choice they would not freely make — especially around consent, settings, and sharing.",
  "Examples: 'Accept all' styled as a bright button while 'Reject' is grey text; pre-ticked marketing boxes; a five-click deletion flow against a one-click signup; confirmshaming copy like 'No thanks, I like paying more'.",
  "Catch it by making symmetry the review test: is refusing as easy, as visible, and as few clicks as accepting?",
  "The NPC addresses these directly, so this is an enforcement exposure and not only a UX opinion.",
  "Put a dark-pattern check in the design review checklist and track pass rate as a metric."
], cite:"NPC Advisory 2025-02, design and development phase"},

{set:"build", ref:"VENDOR", q:"Marketing wants to add a third-party analytics SDK. Walk me through your process.", hint:"A process question. Walk the steps in order.", pts:[
  "Establish what personal data the SDK actually collects — device identifiers and behavioural data are personal data.",
  "Determine the role: is the vendor a PIP acting on our instructions, or a PIC in its own right? That changes everything.",
  "Require a written contract covering purpose, security, breach reporting, sub-processing, and deletion at termination.",
  "Check where data lands — if it leaves the Philippines, Sec. 21 accountability still follows it.",
  "Establish the lawful basis and update the privacy notice; if consent, ensure the SDK genuinely does not fire before consent.",
  "Run a PIA, then update records of processing and registration."
], cite:"Secs. 14, 21, 44 · IRR Rule IX · NPC Advisory 2025-02, deployment phase"},

{set:"build", ref:"ADV 2024-04", q:"How does the DPA apply to an AI feature that processes personal data?", hint:"There is no AI exemption. Say that first.", pts:[
  "The NPC confirmed in 2024 that the DPA, its IRR, and all NPC issuances apply to AI systems processing personal data — there is no AI carve-out.",
  "You still need a lawful basis for training data and for inference, and they may differ.",
  "Transparency obligations still bite: the data subject must understand the nature and extent of processing.",
  "Proportionality is the hard test — 'the model performs better with more data' is not a legal basis.",
  "If the system makes decisions with legal or similarly significant effect, the right to object to automated processing applies and the NPC must be notified of the ADM.",
  "Scraped training data is separately constrained by the 2026 scraping guidance."
], cite:"NPC Advisory 2024-04 · NPC Advisory 2026-01 · NPC Circular 2022-04"},

{set:"build", ref:"ADM", q:"What obligations attach to automated decision-making and profiling?", hint:"Profiling carries extra duties most candidates miss.", pts:[
  "The fact of automated decision-making or profiling must be notified to the NPC through the registration record.",
  "Data subjects hold a right to object to processing based on automated processing or profiling.",
  "Transparency: explain the logic and consequences in terms the person can actually act on.",
  "Run a PIA covering accuracy, bias, and the availability of human review.",
  "Build a route to a human decision-maker before launch, not after the first complaint."
], cite:"Sec. 16(b) · NPC Circular 2022-04 · NPC Advisory 2024-04"},

{set:"build", ref:"ADV 2026-01", q:"Can we scrape publicly available personal data for our product?", hint:"Public does not mean free to process.", pts:[
  "Public availability does not make personal data free to process — the DPA still applies in full.",
  "You still need a lawful basis; 'it was public' is not one of the six.",
  "Purpose limitation carries over: data posted for one context cannot be repurposed at will.",
  "Transparency is the practical difficulty — the data subject never gave you their data, so notice obligations still need answering.",
  "Proportionality and the volume of collection will be scrutinised, especially at scale or where SPI is swept in.",
  "The NPC issued dedicated scraping guidance in 2026 — cite it and say you would assess against it before any collection."
], cite:"NPC Advisory 2026-01, Guidelines on Data Scraping of Publicly Available Personal Data"},

{set:"build", ref:"METRICS", q:"What privacy metrics would you report to senior management?", hint:"Rarely asked, hugely differentiating when it is.", pts:[
  "PIA coverage — completion rate, and time from trigger to completed assessment.",
  "Percentage of systems with documented privacy-by-design decisions at each SDLC gate.",
  "Mean time to fulfil access, correction, and deletion requests.",
  "Percentage of user journeys that passed a dark-pattern review.",
  "Percentage of systems with PETs, encryption, and audit logging enabled.",
  "Mean time to detect and notify, measured against the 72-hour requirement.",
  "Report monthly or quarterly — visibility is what converts privacy from a function into a culture."
], cite:"Operational maturity signal — a strong differentiator in interview"},

{set:"build", ref:"AGILE", q:"How do you plug the DPO function into an agile engineering team without becoming a blocker?", hint:"They are checking whether you will slow engineering down.", pts:[
  "Intake at grooming: any story touching personal data files a privacy review ticket automatically.",
  "A short screening question set decides whether a full PIA is needed — most stories will not need one.",
  "Privacy acceptance criteria go into the Definition of Done: retention set, logging on, consent flow tested.",
  "The DPO or a delegate sits in architecture review for anything handling SPI.",
  "Publish a self-service pattern library so teams solve routine cases without waiting on you.",
  "Frame it honestly: reviewing at design costs hours, reviewing after launch costs a rebuild."
], cite:"NPC Advisory 2025-02 applied to iterative delivery"},

/* ==========================================================================
   SCENARIOS
   ========================================================================== */
{set:"scenario", ref:"SCENARIO 1", q:"A developer emails a spreadsheet of 5,000 customer records to a personal Gmail account to work from home. What now?", hint:"Use the skeleton: contain, assess, notify, document, remediate, review.", pts:[
  "<em>Contain:</em> instruct deletion, attempt recall, revoke the export path, preserve logs before anything is overwritten.",
  "<em>Assess:</em> is this a personal data breach? Apply the three-part test — SPI or identity-fraud-enabling data, reasonable belief of unauthorised acquisition, real risk of serious harm.",
  "Disclosure to a personal account outside organisational control is generally unauthorised acquisition, so the threshold is likely met.",
  "<em>Notify:</em> NPC and affected data subjects within 72 hours if triggered; full breach report follows.",
  "<em>Document:</em> incident register, and it flows into the ASIR regardless of whether notification was required.",
  "<em>Remediate:</em> DLP controls on bulk export, secure remote access, and training — treat it as a control failure, not just an individual's mistake."
], cite:"Sec. 20(f) · Sec. 32 unauthorised disclosure · NPC Circular 16-03"},

{set:"scenario", ref:"SCENARIO 2", q:"A customer demands deletion of their account and all data, but BIR rules require us to keep transaction records. How do you resolve it?", hint:"Two obligations collide. Neither wins outright.", pts:[
  "The right to erasure is not absolute — it yields where another law requires retention.",
  "Separate the data: marketing profile, behavioural data, and preferences can be deleted; statutory transaction records cannot.",
  "Retain only the minimum the tax rules actually require, for only as long as required.",
  "Restrict and block the retained records from all other use — retention for compliance is not a licence to keep marketing.",
  "Explain the split to the data subject in plain terms, citing the specific retention obligation and the end date.",
  "Log the request, the decision, and the reasoning — this is exactly what the NPC asks to see on a complaint."
], cite:"Sec. 16(e) · Sec. 11 proportionality · legal obligation basis, Sec. 12(c)"},

{set:"scenario", ref:"SCENARIO 3", q:"You discover a misconfigured storage bucket that exposed customer records for eight months. Walk me through it.", hint:"The delay is the trap. Know when the clock starts.", pts:[
  "<em>Contain first:</em> close the bucket, rotate exposed credentials, preserve access logs before they roll off.",
  "<em>Scope it:</em> what data, how many subjects, and was it actually accessed? Access logs decide 'reasonable belief of acquisition'.",
  "The 72-hour clock runs from <em>discovery</em>, not from the original misconfiguration — the eight months do not forfeit the obligation, and they will worsen the assessment of harm.",
  "Notify NPC and data subjects if the three-part test is met. Duration and volume both push toward notifying.",
  "Do not delay notification to finish the investigation — file initially and supplement.",
  "<em>Root cause:</em> infrastructure-as-code review, configuration scanning, and a control gate before deployment; then re-run the PIA."
], cite:"Sec. 20(f) · Sec. 30 concealment · NPC Advisory 2025-02, deployment and operations phases"},

{set:"scenario", ref:"SCENARIO 4", q:"Marketing wants to buy a lead list from a data broker. What is your answer?", hint:"Offer an alternative, not just a refusal.", pts:[
  "Ask what lawful basis covers <em>our</em> processing — the broker's consent, if any, was not given to us.",
  "Consent must be specific and informed; blanket consent to unnamed third parties will not carry.",
  "Demand provenance: how was it collected, under what notice, and was onward transfer disclosed?",
  "We would owe the right to be informed at the first communication — which usually destroys the campaign economics anyway.",
  "Sec. 25 unauthorised processing is a live criminal exposure here, and Sec. 34 reaches responsible officers.",
  "Offer the alternative rather than only refusing: first-party acquisition with a clean consent flow."
], cite:"Secs. 12, 16(a), 25, 34 · NPC Advisory 2026-01 where the list is scraped"},

{set:"scenario", ref:"SCENARIO 5", q:"Your payroll vendor is breached. It is their incident, not yours. What are your obligations?", hint:"Their incident, your obligation. Explain why.", pts:[
  "The vendor is your PIP — you remain the PIC and remain accountable under Sec. 21.",
  "Your contract should already require them to notify you immediately; if it does not, that is a finding in itself.",
  "Your 72-hour clock starts when <em>you</em> gain knowledge or reasonable belief.",
  "You assess and notify the NPC and your data subjects — the vendor's own filing does not discharge your obligation.",
  "Payroll means SPI and government identifiers, so the threshold is very likely met.",
  "Afterwards: contract review, security assessment, and a decision on whether the vendor stays."
], cite:"Secs. 14, 20(f), 21, 44 · IRR Rule IX"},

{set:"scenario", ref:"SCENARIO 6", q:"The CEO wants a new feature shipped Friday. The PIA is not done. What do you say?", hint:"Do not lead with no. Lead with what it takes to ship safely.", pts:[
  "Do not lead with 'no' — lead with what it takes to ship safely.",
  "Run a rapid screening assessment: what data, what basis, what recipients, what retention. Hours, not weeks.",
  "Offer a scoped launch — limited cohort, reduced data collection, or the feature without the risky component.",
  "State the exposure plainly: administrative fines reach 3% of annual gross income up to ₱5 million per act, and officers carry personal liability.",
  "If it ships anyway, document the advice, name the risk accepter, and schedule the full PIA immediately.",
  "Then fix the process so this is not a Friday conversation next quarter — that is the real answer."
], cite:"Sec. 21 accountability · NPC Circular 2022-01 · NPC Advisory 2025-02, phase one"}

];
