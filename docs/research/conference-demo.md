# Making geocoding decisions inspectable in mobility workflows

Mudher Ahmad · Car Care Geo

## Motivation and contribution

Geocoding interfaces surface plausible candidates, confidence measures and coordinates. Operational mobility decisions also require address identity, usable pickup positions and driver eligibility. The Car Care Geo Research Lab makes the distinctions observable in an accessible, multilingual demonstration. The lab pairs executable policy simulations with an inspectable protocol for comparing direct REST and MCP tool calls under matched spatial inputs.

## System

The public browser application allows attendees to select and sweep thresholds over a 24-case truth table and a 12-case authored spatial fixture set. Each change updates an accessible confusion table and stacked count bars. A JSON export preserves the current dataset, threshold, scope and outcome counts. The interface supports English, Swedish and right-to-left Arabic. The public questionnaire rehearsal retains its draft in the same tab without transmitting responses. A public reference browser exposes the 24-facility manifest and its eight study areas with links to publisher provenance.

## Demonstration sequence

1. Select the coordinate fixtures and set 95% confidence. Explain why two strict-rule false accepts remain even when address components agree.
2. Switch to the truth table. Show how using the evaluated address components to define the reference class changes the interpretation of zero false accepts.
3. Switch to Arabic and adjust the threshold, then export JSON and show the selected dataset and denominators.
4. Open the public reference package. Follow a venue from its public coordinate source to its paired comparison configuration, then identify the differences between a parcel point, a branch point and an operational entrance.

```mermaid
flowchart LR
  A[Fixture set and confidence threshold] --> B[Two acceptance policies]
  B --> C[Confusion table and JSON export]
  D[Public venue reference manifest] --> E[Matched REST and MCP calls]
  E --> F[Distances, field availability and transport status]
```

## Scientific scope

The demonstration illustrates evaluation failure modes and reproducible evidence, including tautological labels and wrong-coordinate candidates with matching components. The synthetic samples describe authored cases. The public facility pilot is urban and suburban, with unknown on-site reference errors and potential upstream overlap. Route estimates require independent travel observations for a claim about forecast accuracy. Planned usability evaluation is distinct from this demonstration.

## AI assistance

ChatGPT assisted with research organization, implementation and drafting. The author is responsible for the study's methods, evidence and interpretation. The public demo call does not specify a separate AI disclosure format. GIScience directs proceedings authors to LIPIcs, whose publisher requires disclosure of substantive generative AI use. Confirm the instructions attached to the submission portal when it opens. [GIScience 2027 demo call](https://geods.github.io/GIScience2027/) · [LIPIcs policy](https://www.dagstuhl.de/publishing/series/details/LIPIcs).

## Materials

[Two-page extended abstract with figures (PDF)](../../output/pdf/Car-Care-Geo-GIScience-2027-demo.pdf) · [Public lab](https://car-care-geo-research.vercel.app) · [Research branch and reproducibility materials](https://github.com/MudherAhmad/car-care-geo/tree/research/geo-intelligence-v2).
