# Car Care Geo Research Lab

**Mudher Ahmad, creator and developer.** [Open the public lab](https://car-care-geo-research.vercel.app).

The browser lab renders an interactive policy comparison with two synthetic datasets, an accessible confusion table, normalized rates and JSON export. It also displays the frozen 24-location reference manifest. The English, Swedish and Arabic questionnaire preview leaves answers in page memory. The [study rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) runs two fictional tasks and exports synthetic records locally.

## Reproduce from the repository root

```sh
npm ci
npm test
npm run build
npm run check:secrets
node --test scripts/research-check.test.mjs
node scripts/research-policy-benchmark.mjs
node scripts/research-spatial-benchmark.mjs
```

Serve the `research-demo` directory with a static web server and open its root. Browser modules require HTTP rather than opening the HTML through the file protocol.

Complete the fictional tasks, download the synthetic file, and generate aggregate output:

```sh
node scripts/research-survey.mjs car-care-geo-survey-synthetic.json
```

See the [study schema and analysis rules](../docs/research/survey-analysis-plan.md) for missing responses, paired comparisons and the steps for a future participant pilot.

The [facilitator guide](../docs/research/participant-guide.md) describes the separate loopback-only SQLite collector, the consent configuration, private export and withdrawal. Public Vercel deployments serve the rehearsal modules and have no submission endpoint.

Inspect the planned requests and baseline credit estimate without a credential or network access:

```sh
node scripts/research-parity.mjs --plan research-demo/public-facilities-v2.json
```

Using a dedicated research Geoapify key in `GEOAPIFY_RESEARCH_KEY`, run:

```sh
node scripts/research-parity.mjs research-demo/public-facilities-v2.json parity.json
node scripts/research-summary.mjs parity.json research-demo/public-facilities-v2.json
```

The runner accepts up to 24 public reference rows, reserves a new result path before making requests, and stops on quota or authorization rejection. The v2 plan has 24 paired geocodes, eight paired routes and eight paired matrices, for 80 comparison requests plus MCP discovery. The 15 matrix cells per interface yield an estimated total of 94 base credits. Observed credits depend on Geoapify metering and any distance surcharges. [Geoapify MCP pricing](https://apidocs.geoapify.com/docs/mcp/#pricing) · [Matrix pricing](https://apidocs.geoapify.com/docs/routing/route-matrix/#pricing).

A CI push whose last commit contains `[geo-live-v2]` requests this bounded pilot using the repository's `GEOAPIFY_RESEARCH_KEY` secret. Ordinary research branch pushes run offline verification and archive the request plan. The summarizer checks the manifest hash and reconstructs planned tasks that were not attempted. It keeps empty results, missing fields, and unusable road estimates visible. Keep provider keys out of browser configuration, commits and logs.

## Research materials

- Working paper in [English](../docs/research/working-paper.md), [Swedish](../docs/research/working-paper.sv.md) and [Arabic](../docs/research/working-paper.ar.md)
- Research overview in [English](../docs/research/overview.en.md), [Swedish](../docs/research/overview.sv.md) and [Arabic](../docs/research/overview.ar.md)
- [Literature review](../docs/research/literature-review.md)
- [Geoapify Batch 2 review](../docs/research/batch-2-review.md)
- [International data sources and terms](../docs/research/data/README.md)
- [Evaluation and questionnaire protocol](../docs/research/evaluation-and-survey.md)
- [Article, archival deposit, conference and CV materials](../docs/research/dissemination.md)

The public deployment is scoped to the standalone `car-care-geo-research` project. The competition revision is pinned at `4362f16a52070f6c9f8d1e646990daaa7f36875d`. Hosted behavior is verified independently of the project state reported by Vercel.

## Verification

See [verification record](../docs/research/verification.md) for the deployed revision, browser checks, CI runs and outstanding integration status.
