# Car Care Geo research overview

Mudher Ahmad · 2 December 2026

[العربية](overview.ar.md) · [Svenska](overview.sv.md)

The study asks whether a geocoded address can be trusted as pickup evidence and how Geoapify's REST and MCP interfaces expose that evidence. The open reference implementation covers address verification and route estimates for eligible drivers. Booking and assignment decisions belong to the application. [Original program entry](https://www.geoapify.com/open-geospatial-program-batch-2-ai-geospatial-projects-openapi-mcp/).

## What is reproducible today

- The working paper documents two executable datasets, 24 truth-table combinations and 12 authored coordinate cases. At the 95% threshold, the strict rule falsely accepted 2 of 7 negative coordinate cases, compared with 6 of 7 under confidence alone.
- The reference manifest contains 24 public locations across Paris, Toronto, New York, Singapore, Casey, Cape Town, Buenos Aires and Gothenburg. It records publisher data and terms, and the five unavailable visit postcodes are excluded from postcode comparisons.
- The paired protocol calls geocoding, routing and route matrices with equivalent input on both interfaces. It reports empty results, missing fields, failed requests and unattempted cases separately. No live comparison observations are available from the documented credential-blocked run.
- The [study rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) runs two fictional tasks, asks five usability questions per task and exports a local synthetic file for the statistical analysis. No participant responses have been collected.

## Reproduce and inspect

[Open the lab in English](https://car-care-geo-research.vercel.app/?lang=en) · [Working paper](working-paper.md) · [Reference data and terms](data/README.md) · [Batch 2 review](batch-2-review.md) · [Literature review](literature-review.md) · [Survey and analysis](survey-analysis-plan.md) · [Verification](verification.md) · [Publication and CV](dissemination.md).
