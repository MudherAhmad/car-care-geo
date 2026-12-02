# International reference data register
Mudher Ahmad | 2026-12-02 | AI-assisted working draft

The [public facility pilot](data/README.md) records verified acquisitions, source-specific reuse terms and limitations for 24 sites across eight countries. The remaining candidates below require separate license and lineage review.

| Country | Candidate dataset | Publisher portal |
|---|---|---|
| US | NAD | https://www.transportation.gov/gis/national-address-database |
| Canada | NAR | https://www.statcan.gc.ca/ |
| Australia | G-NAF | https://data.gov.au/ |
| New Zealand | Address data | https://data.linz.govt.nz/ |
| France | BAN | https://adresse.data.gouv.fr/ |
| Netherlands | BAG | https://www.pdok.nl/ |
| Denmark | DAR | https://datafordeler.dk/ |
| Norway | Matrikkelen addresses | https://www.kartverket.no/ |
| Germany | Regional Hauskoordinaten | https://www.geoportal.de/ |
| Brazil | CNEFE | https://www.ibge.gov.br/ |
| South Korea | Juso | https://www.juso.go.kr/ |
| Austria | Address register | https://www.bev.gv.at/ |
| Belgium | BeST Address | https://www.bosa.belgium.be/ |
| Czechia | RUIAN | https://cuzk.gov.cz/ |

Discovery sources: https://github.com/openaddresses/openaddresses ; https://opengeocode.com/docs/benchmarks/ ; https://www.technicalgis.com/data-sources/theme/cadastre/ ; https://spaw.co/tools/address-checker/sources . Secondary catalogues are not license authority or evidence of independent ground truth.

Acceptance checklist: official download URL, dataset version, retrieval date, checksum, licence text, attribution, CRS, coordinate semantics, reference precision, public facility status, address-component completeness, lineage overlap with evaluated provider. Exclude private customer data. Document all exclusions, sample without replacement using a fixed seed, freeze manifest before live runs. Report source overlap as a limitation; coordinate agreement alone is not address identity. Do not infer nationwide accuracy from convenience sampling.
