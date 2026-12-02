# Car Care Geo Research Lab

**Mudher Ahmad, creator and developer.** [Open the public lab](https://car-care-geo-research.vercel.app).

The browser lab renders an interactive policy comparison with two synthetic datasets, an accessible confusion table and JSON export. The English, Swedish and Arabic questionnaire preview leaves answers in page memory. It does not collect responses or contact Geoapify.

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

Using a dedicated research Geoapify key in `GEOAPIFY_API_KEY`, run:

```sh
node scripts/research-parity.mjs docs/research/data/public-facilities-v1.json parity.json
```

The runner accepts up to twelve public reference rows, never overwrites an output, and stops on quota or authorization rejection. For the committed ten-case dataset it plans ten paired geocodes, three paired routes and three paired matrices. A CI push whose last commit contains `[geo-live]` requests this single bounded pilot using the repository's `GEOAPIFY_RESEARCH_KEY` secret. Ordinary research branch pushes run only offline verification. Keep provider keys out of browser configuration, commits and logs.

## Research materials

- [Research paper](../docs/research/working-paper.md)
- [Literature review](../docs/research/literature-review.md)
- [Geoapify Batch 2 review](../docs/research/batch-2-review.md)
- [International data sources and terms](../docs/research/data/README.md)
- [Evaluation and questionnaire protocol](../docs/research/evaluation-and-survey.md)
- [Article, archival deposit, conference and CV materials](../docs/research/dissemination.md)

The public deployment is scoped to the standalone `car-care-geo-research` project. The competition revision is pinned at `4362f16a52070f6c9f8d1e646990daaa7f36875d`. Hosted behavior is verified independently of the project state reported by Vercel.

## Verification

See [verification record](../docs/research/verification.md) for the deployed revision, browser checks, CI runs and outstanding integration status.
