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

## Expanded reference release

| Check | Observed outcome |
|---|---|
| Static source | `529f89a11f31488728886b3cca0cd10e6b218d86`. [GitHub Actions run 46906055202](https://github.com/MudherAhmad/car-care-geo/actions/runs/46906055202) passed the offline workflow. Local verification passed 16 application tests, five research checks, the TypeScript build and tracked/history key checks. |
| Reference data | The reproducible v2 manifest contains 24 public facilities across eight study areas. Five missing postcodes use explicit null values. The [source register](data/README.md) records publisher files, SHA-256 values, source terms, coordinate methods and exclusions. Period and location coverage are purposive. |
| Anonymous research hosting | Vercel deployment `dpl_Fr5Y3fbG3z8UDtYDyg3MLBC5QjrV` reached READY and the [research alias](https://car-care-geo-research.vercel.app/) resolved to it. Direct unauthenticated requests returned 200 and byte-for-byte matches for the HTML, CSS, three JavaScript modules and v2 JSON. Each of the three locale URLs returned the same verified HTML. |
| Browser checks | Chrome displayed localized reference sections and paper links in Arabic, Swedish and English on the public alias. Local Chrome also exercised the public-reference region selector and downloaded the synthetic analysis JSON. The questionnaire is a local preview with no collected responses. |
| Live protocol | The expanded protocol defines 24 geocoding, eight routing and eight route-matrix pairs. Authenticated GitHub metadata showed neither expected Geoapify repository secret and listed no repository environments. The Geoapify project dashboard required sign-in. No paired live result or credit usage was measured. |
| Science communication | The [GIScience 2027 demo material](conference-demo.md) includes a verified two-page PDF with two figures. The organizer's demo submission link was pending. External article publication and DOI registration still depend on authenticated author access. |

Reference manifest v2 SHA-256: `10FE8B300BC4344995BA312B38E5FD4E234E809C682187BD48264BFEE80F4176`.

## Study rehearsal and analysis

| Check | Observed outcome |
|---|---|
| Code and CI | `c51a1efa7adb66f6015ecbfb0af0848fd761cbf7` passed [GitHub Actions 46919736898](https://github.com/MudherAhmad/car-care-geo/actions/runs/46919736898). The suite has 16 application tests and eight research checks. TypeScript build and tracked/history key checks passed. |
| Rehearsal flow | A local browser displayed the Arabic setup and loaded every required module. The computer interaction stopped before a complete native run. A separate local simulated DOM exercise completed AB in English and BA in Swedish and Arabic, selected correct and incorrect pins, answered or skipped items, verified JSON download content, ran the aggregate report and confirmed zero requests from the rehearsal modules. All test inputs were synthetic. |
| Public study hosting | Vercel deployment `dpl_DnVuwFanrmW12jEMEEUvcKZi2UXo` reached READY and took over the public research alias. Anonymous HTTPS returned 200 and exact Git source hashes for all ten deployed files, including the [English](https://car-care-geo-research.vercel.app/study.html?lang=en), [Swedish](https://car-care-geo-research.vercel.app/study.html?lang=sv) and [Arabic](https://car-care-geo-research.vercel.app/study.html?lang=ar) entry URLs. JavaScript modules were served with a JavaScript content type. |
| Reference follow-up | Independent sources corroborated a visit postcode for one previously omitted Gothenburg record and pointed to a candidate for another. Buenos Aires municipal sources corroborated three civic addresses. The [supplementary audit](data/postcode-audit.md) records evidence and unresolved fields. The v2 comparison inputs and checksum remain fixed. |
| Live and external access | Authenticated GitHub metadata showed zero repository secrets, variables and environments. The separate Vercel research project listed no environment variables and no connected Git repository. The public GIScience call continued to list its demo submission URL as TBA. |

## Bounded live comparison attempt and research release

The [marked GitHub Actions run 46926436309](https://github.com/MudherAhmad/car-care-geo/actions/runs/46926436309/job/143622450914) verified the frozen reference manifest and passed 16 application tests, nine research checks, the TypeScript build and tracked/history key checks. The provider step reported that the repository Actions secret `GEOAPIFY_RESEARCH_KEY` was unavailable and exited before any Geoapify request. The summary step was skipped. The verified [CI artifact](https://github.com/MudherAhmad/car-care-geo/actions/runs/46926436309/artifacts/15629634211) contains the offline policy report, spatial report and comparison plan.

The credential-free plan records 24 geocoding pairs, eight routing pairs and eight matrix pairs. The 80 comparison requests include 15 planned matrix cells per interface. The formula gives 94 estimated base credits with the specified options. The run observed no provider responses or billed usage. [Geoapify MCP pricing](https://apidocs.geoapify.com/docs/mcp/#pricing) · [Matrix pricing](https://apidocs.geoapify.com/docs/routing/route-matrix/#pricing).

GitHub published [research-v2.0.0](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.0) as a research prerelease at `492bc564bdf81f191c276523bc6ab105689a38c2`. GitHub confirmed the SHA-256 digests of the source bundle and separate plan attachment. The repository's default branch remains at the pinned competition revision.

## Working paper deposit files

The English, Swedish and right-to-left Arabic working-paper PDFs each contain three pages, the synthetic result table, author and AI-use disclosures, and five DOI links to cited studies. All nine rendered pages were inspected. The nine research checks passed after the accompanying reference updates. The [publication dossier](dissemination.md) records the publisher requirements and the separate manuscript and software deposit fields. A fresh authenticated check still found no Geoapify research secret in GitHub Actions.

The public [research-v2.0.1 prerelease](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.1) points to `fa65a4cdde0a85b10495b54e36e201d5147677d6`. Anonymous HTTPS downloads of all three working papers and the separate GIScience demo PDF returned HTTP 200 and matched the release's SHA-256 digests. The release preserves the existing software snapshot and provides the PDFs for deposit. No external DOI or submission receipt was observed.

## Reviewed study rehearsal and manuscript revision

| Check | Observed outcome |
|---|---|
| Code and CI | `9857a481e9b42d1c05b9333acc991bd890af889b` passed [GitHub Actions 47041202707](https://github.com/MudherAhmad/car-care-geo/actions/runs/47041202707). Local checks passed 16 application tests, ten research checks, the TypeScript build and tracked/history key checks. |
| Study behavior | A simulated DOM exercised the trilingual workflows, pre-task instructions, the 90-second deadline, same-tab reload recovery, timeouts, the automatically inapplicable pin question in workflow A, and the public discard action. All inputs were synthetic. Independent bilingual review and physical mobile-device sessions are pending. |
| Private local collector | Tests verified the SQLite file from a second connection, invalid input and origin rejection, idempotent retry, export without withdrawal credentials, withdrawal, expiry and replay prevention. A loopback UI exercise verified consent, disconnected retry, receipt and withdrawal. No participant responses were collected. |
| Public hosting | Deployment `dpl_Ns6PFdYsREE7s8bfnkn57N5h63Bm` reached READY. Unauthenticated HTTPS returned 200 and exact Git source hashes for all ten public files. The three locale URLs loaded. The public static configuration has no collection endpoint, and a POST to the research domain's `/api/study/complete` returned 404. |
| Live protocol | The authenticated GitHub Actions secrets endpoint reported zero repository secrets on 2026-12-03. No new provider requests ran. The 40 planned REST/MCP pairs remain unmeasured. |
| Author copies | Each revised working-paper PDF has four visually inspected pages, author metadata for Mudher Ahmad, and seven clickable reference DOI links. The separate demo has two visually inspected pages and two figures. The papers describe the proposed 24-participant feasibility study and the structural difference between its two workflows. [Revised release](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.2). |

## Completed local live comparison

On 2026-12-03, the local research run validated the frozen manifest, discovered all three required MCP tools and completed all 40 pairs. The geocoding stage completed 24 pairs. The route and matrix stages completed eight pairs each. The provider responses and the [benchmark evidence](live-parity-results.md) are from this later execution. Earlier GitHub attempts remain documented above. Automated checks passed 16 application tests, ten research checks, the TypeScript build and tracked/history secret verification. No acquisition of participant data occurred in this run.

## Feasibility protocol and consent review

The [analysis plan](survey-analysis-plan.md) now defines the primary feasibility measure within B and treats A as a behavioral baseline. The report's `feasibility` field exposes the B numerator and recorded-trial denominator. The paired recovery calculations are retained for sensitivity assessment. [Participant materials](participant-guide.md) describe independent translation checks and a planned physical-phone rehearsal.

After revising the consent copy, a browser with a mobile viewport exercised the Arabic, English and Swedish private consent flows, mid-task discard and session clearing with synthetic inputs. Blocking one submit request and reloading the same tab preserved the record for retry. A second SQLite connection observed exactly one response and one consent after retry, and zero of each after withdrawal. The hashed receipt marker remained and the export contained no withdrawn response. The repository checks passed 16 application tests, ten research checks and the TypeScript build. This round did not measure encryption on the eventual participant workstation or conduct sessions with human volunteers.

The [revised working-paper release](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.3) includes the live results table, the Mowbray observation, explicit limitations and the revised feasibility method in all three languages.

## Pre-pilot facilitator materials and paper copyedit

The [facilitator checklist](pre-pilot-checklist.md) specifies technical rehearsals with synthetic data, device and cognitive interviews in the three languages, and aggregate participant flow counts. The [analysis plan](survey-analysis-plan.md) distinguishes a confirmed timed-out trial from an unsubmitted session. The [working paper copyedit](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.4) applies the same definition in all three languages. The Arabic paper uses explicit decimal dots for live metrics and separate left-to-right runs for numeric cells. All published pages were visually inspected, including the Arabic results and references at desktop and narrow viewport widths. Physical-phone and volunteer sessions have yet to be conducted.

## Pre-pilot clarification round

The [facilitator checklist](pre-pilot-checklist.md) adds neutral follow-ups and retest criteria. The [cognitive interview form](pre-pilot-notes.md) is a per-volunteer template for separately recording comprehension and device observations. The rehearsal explains the finish action in A, the pending-review state in B and why the pin question is automatically inapplicable in A.

In Chromium with an emulated phone viewport, synthetic AB rehearsals in all three languages verified the two task instructions, the disabled A pin question and its explanation, an editable B pin question, the pending-review message and zero response POST requests. The simulated DOM also passed the same-tab resume, timeout and private local retry and withdrawal exercises. The local suite passed 16 application tests, ten research checks and the TypeScript build. No physical phone or participant session was exercised in this round.

Vercel deployment `dpl_3VbEdUr3ZAYVkHoUL14bZ7WiyALb` reached READY. Anonymous HTTPS requests on the [public research alias](https://car-care-geo-research.vercel.app/) returned HTTP 200 and exact Git hashes for the ten public files at `4c0731ea17712baa9a3efc8015fd1e2fd8c1fa26`. The three-locale mobile viewport check also passed on the public alias. A synthetic POST to the collection route returned HTTP 404.

## Translation and assignment rehearsal

The [first-session checks](pre-pilot-readiness.md) link the two independent back-translation packets. Every one of the 16 entries in each packet was matched to its instrument text. This round did not obtain independent translations or verify encryption on the eventual collection device.

Synthetic Chromium phone emulation completed all 12 combinations of language, AB/BA sequence and first fictional site. The checks confirmed that the B hint guides comparison of the labels and persists after reload, A stores Q2 as not applicable, an untouched B response stays missing, and both correct and incorrect B selections export and score as expected. All 16 application tests, ten research checks and the TypeScript build passed.

Vercel deployment `dpl_6hrALVbXq95nnEPL7jx8cm7kU624` reached READY. The ten anonymously downloaded assets on the [public research alias](https://car-care-geo-research.vercel.app/) matched `5f625c7017a597f5dd096ffed7acfe17d49c8bc4` byte for byte. All 12 synthetic browser checks also passed on that alias. A synthetic POST to the collection route returned HTTP 404. No physical-phone or volunteer sessions took place.
