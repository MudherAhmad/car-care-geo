# Dissemination and CV

Mudher Ahmad · 2026-12-03

## Working paper for public deposit

The author copy is available as three PDFs with a cumulative reference list, DOI links for cited studies, the synthetic result table and the AI-use disclosure. Each PDF is a working paper.

[Public PDF downloads and SHA-256 checksums](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.4). The revised papers include the completed [live comparison](live-parity-results.md), the Mowbray observation, explicit limitations and the failed-address feasibility protocol, including the treatment of missing and withdrawn trials. A [separate GIScience demo draft](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.2) predates the live comparison.

| Language | PDF | Editable source |
|---|---|---|
| English | [English PDF](../../output/pdf/Car-Care-Geo-Working-Paper-EN.pdf) | [English manuscript](working-paper.md) |
| Svenska | [Svensk PDF](../../output/pdf/Car-Care-Geo-Working-Paper-SV.pdf) | [Svenskt manus](working-paper.sv.md) |
| العربية | [النسخة العربية PDF](../../output/pdf/Car-Care-Geo-Working-Paper-AR.pdf) | [النص العربي](working-paper.ar.md) |

## Technical article

Article drafts in [English](technical-article.md), [Swedish](technical-article.sv.md) and [Arabic](technical-article.ar.md). The first published URL can be used as canonical when cross-posting the equivalent language version. The byline, repository, lab, disclosures and quantitative claims can be checked against the public evidence. External publication needs the author's authenticated accounts. An editor or platform may require a personal acceptance step.

## Zenodo deposit package

The [tagged GitHub research prerelease](https://github.com/MudherAhmad/car-care-geo/releases/tag/research-v2.0.0) supplies an exact source archive, a machine-readable comparison plan and recorded SHA-256 digests. Its source revision is an appropriate related identifier for the manuscript record.

### Manuscript record

- Title — Reliable geospatial evidence for AI-assisted vehicle-care mobility.
- Creator — Mudher Ahmad, entered as Ahmad, Mudher where the form asks for surname first.
- Resource type — Preprint. Attach the English PDF as the primary manuscript and the Arabic and Swedish equivalents as translations. Add a link to the public lab and to the software release.
- Description — This working paper compares confidence-only and component-based address acceptance using 24 rule combinations and 12 authored coordinate cases. At the 0.95 threshold, wrong accepts fell from six of seven negative coordinate cases to two of seven. In a separate live comparison using 24 public facilities across eight study areas, Geoapify REST and MCP agreed on 23 of 24 normalized geocoding lists and all recorded route and matrix costs. The paper presents the limitations, author disclosures and reproducible materials. The planned participant study has no collected data.
- Languages — English, Arabic and Swedish. Keywords — geocoding, spatial data quality, mobility, address validation, route matrix, Model Context Protocol.
- Identifiers and permissions — Record the existing GitHub release URL as related material. Use only a verified ORCID or affiliation. The author confirms the manuscript licence at deposit. Zenodo assigns the DOI upon publication. [Zenodo upload instructions](https://help.zenodo.org/docs/deposit/create-new-upload/).

### Software record

- Title — Car Care Geo Research Lab.
- Creator — Mudher Ahmad. Add only a verified affiliation and ORCID if one is available.
- Resource type — Software. Describe the markdown manuscript as a working paper and identify the frozen sample and outputs as supporting research artifacts.
- Software license — MIT. Retain the accompanying source-specific data terms and attributions. Do not select one blanket license for third-party data.
- Keywords — geocoding, geospatial quality, mobility, route matrix, uncertainty, geographic information systems, Model Context Protocol.
- Related identifiers — public repository, immutable Git commit, public lab and any verified technical article URLs.
- Files — export the exact reviewed research revision, the three working-paper versions, the frozen v2 manifest and data source notices, and verified output summaries. Preserve the competition baseline separately.
- A draft DOI is a reservation; Zenodo registers it after publication. Record the version DOI from the published landing page. [Zenodo deposit guide](https://help.zenodo.org/docs/deposit/create-new-upload/).

## Conference fit

| Venue | Official evidence and submission preparation |
|---|---|
| AGILE 2027, Lund, Sweden, 21-24 June 2027 | Poster track asks for a 500-1,000-word English extended abstract in the official template. The deadline is 12 February 2027 at 23:59 CET. EasyChair opens each track approximately three weeks before its deadline. The template permits AI help for readability and language and requires disclosure. The current supported writing process includes drafting, so the poster requires a new author-written submission that meets the rule and removes names and affiliations for initial review. Regular early attendance for non-members is €550, and the student non-member rate is €350. [Call and template](https://agile-gi.eu/conference-2027/call-for-papers-2027) · [Dates](https://agile-gi.eu/conference-2027/important-dates-2027) · [Fees](https://agile-gi.eu/conference-2027/fees-2027) |
| GIScience 2027, Tongji University, Shanghai, China, 18-22 October 2027 | The two-page demo draft describes the working lab with figures and clearly states the observed results. Demo deadline is 14 May 2027 AoE. The submission link and fees are TBA. Proceedings tracks have distinct originality, anonymous-review and LIPIcs requirements. [GIScience call](https://geods.github.io/GIScience2027/) |

The [demo submission draft](conference-demo.md) focuses on implemented and reproducible functionality. It carries no submission or acceptance claim.

## Peer-reviewed journals

| Venue | Submission decision |
|---|---|
| Transactions in GIS | Candidate for the empirical study after the paired live results and an evidence-based revision. Wiley requires an editable manuscript, the submitting author's ORCID and author disclosures. Its general AI policy requires transparent disclosure, author review and accountability. The journal offers a standard subscription route and an optional paid open-access route. The published optional open-access charge is €3,500 before taxes and agreements. [Author guidelines](https://onlinelibrary.wiley.com/page/journal/14679671/homepage/forauthors.html) · [Open-access fees](https://onlinelibrary.wiley.com/page/journal/14679671/homepage/fundedaccess.html) · [Wiley AI policy](https://authorservices-ppd.wiley.com/ethics-guidelines/) |
| Journal of Open Source Software | A later, fee-free outlet for the reusable research software. JOSS requires a public development record spanning more than six months, evidence of active open development and substantial research software. The verified public repository was created on 11 October 2026. A six-month threshold therefore falls in April 2027, with eligibility depending on the development and software record. [Submission criteria](https://joss.readthedocs.io/en/latest/submitting.html) · [Fees and review](https://joss.theoj.org/about) |
| Journal of Spatial Information Science | Scope fits geospatial uncertainty, and the journal charges no APC. Its author certification allows AI assistance only for minor grammar improvement. The current AI-assisted drafting does not satisfy this certification. [Journal scope and charges](https://josis.org/index.php/josis/about) · [Submission checklist](https://josis.org/index.php/josis/about/submissions) |

## CV-ready entry

**Car Care Geo — Creator and developer, 2026** · Open-source geospatial reference implementation for vehicle-care mobility. Built structured address validation, road routing and Route Matrix dispatch recommendations with Geoapify. Developed an English, Swedish and Arabic research explorer with reproducible synthetic benchmarks, a 24-site reference collection covering eight countries and an inspectable REST/MCP evaluation harness. The project was featured among eleven completed projects in Geoapify's Open Geospatial Program Batch #2. [GitHub](https://github.com/MudherAhmad/car-care-geo) · [Research Lab](https://car-care-geo-research.vercel.app) · [Geoapify feature](https://www.geoapify.com/open-geospatial-program-batch-2-ai-geospatial-projects-openapi-mcp/).

**Car Care Geo — skapare och utvecklare, 2026** · Byggde en öppen referensimplementation för adresskontroll, ruttberäkning och förarrekommendationer med Geoapify. Tog fram ett forskningslabb på svenska, engelska och arabiska med reproducerbara syntetiska tester, 24 dokumenterade referensplatser i åtta länder och testkod för jämförelse av REST och MCP. Projektet presenterades bland elva slutförda bidrag till Geoapifys Open Geospatial Program Batch #2.

**Car Care Geo — المؤسس والمطوّر، ٢٠٢٦** · طوّرت تطبيقًا مرجعيًا مفتوح المصدر للتحقق من العناوين وحساب المسارات وترتيب السائقين المؤهلين باستخدام Geoapify. طوّرت مختبرًا بالعربية والإنجليزية والسويدية يتضمن اختبارات اصطناعية قابلة لإعادة الإنتاج، و٢٤ موقعًا مرجعيًا موثقًا في ثماني دول، وأداة لمقارنة REST وMCP. أدرج Geoapify المشروع بين ١١ مشروعًا مكتملًا في الدفعة الثانية من برنامجه.
