# Proof Points — Case Studies, Testimonials, FAQ

> The receipts. Use these to back any claim. Don't invent new ones.

---

## Case studies — the four lead examples

Format on a card: `tag` + `headline`. The tag is mono ALL-CAPS; the headline is sentence-case Inter Tight.

### 1 — Automotive · AI
**AI-powered fleet diagnostics for a global automaker.**

### 2 — Real Estate · Web
**A search platform shipped in 8 weeks, $1.2M moved.**

### 3 — Healthcare · NLP
**Clinical note summarisation for 14 hospitals.**

### 4 — Logistics · Agents
**An autonomous routing agent for last-mile delivery.**

Closing CTA after the grid: *"View all case studies →"*

---

## Testimonials — the three canonical quotes

Each quote is rendered in **Fraunces italic**, with the speaker name in Inter 600 and role in JetBrains Mono ALL-CAPS.

### Kathleen Romero — VP Product · Smithfield
> *"They shipped our marketplace in eight weeks. We've moved $1.2M through it since, and the model still surprises us with what it catches."*

### Kevin Patel — Founder · Rimac Studio
> *"The team works like a deeply-embedded extension of ours — they shape the brief as much as they ship the code."*

### Nick Andersen — Director of Ops · NDTV Digital
> *"What used to take our analysts 3 days now takes 12 minutes. IndiaNIC's agents pick up the boring 80% so the team can think."*

Section heading above the rotator:
> *"They came for software.*
> *They stayed for the **partnership.**"*

Kicker: `— WHAT CLIENTS SAY`

---

## FAQ — five canonical Q&As

Section heading:
> *"Questions we keep getting.*
> *Honest **answers.**"*

Kicker: `— FAQ`

### Q. How do you secure data while training AI models?
We treat data with the same rigor as the production code that ships against it. Training data is scoped to a project-isolated VPC, encrypted at rest with KMS, and never leaves the environment you authorize. PII fields are redacted at ingest; we keep a versioned audit log of every transformation.

### Q. Can we start with a rapid POC before full engagement?
Yes — most engagements begin with a 2–7 day Rapid POC where we ship a working prototype against your data and KPIs. You get a clickable demo and a written assessment before committing to a phase 2 build.

### Q. What's your team structure for a typical engagement?
A dedicated team — typically a tech lead, 2–4 engineers, an ML specialist where the project calls for one, a designer, and a delivery manager. They work to your time zone and your cadence.

### Q. Do you sign IP & confidentiality agreements upfront?
Always. Every engagement starts with a mutual NDA. IP assignment is in your favor by default — code, models, weights, and data belong to you the moment they're written.

### Q. How do you measure success on an AI project?
We instrument the model and the surrounding product. Success is defined as the business metric the project was greenlit against — never just precision/recall. Our retention rate (95%) suggests we get this right more often than not.

---

## Client logos in marquee (canonical order)

Used in the homepage clients marquee — left-to-right, looping. All stored at `assets/brands/{slug}.svg`:

1. Tata
2. Oracle
3. Vodafone
4. NDTV
5. Kotak
6. Rimac
7. UNSW
8. Yahoo
9. Cambridge
10. Smithfield
11. VFS Global
12. Sancho BBDO

Marquee animation runs at 45s linear infinite, paused on `:hover`. Each logo at `height: 32px`, `filter: brightness(0) invert(1) opacity(0.65)` on dark mode.

---

## Repeatable claim patterns

Use these *structures* — fill in your own specifics from a real engagement.

| Pattern | Example |
|---|---|
| Shipped in N weeks, $M moved | *"Shipped in 8 weeks, $1.2M moved."* |
| N → M time saved | *"3 days now takes 12 minutes."* |
| For N [unit] of [vertical] | *"For 14 hospitals."* |
| Picks up the boring N% | *"Pick up the boring 80% so the team can think."* |
| Surprises us with what it catches | *"The model still surprises us with what it catches."* |

These patterns earn trust because they're specific. Use them as templates, not as exact quotes (don't reuse the literal numbers above without context).
