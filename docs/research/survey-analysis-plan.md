# Survey study analysis plan

Mudher Ahmad · 2026-12-03 · Instrument version 2026-12-03.1

Study instrument: [evaluation and questionnaire protocol](evaluation-and-survey.md). The [draft participant instructions](participant-guide.md) cover English, Swedish and Arabic. Use the [facilitator checklist](pre-pilot-checklist.md) for cognitive interviews and session-flow counts.

## Design

Use fictional venues and mock pickup tasks. Each consenting adult participant completes both workflows. Assign the order AB or BA in balanced blocks, using an equivalent address scenario per workflow. Ask the same versioned questions after each task in the participant's chosen study language. Bilingual reviewers should check meaning and ordinal anchors before a pilot.

The [browser rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) offers two fictional failed-address tasks. Workflow A stops with the address unresolved. Workflow B can attach a proposed location for review. The visitor reads each task before starting its 90-second clock. The timer, choices and draft responses resume after a same-tab reload when browser storage is available. The B hint directs attention to the labels in the diagram and records help use. The public file is labelled `synthetic`.

The study targets recovery after failed address verification. Workflow A is a behavioral baseline for completing or stopping an unresolved task. Workflow B offers a fictional access-point selection and submission for manual review. By design, A has a structural zero for successful pin recovery. A broader workflow comparison would need a separate confirmable scenario family. Freeze the task script, scoring, timing, counterbalance and wording before enrollment.

## Outcomes and recording

- Primary — number and proportion of recorded B trials that submit the predefined fictional access point for review before the 90-second limit. Include incorrect, unresolved and timed-out B trials in the denominator. Report missing B trials separately. The local collector exports completed submissions, so the facilitator's aggregate flow counts are necessary to report starts and departures. A provisional point remains pending review after submission.
- Secondary — in A, report time to stop or time out, help use, self-reported understanding of the failure and confidence. In B, report selection outcomes, time, help use and questionnaire responses. The interface measures time until task completion or submission. Human review time and the positional error of a real pickup point require separate observations.
- Record a random participant code, sequence, workflow, scenario version, locale and event outcomes. Avoid names, real addresses, where a participant was physically located, emails and free-text fields in the study export.
- Store consent separately from task records. Assign the retention period and withdrawal mechanism before opening recruitment. Handle participant-linked repeated observations as a unit. The random participant code is a pseudonym. The separate random withdrawal code is hashed in the local database. Neither mechanism establishes anonymisation or ethics approval. [EDPB guidance](https://www.edpb.europa.eu/topics/ai-and-technology/anonymisation-pseudonymisation_en) · [Swedish Ethical Review Authority guidance](https://etikprovningsmyndigheten.se/wp-content/uploads/2024/05/Guide-to-the-ethical-review-webb.pdf).

## Analysis

Use the JSON report's `feasibility` field for the primary B estimate. Its `recordedTrials` and `correctlyRecovered` fields show the denominator and numerator. Report the four paired outcome counts and B-minus-A difference only as sensitivity material, with a 95% percentile interval from 2,000 fixed-seed participant resamples when at least two recorded pairs are available. The retained `sensitivity` field contains all pairs with two recorded trials. The legacy `primary` field requires two adjudicated outcomes and may be empty by design. A missing trial is unpaired. A timed-out task stays in the recorded analysis. The [exact McNemar test](https://stat.ethz.ch/CRAN/web/packages/exact2x2/vignettes/exactMcNemar.pdf) can appear in the sensitivity appendix, with the structural zero explicitly stated. The legacy paired median time estimate conditions on two correct tasks. The documented A workflow makes that contrast undefined, so the study reports elapsed times by workflow and outcome.

Distinguish no answer from not applicable and show denominators for both. In workflow A, Q2 is automatically not applicable. The interface displays this value and the analysis excludes it from the applicable-item denominator. Report assistance, both outcomes and missing trials, and suppress exploratory locale and order tables if any nonempty group has fewer than five adjudicated pairs.

The local collector receives the record at final submission. A timeout counts in the B denominator when its outcome is present in a confirmed submission. A closed tab or unresolved connection failure without confirmed submission leaves a missing trial, even if the device displayed a timeout. Review retained drafts and the receipt before classifying a technical interruption as a final departure. A recorded wrong selection, unresolved outcome or timeout counts as no recovery. Any pair with a missing trial is excluded from paired calculations. Remove explicitly withdrawn responses from all analysis and include only their aggregate flow count. The collector exports a count of withdrawn submitted records. The facilitator records early withdrawals and silent departures separately, without creating participant-level response records.

## Input and execution

`node scripts/research-survey.mjs path/to/study-input.json` writes aggregate JSON to standard output. Study input version 1 has `schemaVersion: 1`, `dataset` set to `synthetic` or `participant-pilot`, and a `participants` array. The rehearsal export is a schema-compatible example. A participant record contains a 12-character uppercase hexadecimal random code, locale `en`, `sv` or `ar`, order `AB` or `BA`, status `enrolled`, `started`, `completed` or `withdrawn`, and trials in assignment order. A trial contains the workflow, version-1 scenario `dock` or `courtyard`, outcome `correct`, `incorrect`, `unresolved` or `timeout`, elapsed seconds or null, an assistance flag or null, and answers `q1` through `q5` as 1–5, `na` or null. Withdrawn records carry counts only and have no trials. Keep participant-level files in the study team's restricted storage. Publish reviewed aggregates.

The planned sample of 24 is a feasibility pilot and cannot support population or between-language claims. This plan has no participant data.
