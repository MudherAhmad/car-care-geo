# Reliable Geospatial Intelligence for AI-Assisted Mobility
## A case study in address validation and safe dispatch
**Mudher Ahmad — Car Care Geo / Car Care Sverige**  
2 December 2026 | Working paper draft v0.1 | Not peer reviewed

### Abstract
This applied case study examines the distinction between successful geocoding requests and operationally valid pickup locations. The Car Care Geo reference implementation separates spatial evidence from booking and driver assignment authority. In a historical November 8, 2026 experiment, four forward-geocoding query variants returned HTTP 200 but no candidate matching a reported Swedish pickup address. The provider subsequently attributed the case to missing street data. We describe a proposed human-confirmed recovery workflow and an evaluation protocol for future comparative experiments. No new benchmark performance is claimed.

### Related work
Zandbergen (2009), Geocoding Quality and Implications for Spatial Analysis, https://doi.org/10.1111/j.1749-8198.2008.00205.x, distinguishes completeness, positional error and geographic assignment. Chow et al. (2016), https://doi.org/10.1080/19475683.2015.1085437, compares eight geocoding solutions against independent reference positions in Texas and motivates geographic stratification. The German comparison indexed at https://pubmed.ncbi.nlm.nih.gov/26154258/ motivates evaluating urbanity and address quality separately. These historical provider comparisons are not measurements of current Geoapify performance.
GeoAnalystBench (2025), https://doi.org/10.1111/tgis.70135, motivates expert-defined deliverables. GeoAgentBench (2026), https://doi.org/10.1080/10095020.2026.2736957, motivates checking executed tool arguments and runtime outcomes. MapAgent (Hasan et al., 2026), https://doi.org/10.18653/v1/2026.findings-eacl.67, motivates separating planning and specialized execution. GISAgentBench (Pothuri et al., 2026 preprint), https://arxiv.org/abs/2608.01645, motivates independent deterministic ground truth. GeoNatureAgent (2026 preprint), https://arxiv.org/abs/2606.12821, illustrates evaluating cost and task completion separately. This is an initial narrative review of abstracts and source descriptions, not a systematic review or exhaustive worldwide survey.

### Historical case and limitations
The four recorded requests yielded 5, 5, 2 and 5 candidates respectively; zero matching candidates. Some building-level fallbacks had full_match and zero confidence. Provider correspondence clarified that match_type is not a guarantee of matching components. The historical case is author-reported and provider-confirmed, not independently replicated in this study. No customer identifiers, raw credentials or private correspondence are published here.
Baseline: https://github.com/MudherAhmad/car-care-geo/tree/4362f16a52070f6c9f8d1e646990daaa7f36875d

### Proposed method
Compare strict validation, confidence-only validation and manual-pin recovery on identical independently labelled public or synthetic cases. Preserve original address, coordinates, source, confidence and review status separately. An unresolved pin is not a verified address and cannot authorize automatic dispatch. Evaluate false acceptance, correct acceptance, abstention, positional error, review burden, latency and credit consumption. Compare MCP and REST using identical task definitions and record field-level provenance. Distinguish synthetic fixtures from live observations.
No comparative results are available yet. The future benchmark requires documented reference-data licenses and sampling, independent ground truth, reproducible scripts and uncertainty reporting.

### Dissemination
A hosted browser demo and a public tutorial are planned following organizer feedback. An archival release and conference submission require completed evidence, author review and compliance with venue policies. This public draft is not a conference submission or an accepted publication.

### Disclosure
The project received EUR 300 sponsorship from Geoapify's Open Geospatial Program Batch #2. The sponsor did not conduct this proposed comparative evaluation. ChatGPT assisted drafting this working paper. The author must review and verify the manuscript before formal submission.
