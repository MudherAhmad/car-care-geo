# Evaluation and survey protocol v0.2
Mudher Ahmad | Car Care Geo | 2026-12-02 | AI-assisted working draft

## Evidence base
The following is an abstract-level narrative review, not a systematic review.
- Solomon (1987), Operations Research, https://doi.org/10.1287/opre.35.2.254: evaluate dispatch under different time-window structures; compare insertion heuristics.
- Zandbergen (2009), Geography Compass, https://doi.org/10.1111/j.1749-8198.2008.00205.x: separate completeness, positional error and geographic assignment.
- German validation study (2015), https://pubmed.ncbi.nlm.nih.gov/26154258/: 2,500 sampled addresses, stratified by urbanity and address quality; historical provider results cannot be transferred to present Geoapify.
- Texas comparison (2015/2016), https://doi.org/10.1080/19475683.2015.1085437: 1,100 addresses, eight solutions, GPS and digitization references.
- GeoAnalystBench (2025), https://doi.org/10.1111/tgis.70135: 50 expert-validated tasks with minimum deliverables.
- GeoAgentBench (2026), https://doi.org/10.1080/10095020.2026.2736957: 133 tools, 57 tasks; examine executed parameters.
- GISAgentBench (2026 preprint), https://arxiv.org/abs/2608.01645: 349 tasks with executable reference outputs; distinguish approximate from strict correctness.

## Proposed experiment
Freeze policies before collecting results. Compare confidence-only, component validation and manual-pin recovery using the same independently validated public facility addresses. Stratify by region, script, urbanity and input corruption. Candidate regions: Americas, Europe, Middle East, Africa, Asia and Oceania; actual countries depend on licensed reference data. Distinguish missing coverage from timeouts and quota failures. Never send real customer addresses to a public demo.
Record: case_id, country, reference_source, license, reference_precision, input_variant, policy, output_status, correct_match, positional_error_m, runtime_ms, api_credits, review_required. Keep raw confidential data outside the repository. Report denominators, paired differences, uncertainty intervals and missing observations; no geographic generalization from a convenience sample.
For dispatch: compare ETA-only ranking with feasible time-window and capacity-constrained alternatives, including unavailable matrix cells.

## Proposed user study
Voluntary adult participants; no names, real home addresses or sensitive information. Obtain consent, explain withdrawal and retention before collection. Use fictional tasks in a counterbalanced comparison: A) strict blocking; B) strict validation plus map-pin recovery. Measure task completion, elapsed seconds, incorrect confirmations and requests for help. Initial target 24 participants for exploratory usability, not a powered confirmatory study. No recruitment or results yet.

| ID | English | Svenska | العربية |
|---|---|---|---|
| Q1 | It was easy to understand why the address could not be verified. | Det var lätt att förstå varför adressen inte kunde verifieras. | كان من السهل فهم سبب تعذر التحقق من العنوان. |
| Q2 | I could place the pin at the intended location. | Jag kunde placera kartnålen på avsedd plats. | تمكنت من وضع الدبوس في الموقع المقصود. |
| Q3 | I understood whether the address was verified or awaiting review. | Jag förstod om adressen var verifierad eller väntade på granskning. | فهمت إن كان العنوان مؤكداً أم بانتظار المراجعة. |
| Q4 | I felt confident that the selected location was correct. | Jag kände mig säker på att den valda platsen var korrekt. | شعرت بالثقة بأن الموقع المختار صحيح. |
| Q5 | I would use this workflow again. | Jag skulle använda detta arbetsflöde igen. | سأستخدم هذه الطريقة مرة أخرى. |

Scale: 1 strongly disagree to 5 strongly agree, plus not applicable. Open question: What was confusing or difficult? / Vad var otydligt eller svårt? / ما الذي كان غير واضح أو صعباً؟
These are custom exploratory items, not a validated SUS questionnaire. Translations are drafts requiring bilingual pilot review. Do not equate satisfaction with geographic accuracy.

## Figures
```mermaid
flowchart TD
 A[Address input] --> B[Geocoding]
 B --> C{Strict match?}
 C -->|Yes| D[Verified candidate]
 C -->|No| E[User chooses pin]
 E --> F[Unverified review queue]
 F --> G{Reviewer approves?}
 G -->|Yes| H[Approved operational location]
 G -->|No| E
 D --> I[Feasibility and dispatch rules]
 H --> I
```
The diagram shows the proposed operational workflow. The [study rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) illustrates address blocking and provisional pin review with two fictional locations. It produces no booking, Geoapify calls or transmitted answers.

## Publication safeguards
Publish anonymized aggregate data, executable code, source licenses and limitations. Disclose sponsorship and AI assistance. No fabricated respondents, live results, acceptance or DOI. English master manuscript with reviewed translations; additional locales selected by audience and available reviewers.

## Analysis specification

The [survey study analysis plan](survey-analysis-plan.md) defines outcomes, counterbalancing, missing-data handling and feasible summaries.
