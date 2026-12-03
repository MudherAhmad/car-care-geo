# Geoapify REST/MCP comparison results

Mudher Ahmad · 3 December 2026

The local research run completed all 40 pairs using the frozen 24-facility reference sample from eight study areas. It made 80 comparison requests after successful MCP initialization and tool discovery with protocol version 2025-06-18. The runner was the one at research commit `56842a8`. The timing window was approximately 06:31:57 to 06:33:42 UTC. The [reference manifest and provenance](data/README.md) identify the public inputs and the point types.

| Task | REST and MCP pairs completed | Equality on the normalized outputs | Paired latency difference in milliseconds, MCP minus REST, median / P90 |
|---|---:|---|---:|
| Structured geocoding | 24/24 | 23 ordered candidate lists matched | +90.8 / +1,057.6 |
| Driving routes | 8/8 | All 8 usable route estimates matched in distance and time | +95.5 / +458.4 |
| Driving matrices | 8/8 | All 15 usable cells matched in distance and time | +58.4 / +329.2 |

Both interfaces returned a first geocoding candidate for all 24 records. On each interface, 14 first candidates matched every supplied address component, 14 fell within 25 m of the publisher's reference point, 21 within 50 m, and 23 within 100 m. The median distance was 19.46 m and the nearest-rank 90th percentile was 50.78 m. Postcodes were supplied for 19 records. One first candidate on each interface omitted the street field.

The different candidate list was for Mowbray Public Library, Cape Town (`za-60`). REST returned two candidates and MCP returned three. First-candidate distances from the published reference point were 30.92 m and 39.88 m respectively. Equality here applies to the recorded summaries, which include reference distance, component-match flags, confidence and result type. The runner records estimated route and matrix costs. Absolute pickup location accuracy, observed travel-time accuracy and billing were outside this run's measurements. Latency reflects one local sequential run with alternating request order and describes this execution environment. The planned requests represented 94 estimated base credits under the documented rules. Actual metered credits were unavailable. [Geoapify MCP pricing](https://apidocs.geoapify.com/docs/mcp/#pricing).

## Reproducible evidence

| File | SHA-256 |
|---|---|
| [Normalized per-pair observations](data/live/parity-20261203.json) | `816665e5ea9693cfeea243eac66816294a213043f35c18027370bcdbfc1e0806` |
| [Aggregate and area summary](data/live/parity-summary-20261203.json) | `38fcc00459eae7393ec8ed653009c0fc730934c7a7e0cbc16653e0029eeee8a4` |

From the repository root, recompute the summary locally:

```sh
node scripts/research-summary.mjs docs/research/data/live/parity-20261203.json research-demo/public-facilities-v2.json
```

Provider attribution to [Geoapify](https://www.geoapify.com/) and [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The public comparison uses only the reference facilities. The evidence package contains the normalized observations and summaries.
