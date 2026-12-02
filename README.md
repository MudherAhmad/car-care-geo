# Car Care Geo

The research branch includes the [public lab](https://car-care-geo-research.vercel.app), working papers in [English](docs/research/working-paper.md), [Arabic](docs/research/working-paper.ar.md) and [Swedish](docs/research/working-paper.sv.md), and the [benchmark and reference materials](research-demo/README.md).

The geospatial capabilities in this reference implementation are powered by [Geoapify](https://www.geoapify.com/).

**Open geospatial reference implementation for intelligent vehicle-care mobility using Geoapify.**

Car Care Geo demonstrates a clean boundary between vehicle-care business logic and geospatial intelligence.

> **Geoapify solves the spatial problem. The Car Care platform remains the business authority.**

This repository is a public, sanitized reference implementation derived from the private Car Care Sverige production platform.

## Project creator and developer

**Mudher Ahmad is the sole developer and creator of Car Care Geo and the broader Car Care Sverige project.** The product concept, requirements and integration decisions are his. He selects and integrates the models, agents and services used in the platform.

Geoapify supports the geospatial implementation through geocoding, routing and Route Matrix. Product AI capabilities and development-tool assistance are separate roles, explained in [AI workflow](docs/ai-workflow.md).

## Competition Videos

1. [Video 1 — Geospatial Demo](https://www.youtube.com/watch?v=46q7W1USbkk)
2. [Video 2 — Technical Walkthrough](https://www.youtube.com/watch?v=dMACJ44r7fw)
3. [Video 3 — Car Care Sverige Platform Overview](https://www.youtube.com/watch?v=uyLwgvdnLgw)

These recorded presentations complement the runnable demo and documentation below.

## Why this project exists

Mobile vehicle care combines several different problems:

- structured pickup and return addresses
- address quality and ambiguity
- geographic coordinates
- route feasibility
- travel distance and duration
- booking and driver operations

These concerns should not all belong to the same system.

Car Care Geo isolates the geospatial layer so it can be tested, reviewed and reproduced independently.

## Public scope

The public repository demonstrates:

- structured Swedish address handling
- local address validation
- canonical address generation
- Geoapify geocoding
- strict geocoding-result validation
- coordinate validation
- pickup and return resolution
- same-address pickup/return handling
- Geoapify driving routing
- Geoapify Route Matrix comparison for eligible drivers
- deterministic Smart Dispatch ranking by driving ETA, then distance
- automated regression tests
- reproducible CI verification

The private production application, customer data, production credentials, booking records and proprietary business services are intentionally excluded.

## Architecture

```mermaid
flowchart LR
    A[Structured address input] --> B[Local validation]
    B --> C[Canonical address]
    C --> D[Geoapify Geocoding]
    D --> E[Match validation]
    E --> F[Pickup / return resolver]
    F --> G[Geoapify Routing]
    G --> H[Distance + duration + route]

    I[Application-approved driver candidates] --> J[Geoapify Route Matrix]
    E --> J
    J --> K[ETA + distance ranking]
    K --> L[Recommendation only]
```

## Authority boundary

```mermaid
flowchart TB
    BUSINESS[Car Care business authority]
    GEO[Geoapify spatial intelligence]

    BUSINESS -->|valid spatial request| GEO
    GEO -->|coordinates, distance, duration, route| BUSINESS

    BUSINESS --> CARE[Smart Care]
    BUSINESS --> TIME[Smart Time]
    BUSINESS --> CAPACITY[Smart Capacity]
    BUSINESS --> MEMBERSHIP[Smart Membership]
    BUSINESS --> BOOKING[Booking / assignment lifecycle]
```

The business layer decides what is allowed, required or assigned.

Geoapify determines spatial facts such as location, distance, duration and route.

Geoapify does not own booking, payment, membership, workshop-capacity or driver-assignment authority.

## Geoapify usage

### Geocoding

Structured address fields are normalized into a canonical query before geocoding.

Returned Geoapify candidates are validated before coordinates are accepted. This avoids silently treating an unrelated result as a valid customer location.

### Routing

Validated coordinates are used to resolve driving routes between pickup, service and return locations.

The routing layer provides spatial facts that higher-level systems can consume without transferring business authority to the geospatial provider.

### Route Matrix and Smart Dispatch

The public Smart Dispatch reference accepts only driver candidates that have already passed application-owned eligibility checks.

Geoapify Route Matrix compares those candidates against the pickup location using road distance and driving ETA.

Usable candidates are ranked deterministically:

1. lowest driving ETA
2. lowest driving distance when ETA is equal
3. stable driver identifier as a final deterministic tie-breaker

An unreachable matrix cell remains unavailable spatial evidence. The implementation does not invent a route.

The result is a recommendation only. Geoapify does not decide driver availability, booking conflicts, permissions or final assignment.

## Smart Dispatch demonstration

The screenshot below shows the sanitized Smart Dispatch flow used in the Car Care platform. Geoapify Route Matrix provides spatial evidence such as route ETA and distance for an available driver, while the final assignment remains an explicit Car Care application action.

![Smart Dispatch recommendation using Geoapify Route Matrix](docs/images/smart-dispatch-recommendation-demo.png)

*Sanitized demonstration data: Geoapify ranks an available driver by ETA and distance; Car Care retains final assignment authority.*

## Production context

The private Car Care Sverige platform contains a broader mobility architecture including:

- Smart Care
- Smart Time
- Smart Capacity
- Smart Membership
- booking lifecycle
- driver dispatch
- live driver tracking
- route-corridor and deviation handling

This repository exposes only the sanitized geospatial reference boundary required to reproduce and understand the Geoapify integration.

## Repository structure

```text
car-care-geo/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── ai-workflow.md
│   ├── architecture.md
│   ├── geoapify-feedback.md
│   ├── mcp-setup.md
│   ├── images/
│   │   └── smart-dispatch-recommendation-demo.png
│   └── tutorial.md
├── src/
│   ├── address/
│   ├── demo/
│   ├── geocoding/
│   └── routing/
├── tests/
├── .env.example
├── LICENSE
├── package.json
├── package-lock.json
├── tsconfig.json
└── vitest.config.ts
```

## Requirements

- Node.js `^22.12.0`, `^24.0.0`, or `>=26.0.0`
- npm
- a Geoapify API key for live Geoapify integration work

The automated tests and TypeScript build do not require production credentials.

## Setup

Clone the repository:

```bash
git clone https://github.com/MudherAhmad/car-care-geo.git
cd car-care-geo
```

Install the locked dependency graph:

```bash
npm ci
```

Create a local environment file:

```bash
cp .env.example .env
```

Add your own Geoapify API key:

```text
GEOAPIFY_API_KEY=your_own_geoapify_key
```

Never commit `.env`.

## Live Geoapify demo

This repository includes a live competition walkthrough using Geoapify.

It demonstrates structured Swedish address validation, Geoapify Geocoding, pickup/return reuse, Geoapify Routing, Geoapify Route Matrix, deterministic Smart Dispatch ranking, and a spatial recommendation without performing driver assignment.

Load your API key from `.env`, then run:

```bash
set -a
. ./.env
set +a
npm run demo:live
```

The demo uses public or synthetic locations only. No production customer, booking or driver data is used.

Geoapify provides the spatial evidence. Car Care remains the business authority.

## Verify the project

Run the automated tests:

```bash
npm test
```

Expected reference result:

```text
Test Files  7 passed (7)
Tests       16 passed (16)
```

Build the TypeScript project:

```bash
npm run build
```

Run the dependency audit:

```bash
npm audit --audit-level=moderate
```

Complete reproducibility check:

```bash
npm ci
npm test
npm run build
npm audit --audit-level=moderate
```

## Continuous integration

Every push and pull request to `main` is verified with GitHub Actions.

The matrix currently verifies:

- Node.js 22.x
- Node.js 24.x
- Ubuntu 24.04

The workflow runs:

1. `npm ci`
2. `npm test`
3. `npm run build`
4. `npm audit --audit-level=moderate`

Third-party GitHub Actions are pinned to exact commit SHAs for better supply-chain reproducibility.

## Testing strategy

The public tests cover:

- Swedish address behavior
- strict Geoapify matching
- pickup/return resolution
- Geoapify routing behavior
- booking-route resolution
- Geoapify Route Matrix request and response validation
- deterministic Smart Dispatch driver ranking by ETA and distance

Vitest is configured to execute source tests only. Compiled tests under `dist/` are excluded to prevent duplicate execution after a build.

## Security and privacy

The repository must never contain:

- production API keys
- production credentials
- real customer information
- private production source code
- production database data
- private-key material

`.env` is ignored by Git.

Release verification includes an automated scan of tracked files and Git history for likely Geoapify credential patterns without printing candidate secrets.

## AI boundary

Agent-facing explanations do not authorize booking, payment, membership, capacity or driver-assignment changes. Development assistance, representative prompts and review checks are documented in [AI workflow](docs/ai-workflow.md).

## Known limitations

- This repository is a sanitized reference implementation, not the complete private Car Care production platform.
- Live Geoapify requests require your own API key; automated CI does not consume live Geoapify quota.
- Automated tests use controlled provider responses so routing and Route Matrix behavior remain deterministic and reproducible.
- Smart Dispatch Route Matrix ranking starts only after the surrounding application has determined driver eligibility.
- The result of spatial ranking is a recommendation only; final driver assignment remains application-owned.
- MCP examples are agent-side demonstrations. Production Smart Dispatch uses the direct Geoapify Route Matrix API for deterministic ranking.
- Production customer data, credentials, private services and proprietary source code are intentionally excluded.

## Documentation

Additional documentation lives under `docs/`:

- `docs/architecture.md` — detailed architecture
- `docs/tutorial.md` — public walkthrough
- `docs/ai-workflow.md` — AI workflow and prompt documentation
- `docs/mcp-setup.md` — Geoapify MCP setup, verification prompts and safety boundaries
- `docs/geoapify-feedback.md` — Geoapify integration feedback and lessons learned

These are expanded separately from the main README.

## Reproducibility

The repository uses:

- committed `package-lock.json`
- deterministic `npm ci`
- explicit Node.js compatibility
- isolated Vitest configuration
- pinned GitHub Actions
- fixed Ubuntu CI runner
- automated test, build and audit gates

A fresh public clone can be validated without access to the private production repository.

## License

MIT License.

See `LICENSE` for the complete license text.

Copyright (c) 2026 Mudher Ahmad.
