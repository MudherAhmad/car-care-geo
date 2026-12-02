# Address acceptance policy pilot
Mudher Ahmad — Car Care Geo. AI-assisted research draft, 2026-12-02.

## Scope
A synthetic exhaustive 24-case truth table, not a live provider benchmark. Cases cross component agreement (true/false), building-level result (true/false), and confidence (0, .19, .2, .7, .95, 1). The constructed reference label is component agreement AND building level; it is not independent geographic truth.

## Reproduction
```python
from itertools import product
rows = list(product([True,False],[0,.19,.2,.7,.95,1],[True,False]))
for name in ['confidence_only','strict']:
    counts = dict(TP=0,FP=0,TN=0,FN=0)
    for match, confidence, building in rows:
        truth = match and building
        accept = confidence >= .95 and (name == 'confidence_only' or truth)
        counts[('T' if accept == truth else 'F') + ('P' if accept else 'N')] += 1
    print(name, counts)
```
Observed in a local Python execution: confidence-only TP=2 FP=6 TN=12 FN=4; strict TP=2 FP=0 TN=18 FN=4. The zero strict false accepts follow by construction from the oracle definition; this is a logical policy check, not empirical evidence of geographic accuracy or a measurement of existing Car Care code. Manual recovery was not tested.

## Literature (abstract-level review)
- Zandbergen, A comparison of address point, parcel and street geocoding techniques: https://www.sciencedirect.com/science/article/pii/S0198971507000890 — evaluate completeness, accuracy and repeatability separately.
- Geographic disparity of positional errors and matching rate of residential addresses among geocoding solutions: https://doi.org/10.1080/19475683.2015.1085437 — 1,100 Texas addresses, eight solutions, reference GPS/manual digitization.
- Who Hits the Mark? https://pubmed.ncbi.nlm.nih.gov/26154258/ — German geocoding comparison; stratify by urbanity and address quality.
- GeoAnalystBench: https://doi.org/10.1111/tgis.70135 — 50 expert-validated tasks and explicit deliverables.
- GeoAgentBench: https://doi.org/10.1080/10095020.2026.2736957 — evaluate runtime parameter and output fidelity; published version has 133 tools and 57 tasks.
- GISAgentBench: https://arxiv.org/abs/2608.01645 — preprint, independent reference outputs.
- GeoNatureAgent: https://arxiv.org/abs/2606.12821 — preprint, report task success and cost separately.
- Bräysy and Gendreau: https://doi.org/10.1287/trsc.1030.0056 — routing under time and capacity constraints.
- Schneider: https://doi.org/10.1016/j.ejor.2015.09.015 — driver-specific travel/service times.

## Next experimental gate
Use independently labelled public address references with documented licences, stratify region and urbanity, preregister inclusion rules, compare actual baseline code and proposed policies, record abstention and positional errors, test manual-pin review independently, report confidence intervals and API costs. No international generalization is justified by this pilot. No conference submission or peer review has occurred.
