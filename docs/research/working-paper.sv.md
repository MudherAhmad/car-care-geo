# Tillförlitliga geografiska underlag för AI-stödd fordonsservice

**Mudher Ahmad** · Car Care Geo / Car Care Sverige

Arbetsrapport · 3 december 2026

[English](working-paper.md) · [العربية](working-paper.ar.md)

## Sammanfattning

Vid fordonsservice med hämtning räcker ett lyckat geokodningsanrop inte som underlag för att godkänna en hämtplats. Car Care Geo skiljer mellan API-svar, adressens identitet, lägesöverensstämmelse och verksamhetens behörighetsregler. Vi jämför två godkännanderegler på två körbara, syntetiska datamängder. Vid tröskeln 0,95 minskade antalet felaktiga godkännanden i tolv konstruerade positionsfall från sex till två av sju negativa fall. De två återstående felaktiga godkännandena hade överensstämmande adressdelar men förskjutna koordinater. Jämförelsen mellan Geoapify REST och MCP omfattade 40 slutförda par med 24 offentliga platser i åtta studieområden. Gränssnitten gav samma normaliserade kandidatlistor i 23 av 24 fall och samma registrerade rutt- och matriskostnader. Källornas lägesosäkerhet och möjliga överlapp begränsar tolkningen.

## 1. Problem och forskningsfråga

En felaktig koordinat kan ge en korrekt beräknad rutt till fel hämtplats. Restiden för en förare får operativ betydelse först sedan bokningssystemet har kontrollerat vilka förare som kan utföra uppdraget. Forskningsfrågan gäller hur fyra led kan undersökas var för sig: träffar från geokodningen, belägg i adressdelarna, överensstämmelse med en referenspunkt och verksamhetens beslut.

Utgångspunkten var ett fall som författaren dokumenterade den 8 november 2026. Fyra framåtriktade geokodningsanrop gav HTTP 200 samt 5, 5, 2 respektive 5 kandidater. Ingen hade gatunamn som kunde matchas mot den avsedda gatan. Leverantören angav att gatan saknades i underlaget. Fallet har inte upprepats oberoende inom studien. Kundadressen och korrespondensen ingår inte i materialet.

## 2. Tidigare forskning

Studier av geokodning behandlar träffgrad, positionsfel och geografisk tilldelning som olika mått. Två system kan hitta samma adress och ändå returnera olika koordinater om det ena utgår från en fastighet och det andra från en gatuinterpolering. Nyare riktmärken för verkliga, oregelbundna adresser visar varför tomma svar och precision efter en träff behöver redovisas var för sig. Studier av geografiska agenter motiverar också loggning av de faktiska parametrarna, det utförda verktygsanropet och vilka fält som returneras. Inom ruttplanering måste tillgänglighet, kapacitet och tidsfönster bedömas separat från körtiden mellan två punkter. [Litteraturöversikt](literature-review.md) · [Granskning av de elva projekten](batch-2-review.md).

Liang med flera (2019) jämförde platser i en beställningsapp med observerade hämtplatser. Fielbaum med flera (2021) modellerade valet av hämtplats med hänsyn till gångavstånd, rutter och tilldelning. Båda studierna motiverar att skilja mellan adressens identitet och en plats där ett fordon kan hämta.

## 3. Metod

Den enkla regeln utgår enbart från tjänstens konfidensvärde. Den strikta regeln prövar även belägg för adressens identitet. Värdet och adressdelarna ger tillsammans ingen oberoende kontroll av hämtplatsen.

### Regler och syntetiska fall

Den enkla regeln godkänner ett konfidensvärde på minst 0,95. Den strikta regeln kräver dessutom överensstämmande adressdelar, klassificering som byggnad och giltiga koordinater. Sanningstabellen korsar två tillstånd för adressmatchning, två för byggnadsklassificering och sex konfidensvärden. Referensutfallet i den tabellen bestäms av adressmatchning och byggnadsklassificering. De tolv positionsfallen har konstruerade referensutfall som satts oberoende av godkännanderegeln. Där ingår saknade eller förskjutna koordinater och ett positivt fall under tröskeln.

### Referensplatser och parat protokoll

Den utökade manifestfilen behåller tio platser från Paris, Toronto och New York och lägger till fjorton från Singapore, Casey, Kapstaden, Buenos Aires och Göteborg. Varje post knyter en offentlig adress till en publicerad punkt, en källa och dess användningsvillkor. Fem poster saknar ett tillräckligt belagt besökspostnummer. Båda gränssnitten får då samma strukturerade fält utan postnummer. Lägesavvikelsen beräknas som haversineavstånd till den publicerade punkten.

Samma landfilter, högst fem adresskandidater och engelskt svar används för båda gränssnitten. Anropsordningen alterneras. Planen omfattar 24 geokodningspar, åtta ruttpar och åtta matrispar. Matriserna har ett mål och en eller två källpunkter. Båda gränssnitten får samma WGS 84-koordinater, metriska enheter och trafikmodell för fritt flöde. Upptäckt av MCP-verktygen tidsmäts separat. [Referensdata](data/README.md).

### Statistik

De syntetiska resultaten redovisas med råa tal och felaktiga godkännanden per negativt fall. Den planerade jämförelsen skiljer mellan uteblivna eller misslyckade anrop, tomma svar, tillgängliga adressfält och användbara kostnadsuppskattningar. För första kandidaten räknas överensstämmelse inom 25, 50 och 100 meter. Skillnader i tid och avstånd redovisas som MCP minus REST, med median och närmaste-rangens 90:e percentil för tillgängliga par. Uppskattningarna är deskriptiva för de valda platserna.

### Genomförbarhetsstudie vid misslyckad adresskontroll

Den planerade piloten omfattar 24 vuxna och balanserar ordningen AB och BA över två fiktiva fall. A är ett beteendemässigt basläge för tiden till avslut med olöst adress och för deltagarens upplevda förståelse av felet. I B kan deltagaren skicka en föreslagen hämtplats för manuell granskning. Det primära måttet är andelen registrerade B-uppgifter där den förutbestämda fiktiva angöringspunkten skickas inom tidsgränsen. Fel val, olösta uppgifter och tidsgränsfel ingår i nämnaren. Saknade uppgifter redovisas separat.

Den lokala insamlingen sparar båda uppgifterna när inskicket har bekräftats. Om deltagaren lämnar sidan eller tappar anslutningen före bekräftelse saknas uppgiften och paret utesluts från parade beräkningar. En uppgift som når tidsgränsen räknas om den finns i det sparade svaret. Återkallade svar tas bort från analysen. Antalet återkallelser redovisas på gruppnivå i deltagarflödet.

Tiden på 90 sekunder börjar när deltagaren trycker på start efter att ha läst uppgiften. Val av en punkt för återställning är strukturellt omöjligt i A. Den parade skillnaden B minus A, bootstrap-intervallet och det exakta McNemar-testet redovisas därför i känslighetsanalysen. Studien registrerar tid till avslut eller inskick, användning av ledtråd och fem frivilliga svar efter varje uppgift. Frågan om kartnålen är automatiskt ej tillämplig i A. Den lokala insamlingen använder en slumpad kod på tolv hexadecimala tecken och sparar samtycke och svar i separata tabeller. En separat återkallelsekod gör det möjligt att ta bort svar under lagringstiden. Resultaten redovisas på gruppnivå. Inga deltagardata har samlats in. [Fullständig analysplan](survey-analysis-plan.md).

## 4. Resultat

Resultat vid 0,95 konfidens:

| Datamängd | Regel | Rätt godkänd | Fel godkänd | Rätt avvisad | Fel avvisad |
|---|---|---:|---:|---:|---:|
| Sanningstabell, 24 fall | Enbart konfidens | 2 | 6 | 12 | 4 |
| Sanningstabell, 24 fall | Strikt | 2 | 0 | 18 | 4 |
| Positionsfall, 12 fall | Enbart konfidens | 4 | 6 | 1 | 1 |
| Positionsfall, 12 fall | Strikt | 3 | 2 | 5 | 2 |

Noll felaktiga godkännanden i sanningstabellen följer av referensdefinitionen. I positionsfallen avvisade den strikta regeln ytterligare ett korrekt fall. Två felaktiga fall med matchande adressdelar och giltiga men förskjutna koordinater godkändes fortfarande.

### Resultat från den parade jämförelsen

Körningen mot Geoapify slutförde 40 par med totalt 80 jämförelseanrop.

| Uppgift | Slutförda par | Överensstämmelse i registrerade resultat | Median svarstid, MCP minus REST |
|---|---:|---|---:|
| Geokodning | 24/24 | 23/24 rangordnade listor | +90,8 ms |
| Rutter | 8/8 | 8/8 restider och avstånd | +95,5 ms |
| Ruttmatris | 8/8 | 15/15 jämförbara celler | +58,4 ms |

För båda gränssnitten matchade den första kandidaten alla inmatade adressdelar i 14 av 24 fall. Medianavståndet från den första kandidaten till den publicerade referenspunkten var 19,46 meter för båda gränssnitten. Biblioteket i Mowbray gav den enda avvikande normaliserade kandidatlistan. REST gav två kandidater och MCP tre. Avståndet för den första kandidaten var 30,92 respektive 39,88 meter. Körningen fastställde ingen orsak till avvikelsen. [Jämförelsens resultat och underlag](live-parity-results.md).

### Testkörning av användbarhetsstudien

Den offentliga testkörningen visar båda uppgifterna och frågorna på valt språk, fortsätter ett utkast i samma flik och märker exporten som syntetisk. Analysprogrammet kontrollerar formatet och redovisar parade utfall och saknade värden med uttryckliga nämnare. Det separata lokala insamlingsflödet har provats med syntetiska indata. [Enkätanalys och körinstruktioner](survey-analysis-plan.md).

## 5. Tolkning och nästa studie

Ett adressfält kan stödja att rätt plats har identifierats. Det ger begränsad information om var ett fordon kan stanna. Vid osäkerhet kan en markerad plats sparas för granskning, men statusen måste följa platsen till den som fattar beslutet. Saknade restidsvärden måste förbli okända.

### Begränsningar

Urvalet består av 24 handplockade offentliga platser i stads- och förortsmiljö med adresser skrivna med latinska bokstäver. Den franska adressbasen BAN kan överlappa leverantörens källor via OpenAddresses. Skillnader mellan referenspunkter och faktiska angöringsplatser begränsar generalisering och slutsatser om absolut lägesnoggrannhet. Avvikelsen vid biblioteket i Mowbray kan undersökas i ett större urval. Bedömning av restidsprognoser kräver observerade resor. En senare studie kan pröva bekräftbara adresser med otydliga entréer och oberoende inmätta hämtplatser.

## 6. Reproducerbarhet och upplysningar

Kod, data, tester och [den ursprungliga tävlingsversionen](https://github.com/MudherAhmad/car-care-geo/tree/4362f16a52070f6c9f8d1e646990daaa7f36875d) finns på GitHub. Geoapify stödde ursprungsprojektet genom Open Geospatial Program Batch #2. Leverantören genomförde inte den här utvärderingen. ChatGPT bistod med kod, research och text under Mudher Ahmads ledning. Arbetsrapporten är ännu inte sakkunniggranskad.

## Urval av referenser

Cayo och Talbot (2003) samt Zandbergen (2009) ligger till grund för behandlingen av lägesosäkerhet. Solomon (1987) motiverar att genomförbar schemaläggning bedöms separat från ruttkostnad. Bland och Altman (1986) motiverar parade skillnader. Beaton med flera (2000) ligger till grund för den föreslagna språkgranskningen.

Cayo, M. R., and Talbot, T. O. (2003). Positional error in automated geocoding of residential addresses. *International Journal of Health Geographics*, 2, 10. [DOI](https://doi.org/10.1186/1476-072X-2-10).

Zandbergen, P. A. (2009). Geocoding quality and implications for spatial analysis. *Geography Compass*, 3(2), 647-680. [DOI](https://doi.org/10.1111/j.1749-8198.2008.00205.x).

Solomon, M. M. (1987). Algorithms for the vehicle routing and scheduling problems with time window constraints. *Operations Research*, 35(2), 254-265. [DOI](https://doi.org/10.1287/opre.35.2.254).

Bland, J. M., and Altman, D. G. (1986). Statistical methods for assessing agreement between two methods of clinical measurement. *The Lancet*, 327(8476), 307-310. [DOI](https://doi.org/10.1016/S0140-6736%2886%2990837-8).

Beaton, D. E., Bombardier, C., Guillemin, F., and Ferraz, M. B. (2000). Guidelines for the process of cross-cultural adaptation of self-report measures. *Spine*, 25(24), 3186-3191. [DOI](https://doi.org/10.1097/00007632-200012150-00014).

Liang, Y., Gao, S., Li, M., Kang, Y., and Rao, J. (2019). Analyzing the gap between ride-hailing location and pick-up location with geographical contexts. *ACM SIGSPATIAL Workshop on Ride-hailing Algorithms, Applications, and Systems*. [DOI](https://doi.org/10.1145/3357140.3365493).

Fielbaum, A., Bai, X., and Alonso-Mora, J. (2021). On-demand ridesharing with optimized pick-up and drop-off walking locations. *Transportation Research Part C: Emerging Technologies*, 126, 103061. [DOI](https://doi.org/10.1016/j.trc.2021.103061).
