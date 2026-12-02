# Verification record

Date: 2026-12-02. Scope: the public research branch and dedicated Vercel project.

| Check | Observed outcome |
|---|---|
| Competition ref | Remote `main` resolved to `4362f16a52070f6c9f8d1e646990daaa7f36875d` after the research pushes. The public research deployment is a distinct Vercel project. |
| Application regression | 16 existing tests across seven Vitest files passed. TypeScript build and tracked/history key checks passed. |
| Research checks | Three tests passed locally and in GitHub Actions: two synthetic counts and locale markup consistency, matched REST/MCP request contracts and response parsing, and fail-stop on authorization failure. The first CI attempt exposed a test initialization ordering error, fixed in `a63f517`. |
| Anonymous hosting | `https://car-care-geo-research.vercel.app/` returned the new interface and its CSS and three JavaScript modules with HTTP 200 without an access token. Chrome displayed the English, Arabic and Swedish controls and updated the selected fixture. A demo questionnaire selection worked in the browser. The preview collected no responses. |
| Provider comparison | [GitHub Actions run 46899143789](https://github.com/MudherAhmad/car-care-geo/actions/runs/46899143789) passed offline checks. The live step saw an empty `GEOAPIFY_API_KEY` and exited before any Geoapify request. The authenticated GitHub API also reported no matching repository-level secret and no repository environment. No live result, distance, latency or credit is available from this run. |
| Automatic hosting | Vercel's Git create/reuse operation returned HTTP 409 for the existing project. Its dashboard sign-in required a second factor. The verified public release was deployed explicitly to the research project. |
| Publication | DEV and Medium required author authentication. Zenodo requested a new OAuth grant. The technical article, archive metadata, conference abstract and CV entry are staged as repository drafts. No external publication, DOI or acceptance is recorded. |

Reference manifest SHA-256: `FC9070F823F0C18C5E6ABB6196F32873A39C89F3C0B22D066654B6C24FC6CFAE`. See [source snapshot hashes and terms](data/README.md).

Public Vercel deployment: `dpl_4KRDokGaR6cQuGg1fPj7c7ZDzV2F` (READY). Static source: `e276d048d2ebb18de7a4623fe7bedfe72d727b43`.
