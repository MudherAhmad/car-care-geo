---
title: "HTTP 200 is a poor test for a pickup address"
description: "A reproducible, multilingual lab for inspecting geocoding decisions and comparing Geoapify REST and MCP."
tags: gis, geocoding, mcp, opensource
published: false
---

# HTTP 200 is a poor test for a pickup address

By Mudher Ahmad, creator and developer of Car Care Geo.

ChatGPT drafted this article from the project materials and verified test evidence.

[العربية](technical-article.ar.md) · [Svenska](technical-article.sv.md)

A vehicle-care dispatcher needs both a usable address and an eligible driver. A geocoder can return HTTP 200 and a list of candidates while the intended pickup address is absent. If the application automatically takes the first coordinate, the route and ETA can be perfectly consistent with a different location.

Car Care Geo started as a sanitized reference implementation for Geoapify's Open Geospatial Program Batch #2. It builds a structured address, checks the returned components, and consumes route and matrix estimates. Application-owned availability, capacity and authorization determine which drivers enter the comparison and whether anyone is assigned.

## Test what can go wrong

The [Research Lab](https://car-care-geo-research.vercel.app) opens without an API account. Switch between English, Swedish and Arabic, pick the coordinate fixtures and leave the confidence threshold at 95%. The confidence-only policy accepts six of seven authored negative cases. The strict policy accepts two. Both of those wrong accepts have plausible address components and deliberately displaced coordinates. The fixture set deliberately contains edge cases and cannot tell us their prevalence in the world.

The other dataset is a 24-case truth table. There, component agreement and building classification define the target, so the strict rule has no false accepts by construction. If you evaluate a rule against labels derived from the same rule, a perfect score can be a tautology. The two datasets give different answers precisely because they ask different questions.

## Compare the same task twice

Use structured fields for both REST Geocoding and MCP's structured-address tool. Keep country filter, language and candidate limit aligned. For routing and one-target matrices, use the same public inputs, travel mode, distance units and traffic setting. Alternate execution order to make fixed first-call effects easier to spot. Count missing components and failed calls explicitly before comparing distance and latency.

The [reference manifest](https://github.com/MudherAhmad/car-care-geo/tree/research/geo-intelligence-v2/docs/research/data) contains 24 public facilities across eight study areas. Its notes identify terms, parcel or facility point semantics and cases with no verified postcode. A small distance to a reference is useful evidence of agreement. A site may have several entrances, and two systems may share an upstream data source. The live comparison is prepared and has yet to produce provider observations.

## Make the policy visible

Keep the original address, candidate source, component evaluation and coordinate separate. If the selected pin still requires review, carry that state to the dispatcher. The matrix can rank already eligible drivers by road travel time, then distance, while an unavailable matrix cell stays unavailable.

Reproduce the two offline studies from the [research branch](https://github.com/MudherAhmad/car-care-geo/tree/research/geo-intelligence-v2).

```sh
npm ci
npm test
node scripts/research-policy-benchmark.mjs
node scripts/research-spatial-benchmark.mjs
```

Geoapify provided sponsorship through its Open Geospatial Program. The public lab uses synthetic policy data, and its questionnaire preview collects no answers. The repository links the protocol, reference data and research evidence.
