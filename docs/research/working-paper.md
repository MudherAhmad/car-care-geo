# Reliable geospatial evidence for AI-assisted vehicle-care mobility

**Mudher Ahmad** · Car Care Geo / Car Care Sverige

Working paper · 3 December 2026

[العربية](working-paper.ar.md) · [Svenska](working-paper.sv.md)

## Abstract

Automated mobility workflows often treat a successful geocoding response as verified pickup evidence. Car Care Geo separates the API response, address identity, positional agreement and business eligibility. We compare confidence-only and component-based acceptance using two executable synthetic datasets. At 0.95 confidence the strict policy reduced false accepts from six of seven to two of seven in twelve authored spatial fixtures. Both remaining false accepts had matching address components and displaced coordinates. A live Geoapify REST/MCP comparison completed 40 pairs using 24 public facilities across eight study areas. The interfaces agreed on 23 of 24 normalized geocoding lists and all recorded route and matrix costs. Point-placement error and source overlap limit interpretation. The public lab reproduces the synthetic comparisons in English, Swedish and Arabic.

**Keywords** — geographic information quality, geocoding, address validation, route matrix, uncertainty, MCP.

## 1. Introduction

A wrong pickup coordinate can produce a valid route to a wrong location. A driver's estimated travel time is useful only after the application has decided who can do the work. The research question is how to evaluate the layers between a structured address and a usable driver recommendation. We distinguish four stages: candidate retrieval, component evidence, agreement with reference coordinates, and operational eligibility.

A historical case motivated the study. On 8 November 2026, the author recorded four HTTP 200 forward requests for a reported Swedish pickup address. The requests returned 5, 5, 2 and 5 candidates respectively, with zero component matches to the intended street. Provider correspondence attributed it to incomplete street coverage and clarified that a full-match tag alone cannot verify the address. This was an author-recorded diagnostic and has not been independently replicated here. The address and correspondence are omitted.

## 2. Related work

Historical geocoding work distinguishes completeness, position and assignment to an administrative region. Parcel points, address points and street interpolation can agree on the textual address and place it differently. Recent research on noisy real-world inputs confirms the importance of accounting for missing responses and documentable reference lineage. Geospatial agent evaluations motivate recording the actual tool arguments, executed operation, and returned fields. Vehicle-routing studies motivate evaluating constraints and scheduling feasibility separately from point-to-point cost estimates. The [literature review](literature-review.md) links the source studies and states how each informed this design. The [Batch 2 review](batch-2-review.md) compares implementation patterns across all eleven program entries.

Liang and colleagues (2019) compared app-indicated ride-hailing points with observed pickups. Fielbaum and colleagues (2021) treated pickup selection as an operational decision constrained by walking, routes and matching. Both motivate distinguishing the identity of an address from the pickup point a vehicle can use.

## 3. Methods

The confidence-only rule uses the service score as its only acceptance condition. Component validation tests additional evidence for address identity. A score threshold and component agreement do not independently establish a correct pickup position.

### 3.1 Acceptance policies and synthetic fixtures

The confidence rule accepts a score at or above 0.95. The strict rule additionally requires matching address components, a building result and a valid coordinate. One fixture set enumerates 24 combinations of two component-match states, two building states and six confidence values. Its reference label is defined by component and building flags. The second fixture set defines 12 outcomes independently of the evaluated rule, including missing coordinates, intentionally displaced coordinates and a positive case below threshold. Both sets are authored and executable. Their confusion matrices describe fixture behavior.

### 3.2 Public reference and paired provider procedure

The expanded reference manifest preserves ten original Paris, Toronto and New York records and adds fourteen from Singapore, Casey, Cape Town, Buenos Aires and Gothenburg. Each row points to applicable data terms, published point data and a facility record. Postal code is omitted consistently on five records where the research source does not establish one. Address components are compared with Unicode normalization and case folding. Coordinate distances are Haversine distances to the published point. A small distance provides evidence of agreement with that reference, whose route-access semantics remain uncertain. [Reference data and terms](data/README.md).

The REST and MCP legs use matching structured fields, country filter, five candidates and English output. The transport runner alternates order and measures from request start through normalization. The frozen v2 plan has 24 geocoding pairs, eight drive-route pairs and eight matrix pairs. Each matrix has one target and one or two sources with the same WGS 84 points, metric units and free-flow traffic. The plan records valid geographic estimates, empty outputs, interface failures, missing fields and unattempted tasks. It excludes model inference, observed trip times and business-side dispatch. Discovery time is reported separately. Credits remain unknown without actual provider metering.

### 3.3 Statistical interpretation

For synthetic cases, report raw TP, FP, TN and FN and false accepts as a fraction of authored negative cases. The live analysis counts attempted and usable results, summarizes first-candidate distance and reports agreement at 25, 50 and 100 metres. Missing input and missing return fields have separate denominators. Report median and nearest-rank 90th percentile for paired latency, road distance and travel time differences in the direction MCP minus REST. Paired road summaries require a valid cost on both sides. A fixed non-probability pilot supports descriptive summaries. The next protocol should define country and urbanity strata, measured entrances or curb references, thresholds and clustered uncertainty before data collection. [Evaluation and survey protocol](evaluation-and-survey.md).

### 3.4 Feasibility study of failed-address recovery

The planned pilot targets 24 adults and balances AB and BA sequences across two fictional failed-address scenarios. A serves as a behavioral baseline for time to end the unresolved task and self-reported understanding of the failure. In B a participant can submit a provisional pickup point for manual review. The primary feasibility outcome is the proportion of recorded B trials that submit the predefined fictional access point before timeout. Incorrect selections, unresolved tasks and timeouts count in that denominator. Missing trials are reported separately.

The local collector saves both trials after confirmed final submission. A departure or connection loss without confirmed submission leaves a missing trial and its pair is excluded from paired calculations. A timeout counts if it appears in the stored response. Withdrawn responses are removed from analysis. Aggregate withdrawal counts remain in the participant flow report.

The 90-second clock starts when the participant chooses to begin after reading each task. A has a structural zero for successful pin recovery. Any B-minus-A recovery difference, participant-level resampling interval and exact McNemar result belong in sensitivity reporting. The study records time until submission or stopping, help use and five optional responses per task. The pin item is automatically not applicable in A. The local collector assigns a random 12-character hexadecimal session code and keeps consent and responses in separate tables. The separate withdrawal code supports removal during the retention period. Public reporting uses group aggregates. No human data has been collected. [Full analysis plan](survey-analysis-plan.md).

## 4. Results

At 0.95 confidence, complete synthetic results were:

| Dataset | Policy | TP | FP | TN | FN |
|---|---|---:|---:|---:|---:|
| 24-case truth table | Confidence only | 2 | 6 | 12 | 4 |
| 24-case truth table | Strict | 2 | 0 | 18 | 4 |
| 12 spatial fixtures | Confidence only | 4 | 6 | 1 | 1 |
| 12 spatial fixtures | Strict | 3 | 2 | 5 | 2 |

The strict policy's zero false accepts in the truth table follow from the labels. In the spatial fixtures it rejects one additional correct case while still accepting two cases with invalid locations under the fixture's independent reference. The latter coordinates were far from the reference even though their numbers were in valid ranges and their textual components agreed. [Policy pilot](pilot-study.md) · [Spatial pilot](spatial-pilot-results.md).

### Paired provider results

The live run completed 40 pairs across 80 comparison requests.

| Task | Pairs completed | Agreement on recorded outputs | Median MCP minus REST latency |
|---|---:|---|---:|
| Geocoding | 24/24 | 23/24 ordered lists | +90.8 ms |
| Routing | 8/8 | 8/8 route costs | +95.5 ms |
| Route matrix | 8/8 | 15/15 comparable cell costs | +58.4 ms |

On each interface, 14 of 24 first candidates matched all supplied address fields. The median first-candidate distance from the published reference point was 19.46 m for each interface. Mowbray Public Library was the sole divergent normalized list. REST returned two candidates and MCP returned three, with first-candidate distances of 30.92 m and 39.88 m respectively. The run did not identify a cause for the divergence. [Live results and evidence](live-parity-results.md).

### Usability rehearsal

The public browser rehearsal runs the two tasks, presents the questions in the selected language, resumes a draft in the same tab, and exports records marked synthetic. The analysis program verifies input structure, summarizes recovery and missing outcomes, and counts item categories with explicit denominators. The separate local collection path was exercised with synthetic input. [Survey analysis and reproduction](survey-analysis-plan.md).

## 5. Discussion

Component evidence can prevent accepting an unrelated address, while geographic provenance and spatial checks help explain remaining error. If a candidate cannot be verified, a user-selected pin can capture a proposed location for review. The pin's review status must accompany it into any operational system. In dispatch, the route matrix supplies estimated travel times after application eligibility checks. Null cells remain unknown and do not become zero-cost routes.

### Limitations

The 24 public locations form a small purposive urban and suburban sample with Latin-script addresses. France's BAN may overlap Geoapify's source data through OpenAddresses. The sources mix civic address and facility points with uncertain agreement at pickup entrances. These conditions limit generalization and absolute accuracy claims. One observed Mowbray discrepancy warrants inspection in a wider sample. Actual trips are needed to evaluate travel-time forecasts. The public questionnaire rehearses the instrument. A confirmable address with an ambiguous entrance and independently surveyed pickup points are directions for a later study.

## 6. Reproducibility and disclosures

The [research branch](https://github.com/MudherAhmad/car-care-geo/tree/research/geo-intelligence-v2) contains the fixtures, public manifest, test harness and analysis. The [original competition revision](https://github.com/MudherAhmad/car-care-geo/tree/4362f16a52070f6c9f8d1e646990daaa7f36875d) identifies the baseline. Geoapify supported the original project through the Open Geospatial Program Batch #2. The sponsor did not perform this evaluation. ChatGPT assisted with research, implementation and drafting under Mudher Ahmad's direction. This working paper has not undergone peer review.

## Selected references

Cayo and Talbot (2003) and Zandbergen (2009) inform the treatment of positional uncertainty. Solomon (1987) motivates separating scheduling feasibility from road costs. Bland and Altman (1986) motivate paired differences, while Beaton and colleagues (2000) inform the proposed translation checks.

Cayo, M. R., and Talbot, T. O. (2003). Positional error in automated geocoding of residential addresses. *International Journal of Health Geographics*, 2, 10. [DOI](https://doi.org/10.1186/1476-072X-2-10).

Zandbergen, P. A. (2009). Geocoding quality and implications for spatial analysis. *Geography Compass*, 3(2), 647-680. [DOI](https://doi.org/10.1111/j.1749-8198.2008.00205.x).

Solomon, M. M. (1987). Algorithms for the vehicle routing and scheduling problems with time window constraints. *Operations Research*, 35(2), 254-265. [DOI](https://doi.org/10.1287/opre.35.2.254).

Bland, J. M., and Altman, D. G. (1986). Statistical methods for assessing agreement between two methods of clinical measurement. *The Lancet*, 327(8476), 307-310. [DOI](https://doi.org/10.1016/S0140-6736%2886%2990837-8).

Beaton, D. E., Bombardier, C., Guillemin, F., and Ferraz, M. B. (2000). Guidelines for the process of cross-cultural adaptation of self-report measures. *Spine*, 25(24), 3186-3191. [DOI](https://doi.org/10.1097/00007632-200012150-00014).

Liang, Y., Gao, S., Li, M., Kang, Y., and Rao, J. (2019). Analyzing the gap between ride-hailing location and pick-up location with geographical contexts. *ACM SIGSPATIAL Workshop on Ride-hailing Algorithms, Applications, and Systems*. [DOI](https://doi.org/10.1145/3357140.3365493).

Fielbaum, A., Bai, X., and Alonso-Mora, J. (2021). On-demand ridesharing with optimized pick-up and drop-off walking locations. *Transportation Research Part C: Emerging Technologies*, 126, 103061. [DOI](https://doi.org/10.1016/j.trc.2021.103061).
