# Survey study analysis plan

Mudher Ahmad · 2026-12-03 · Instrument version 2026-12-03

Study instrument: [evaluation and questionnaire protocol](evaluation-and-survey.md). The [draft participant instructions](participant-guide.md) cover English, Swedish and Arabic.

## Design

Use fictional venues and mock pickup tasks. Each consenting adult participant completes both workflows. Assign the order AB or BA in balanced blocks, using an equivalent address scenario per workflow. Ask the same versioned questions after each task in the participant's chosen study language. Bilingual reviewers should check meaning and ordinal anchors before a pilot.

The [browser rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) offers two fictional failed-address tasks. Workflow A stops with the address unresolved. Workflow B can attach a proposed location for review. The visitor reads each task before starting its 90-second clock. The timer, choices and draft responses resume after a same-tab reload when browser storage is available. The public file is labelled `synthetic`.

The study targets recovery after failed address verification. In this design, directly selecting a correct provisional point is available only in B. This is a structural difference between the workflows. The design supports a descriptive feasibility estimate of recovering provisional location evidence and its usability. A broader workflow comparison would need a separate confirmable scenario family. Freeze the task script, scoring, timing, counterbalance and wording before enrollment.

## Outcomes and recording

- Primary — recovery of the predefined location for manual review among pairs with two recorded trials. Count unresolved and timeout as no recovery. Score the fictional locations by their diagram choices. A provisional point remains pending review.
- Secondary — elapsed time, assistance, confirmation of an incorrect location and perceived confidence. The fifth item estimates willingness to use the workflow again descriptively.
- Record a random participant code, sequence, workflow, scenario version, locale and event outcomes. Avoid names, real addresses, where a participant was physically located, emails and free-text fields in the study export.
- Store consent separately from task records. Assign the retention period and withdrawal mechanism before opening recruitment. Handle participant-linked repeated observations as a unit. The random participant code is a pseudonym. The separate random withdrawal code is hashed in the local database. Neither mechanism establishes anonymisation or ethics approval. [EDPB guidance](https://www.edpb.europa.eu/topics/ai-and-technology/anonymisation-pseudonymisation_en) · [Swedish Ethical Review Authority guidance](https://etikprovningsmyndigheten.se/wp-content/uploads/2024/05/Guide-to-the-ethical-review-webb.pdf).

## Analysis

Report the four paired outcome counts and the risk difference B minus A with a 95% percentile interval from 2,000 fixed-seed participant resamples when two or more pairs are available. In the existing JSON report the all-recorded recovery table is the `sensitivity` field. The conditional field `primary` is a diagnostic restricted to pairs with both trials adjudicated as correct or incorrect. It can be empty in this design by construction. A genuinely missing trial is unpaired. A timed-out record stays in the all-recorded analysis, and its follow-up questions remain optional. The [exact McNemar test](https://stat.ethz.ch/CRAN/web/packages/exact2x2/vignettes/exactMcNemar.pdf) is exploratory and cannot establish general superiority when A is structurally unable to recover a pin. Report each workflow's elapsed times with its outcomes. A paired median time difference is available only for pairs with two completed correct tasks and two times.

Distinguish no answer from not applicable and show denominators for both. In workflow A, Q2 is automatically not applicable. The interface displays this value and the analysis excludes it from the applicable-item denominator. Report assistance, both outcomes and missing trials, and suppress exploratory locale and order tables if any nonempty group has fewer than five adjudicated pairs. The local collector receives finished submissions, so early starts and departures need separate facilitator flow counts. It exports the aggregate number of removed submissions without their trial data.

## Input and execution

`node scripts/research-survey.mjs path/to/study-input.json` writes aggregate JSON to standard output. Study input version 1 has `schemaVersion: 1`, `dataset` set to `synthetic` or `participant-pilot`, and a `participants` array. The rehearsal export is a schema-compatible example. A participant record contains a 12-character uppercase hexadecimal random code, locale `en`, `sv` or `ar`, order `AB` or `BA`, status `enrolled`, `started`, `completed` or `withdrawn`, and trials in assignment order. A trial contains the workflow, version-1 scenario `dock` or `courtyard`, outcome `correct`, `incorrect`, `unresolved` or `timeout`, elapsed seconds or null, an assistance flag or null, and answers `q1` through `q5` as 1–5, `na` or null. Withdrawn records carry counts only and have no trials. Keep participant-level files in the study team's restricted storage. Publish reviewed aggregates.

The planned sample of 24 is a feasibility pilot and cannot support population or between-language claims. This plan has no participant data.
