# Forskningsöversikt för Car Care Geo

Mudher Ahmad · 2 december 2026

[English](overview.en.md) · [العربية](overview.ar.md)

Studien undersöker hur en geokodad adress kan bedömas som underlag för hämtning och vilken information Geoapifys REST- och MCP-gränssnitt lämnar för bedömningen. Den öppna referensimplementationen kontrollerar adresser och beräknar rutter för förare som redan uppfyller systemets krav. Bokning och tilldelning beslutas i verksamhetens system. [Det ursprungliga programbidraget](https://www.geoapify.com/open-geospatial-program-batch-2-ai-geospatial-projects-openapi-mcp/).

## Det här går att återskapa

- Arbetsrapporten utgår från 24 kombinationer i en sanningstabell och tolv konstruerade positionsfall. Vid 95 procents konfidens godkände den strikta regeln två av sju negativa positionsfall. Enbart konfidens gav sex felaktiga godkännanden av sju.
- Referenssamlingen omfattar 24 offentliga platser i Paris, Toronto, New York, Singapore, Casey, Kapstaden, Buenos Aires och Göteborg. Källor och användningsvillkor är dokumenterade. För fem besöksadresser saknas belagt postnummer, vilket utelämnas från jämförelsen av postnummer.
- Det parade protokollet skickar motsvarande underlag för geokodning, ruttberäkning och restidsmatriser till båda gränssnitten. Tomma svar, saknade fält, misslyckade anrop och anrop som inte gjordes redovisas var för sig. Det dokumenterade körförsöket saknade åtkomstnyckeln och gav inga liveobservationer.
- [Testkörningen](https://car-care-geo-research.vercel.app/study.html?lang=sv) innehåller två fiktiva uppgifter med fem frågor per uppgift och lokal export av syntetiska data för analysen. Inga svar från deltagare har samlats in.

## Material och körinstruktioner

[Öppna labbet på svenska](https://car-care-geo-research.vercel.app/?lang=sv) · [Arbetsrapport](working-paper.sv.md) · [Referensdata och villkor](data/README.md) · [Granskning av de elva projekten](batch-2-review.md) · [Litteraturöversikt](literature-review.md) · [Enkät och analysplan](survey-analysis-plan.md) · [Verifiering](verification.md) · [Publicering och CV](dissemination.md).
