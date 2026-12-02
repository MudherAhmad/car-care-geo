# Literature review and measurement implications

Mudher Ahmad · 2026-12-02 · Narrative review

Scope includes classic work on geocoding error and vehicle scheduling, recent geocoding benchmark design, and the evaluation of geospatial tool use. The search used publication identifiers and title/keyword queries, then publisher records, project documentation and open manuscripts. Sources below have different geographies, labels, units and selection rules. Their results cannot be pooled into one accuracy estimate. Search coverage is English-heavy. Some historical material was read at abstract level.

## Positional uncertainty and selection bias

[Cayo and Talbot (2003)](https://doi.org/10.1186/1476-072X-2-10) compare automated residential geocoding against reference positions and motivate characterizing large errors as well as a central statistic. [Zandbergen (2008)](https://www.sciencedirect.com/science/article/pii/S0198971507000890) distinguishes address point, parcel and street interpolation methods. Position-type metadata belongs alongside any distance because those methods assign a coordinate to different physical objects. [Zandbergen (2009)](https://doi.org/10.1111/j.1749-8198.2008.00205.x) frames three distinct errors: missing geocodes, positional error and incorrect geographic assignment. An accept-only error distribution omits unresolved cases and can hide selection bias.

[Chow and colleagues](https://doi.org/10.1080/19475683.2015.1085437) compare eight geocoding solutions against GPS or digitized reference positions in Texas. The German study [Who Hits the Mark?](https://pubmed.ncbi.nlm.nih.gov/26154258/) stratifies results by address quality and settlement context. These designs make two choices relevant here: report geographic strata separately, and do not infer missing rural cases from large-city samples. Differences in parcel size and the source of the reference position also affect comparability.

[Gaere and von Wangenheim (2026)](https://doi.org/10.1145/3841645.3843362) study verbatim addresses and show why completeness and spatial error after a candidate is returned should be reported separately. Their [open manuscript](https://arxiv.org/abs/2609.01612) uses OpenAddresses or OpenStreetMap to aid reference verification. Shared lineage between a benchmark and a provider can make part of measured agreement dependent. Our structured-address pilot targets protocol parity on clean inputs. Testing incomplete, transliterated, native-script, duplicated or adversarially ambiguous strings requires a separate preregistered stratum.

## Tool-mediated geospatial reasoning

[Hasan et al. (2026), MapAgent](https://aclanthology.org/2026.findings-eacl.67/) uses hierarchical planning and dynamic tool integration for map questions. Its evaluation is about solving multi-step questions, while Car Care Geo's paired experiment calls tools deterministically so planner choices cannot explain REST/MCP differences. [GeoAnalystBench](https://doi.org/10.1111/tgis.70135) uses defined deliverables for geospatial tasks. [GISAgentBench](https://arxiv.org/abs/2608.01645), a preprint, measures task outputs and execution traces and allows tolerances for appropriate outputs. These studies motivate contract assertions, measured error, and explicit unknown or absent fields. A transport success, a plausible answer, and a result that can authorize action are distinct outcomes.

## Routing and action eligibility

[Solomon (1987)](https://doi.org/10.1287/opre.35.2.254) varies the extent, tightness and location of time windows when comparing routing heuristics. [Bräysy and Gendreau (2005)](https://doi.org/10.1287/trsc.1030.0056) describe route-construction and local-search methods for vehicle routing with time windows. Car Care Geo's point-to-point matrix solves a smaller problem. A benchmark comparing estimated times tests agreement under a chosen travel mode and traffic setting. Forecast validity requires observed trips, while assignment feasibility also requires constraints such as capacity, service time, and availability.

## Research design consequences

1. Report transport failure, empty results, undefined coordinates, missing normalized components, mismatches and distances separately.
2. Keep fixed cases paired across interfaces and report latency deltas only for completed pairs. Alternate call order and retain the actual order.
3. Identify parcel, branch, curb or entrance coordinates and audit shared provenance before treating a reference as independent.
4. For a larger study, sample by city and urbanity, language or script, and address corruption. Include eligible and ineligible outcomes, report an inconclusive category and cluster uncertainty by address or area.
5. For a separate usability study, use voluntary participants, counterbalance task order and measure incorrect confirmations separately from perceived confidence. The browser preview does not produce human-subject evidence.
