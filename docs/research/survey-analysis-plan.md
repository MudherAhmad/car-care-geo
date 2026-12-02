# Survey study analysis plan

Mudher Ahmad · 2026-12-02

Study instrument: [evaluation and questionnaire protocol](evaluation-and-survey.md). The [draft participant instructions](participant-guide.md) cover English, Swedish and Arabic.

## Design

Use fictional venues and mock pickup tasks. Each consenting adult participant completes both workflows. Assign the order AB or BA in balanced blocks, using an equivalent address scenario per workflow. Ask the same versioned questions after each task in the participant's chosen study language. Bilingual reviewers should check meaning and ordinal anchors before a pilot.

The [browser rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) implements both branches and offers two fictional diagrams. It keeps answers in page memory and optionally downloads a file labelled `synthetic`. Workflow A ends unresolved. Workflow B lets the visitor select a location for manual review or end unresolved. The rubric checks whether the selected diagram location matches the task target, and the 90-second limit applies before the follow-up questions. Both rehearsal scenarios start with failed verification, so the rehearsal tests the recovery interaction and its recording path. The familiarization script, assignment and rubric should be frozen with a facilitator before enrolling any participant.

## Outcomes and recording

- Primary — completion with the correct location and no incorrect confirmation. Freeze the scoring rubric, coordinate tolerance and time limit before recruitment.
- Secondary — elapsed time, assistance, confirmation of an incorrect location and perceived confidence. The fifth item estimates willingness to use the workflow again descriptively.
- Record a random participant code, sequence, workflow, scenario version, locale and event outcomes. Avoid names, real addresses, where a participant was physically located, emails and free-text fields in the study export.
- Store consent separately from task records. Assign the retention period and the withdrawal mechanism before opening recruitment. Handle participant-linked repeated observations as a unit.

## Analysis

Report enrolled, known started, completed, withdrawn and analyzable counts with explicit denominators. The primary table uses pairs with two adjudicated outcomes, correct or incorrect. The sensitivity table adds recorded unresolved and timed-out trials as failures. A missing trial leaves a participant unpaired. Report each of the four paired outcome combinations, the risk difference B minus A and a 95% percentile interval from 2,000 fixed-seed participant resamples when two or more pairs are available. The [exact McNemar test](https://stat.ethz.ch/CRAN/web/packages/exact2x2/vignettes/exactMcNemar.pdf) is exploratory and uses discordant pairs. For pairs with two correctly completed tasks and two times, report the median paired difference and corresponding bootstrap interval. Include denominators and missing-answer, not-applicable, timeout and assistance counts. Exploratory tables for locale and order are suppressed whenever a nonempty subgroup has fewer than five adjudicated pairs. Exports contain aggregate summaries.

The rehearsal's two deliberately unresolved starting addresses may yield an empty primary table, since workflow A has no way to mark a position. Its paired sensitivity table then captures the availability of correct provisional evidence. Evaluating workflow performance beyond this failure scenario requires equivalent confirmable addresses and enough observed tasks in each scenario family. The task status shown to participants remains pending manual review for any selected pin.

## Input and execution

`node scripts/research-survey.mjs path/to/study-input.json` writes aggregate JSON to standard output. Study input version 1 has `schemaVersion: 1`, `dataset` set to `synthetic` or `participant-pilot`, and a `participants` array. The rehearsal export is a schema-compatible example. A participant record contains a 12-character uppercase hexadecimal random code, locale `en`, `sv` or `ar`, order `AB` or `BA`, status `enrolled`, `started`, `completed` or `withdrawn`, and trials in assignment order. A trial contains the workflow, version-1 scenario `dock` or `courtyard`, outcome `correct`, `incorrect`, `unresolved` or `timeout`, elapsed seconds or null, an assistance flag or null, and answers `q1` through `q5` as 1–5, `na` or null. Withdrawn records carry counts only and have no trials. Keep participant-level files in the study team's restricted storage. Publish reviewed aggregates.

The planned sample of 24 is a feasibility pilot and cannot support population or between-language claims. This plan has no participant data.
