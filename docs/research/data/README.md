# Public facility reference pilot

## Expanded manifest v2

The [frozen v2 manifest](../../../research-demo/public-facilities-v2.json) has 24 named public facilities in eight countries or study areas. It preserves the ten v1 rows verbatim and adds 14 records from five publisher snapshots acquired on 2 December 2026. SHA-256 of the generated manifest is `10FE8B300BC4344995BA312B38E5FD4E234E809C682187BD48264BFEE80F4176`.

The [supplementary postcode audit](postcode-audit.md) checks independent address evidence for the five omitted postcodes and documents the differences between visit, postbox and older address records.

| Study area | Rows | Source, terms and coordinate meaning |
|---|---:|---|
| Paris, Toronto, New York | 3, 4, 3 | Original sources and verification below. |
| Singapore | 3 | National Library Board [Libraries](https://data.gov.sg/datasets/d_27b8dae65d9ca1539e14d09578b17cbf/view). Facility point in CRS84; ignore Z and internal floor/unit fields. Addresses cross-checked against the [library listing](https://file.go.gov.sg/pp2021-artivity-book.pdf#page=18). Contains information from Libraries, accessed 2 December 2026 from data.gov.sg, made available under the [Singapore Open Data Licence v1.0](https://data.gov.sg/open-data-licence). |
| City of Casey, Australia | 3 | City of Casey [Libraries Locations](https://data.casey.vic.gov.au/explore/dataset/libraries-copy/information/), marked CC BY 3 by the publisher. Coordinates are facility points. Localities and street numbers cross-checked with [Connected Libraries](https://www.connectedlibraries.org.au/branches/) and [Berwick Mechanics Institute](https://berwickmilibrary.org.au/location/). Hampton Park was excluded because municipal and facility house numbers disagreed. |
| Cape Town, South Africa | 3 | City of Cape Town [Libraries layer 15](https://citymaps.capetown.gov.za/agsext/rest/services/Hosted/ODP_SPLIT_1/FeatureServer/15) from its Open Data Portal service. Service reprojected facility points to WGS 84. Names joined to the City's [official library directory](https://www.capetown.gov.za/local-and-communities/see-all-city-facilities/our-service-facilities/libraries/) for addresses. The City treats data on the Open Data Portal as public domain for research access under its [published guidance](https://web1.capetown.gov.za/web1/orp/Base/OpenUserGuidelinesDocument?docTypeId=2). |
| Buenos Aires, Argentina | 3 | Gobierno de la Ciudad Autónoma de Buenos Aires [Bibliotecas](https://data.buenosaires.gob.ar/es/dataset/bibliotecas), [CC BY 2.5 Argentina](https://creativecommons.org/licenses/by/2.5/ar/). Facility points; check names, street numbers and spelling against the [public library network](https://buenosaires.gob.ar/cultura/red-de-bibliotecas-de-la-ciudad). Postal codes absent from verified address sources. |
| Gothenburg, Sweden | 2 | City of Gothenburg [Adresser WFS](https://catalog.goteborg.se/store/6/resource/6492), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Public street-address points returned in EPSG:4326. Selected Götaplatsen 3 and Kortedala Torg 9 from [the city library directory](https://goteborg.se/hittabiblioteken). The WFS does not supply postcodes. |

### Frozen snapshot inputs

| Local filename | Reacquisition endpoint | SHA-256 |
|---|---|---|
| `singapore.geojson` | [NLB download discovery](https://api-open.data.gov.sg/v1/public/api/datasets/d_27b8dae65d9ca1539e14d09578b17cbf/poll-download), then download `data.url` | `3A1DAC23EFDEA44D7A3569ECEC0A2D1659420627B2246DD768FA45567C8D4165` |
| `casey.geojson` | [Casey GeoJSON export](https://data.casey.vic.gov.au/api/v2/catalog/datasets/libraries-copy/exports/geojson) | `AFBE315D026C8EE134C451714B2467FCDE96AB2E1DF26EE29C280D6E97477C74` |
| `cape-town.geojson` | [City WGS 84 query](https://citymaps.capetown.gov.za/agsext/rest/services/Hosted/ODP_SPLIT_1/FeatureServer/15/query?where=1%3D1&outFields=*&outSR=4326&f=geojson&orderByFields=objectid) | `442C65B27A8504EAB16AAAEA5B504218AAF404E48066D2378B0CC61B531AAD8D` |
| `buenos-aires.geojson` | [Buenos Aires GeoJSON export](https://cdn.buenosaires.gob.ar/datosabiertos/datasets/ministerio-de-cultura/bibliotecas/bibliotecas.geojson) | `2AA5468577A75AF5A0765DE3D7B96EA7F661F868865F46082A84C7B4ADD97B23` |
| `goteborg.geojson` | [City WFS query for the two library addresses](https://opengeodata.goteborg.se/services/adresser/wfs/v1?service=WFS&version=2.0.0&request=GetFeature&typeNames=adresser-v1%3Aadresser&srsName=EPSG%3A4326&outputFormat=application%2Fjson&CQL_FILTER=adress%20IN%20%28%27G%C3%B6taplatsen%203%27%2C%27Kortedala%20Torg%209%27%29) | `64CECA7B1A4063BEC21B10F87E720ECE864D4481AAF2526DE512E4B1C75BC083` |

Run `node scripts/research-references.mjs <snapshot-directory>` from the repository root to reproduce the extraction. Mutable endpoints may later return different bytes, which the script rejects. Only the normalized public facility rows are redistributed. Source-specific terms accompany those rows.

The selected references span six inhabited continents. They remain a purposive urban and suburban set of public places. The five missing postcodes were not filled by guessing. Point meanings, absolute positioning accuracy, current road access and potential shared upstream data are separate uncertainties. Coordinate agreement with the publishers does not establish curb or entrance accuracy. All input streets in v2 use Latin script.

## Original manifest v1

Acquired 2026-12-02. Coordinate samples use longitude and latitude in WGS 84. Source positions refer to parcels or facility locations and have no documented metre-level error bound. Count distance to the published point as an agreement measure with unknown reference error. Treat geocoders drawing on shared upstream records as potentially dependent.

| Extract | Acquisition endpoint | File SHA-256 | Checks and limitations |
|---|---|---|---|
| France, Paris BAN legacy CSV | [IGN/BAN](https://adresse.data.gouv.fr/data/ban/adresses/latest/csv/adresses-75.csv.gz) | `F8CCD0731789CE0304BAD882BDCEA42F6DE01BD1C2B253BEC7E2503A7E6CF11A` | Selected unsuffixed, municipality-certified parcel records, matched each to an official venue address. City normalized to Paris from arrondissement records. [Licence Ouverte Etalab](https://www.etalab.gouv.fr/licence-ouverte-open-licence/). Source BAN/IGN and City of Paris, retrieved 2026-12-02. The publisher distributes BAN to OpenAddresses, which Geoapify lists as a data source. |
| Canada, Toronto library branches | [City of Toronto EPSG:4326 GeoJSON](https://ckan0.cf.opendata.inter.prod-toronto.ca/dataset/f5aa9b07-da35-45e6-b31f-d6790eb9bd9b/resource/5f4950b4-c727-4e54-8d0d-972e198268d6/download/tpl-branch-general-information-4326.geojson) | `BF5C14E309E58FC5DF1AE4FCA03D180F886A502E23C5DE6DAC5B6B8C942E0789` | Selected four documented physical branches with one point each. Contains information licensed under the [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/). Point-placement lineage unknown. |
| US, New York library points | [NYC Open Data CSV, limit 1,000](https://data.cityofnewyork.us/resource/feuq-due4.csv?$limit=1000) | `67829130959BD7C33B6C2C7E0CADC0AF07729EB279EEC5A503F425F0FD2329B4` | Selected three named branches with explicit house numbers and linkable public address records. Excluded the Schwarzman Building intersection because it lacked a house number. [NYC Open Data public policies](https://cityofnewyork.github.io/opendatatsm/publicpolicies.html) govern reuse. Source New York Public Library via NYC Open Data, retrieved 2026-12-02. |

The JSON extract retains source IDs, normalized address fields, source coordinates, venue links, and applicable terms. Bulk snapshots are not redistributed. The source endpoints may change content. File hashes identify the retrieved bytes. The sample is a convenience pilot of ten public facilities across three cities; it lacks rural, non-Latin-script and invalid-input strata. The reference download does not establish on-site coordinate accuracy or vendor independence.

Relevant source lineage: [BAN downloads](https://adresse.data.gouv.fr/outils/telechargements), [Geoapify open data sources](https://www.geoapify.com/products-and-services/).
