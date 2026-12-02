# Reliable Geospatial Intelligence for AI-Assisted Mobility

Research protocol — 2 December 2026

Project creator: Mudher Ahmad. Working draft; not peer reviewed. AI-assisted drafting and implementation must be disclosed in the final publication as appropriate.

## Motivation
Geoapify's Batch #2 feedback identified browser accessibility and external tutorial publication as improvement opportunities, while recognizing the technical integration. A November 8 direct geocoding experiment returned no matching candidate in four query variants (5, 5, 2, 5 results). Geoapify subsequently confirmed missing street data. This is a single case, not a coverage estimate.

## Research questions
1. How do strict component checks and confidence thresholds affect false acceptance and abstention?
2. Can a customer-confirmed map pin recover unresolved addresses without representing them as verified?
3. How do REST and MCP workflows differ in tool provenance, latency, cost and task completion?

## Method
Freeze the approved baseline commit 4362f16a52070f6c9f8d1e646990daaa7f36875d. Build a browser demo with synthetic fixtures and separately labelled live mode. Compare baseline and recovery policy on identical cases, with independent reference coordinates and address components. Stratify by country, urban/rural context, missing data and ambiguity. Report sample sizes, provenance, uncertainty, failures, latency and credit consumption. Do not treat provider agreement as geographic ground truth. Manual pins remain unverified until reviewed; never dispatch automatically from an unresolved address.

## Literature and competitor review
Review all eleven Batch #2 projects using a common rubric, including reproducibility, UI, API/MCP integration, evidence and limitations. Search international scholarly and open-source literature using documented queries and inclusion criteria. Record geography, DOI or stable URL, license, method, findings and applicability. Do not claim exhaustive global coverage. Preserve attribution for reused code.

## Release gates
1. Offline demo and deterministic tests.
2. Hosted demo with server-side key, quota limits and no customer data.
3. Live evaluation with recorded evidence and independent ground truth.
4. Author review, disclosure and publication-ready manuscript; external article and archival DOI only after actual publication.

No new experimental results are claimed in this protocol. The original competition submission remains unchanged.
