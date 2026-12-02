# HTTP 200 verifierar ingen hämtadress

Mudher Ahmad, skapare och utvecklare av Car Care Geo.

ChatGPT tog fram utkastet utifrån projektmaterial och verifierade tester. [English](technical-article.md) · [العربية](technical-article.ar.md).

En transportledare behöver veta både var fordonet ska hämtas och vem som kan utföra uppdraget. En geokodare kan returnera ett lyckat anrop med flera kandidater samtidigt som rätt gatuadress saknas. Om bokningssystemet väljer den första koordinaten kan en fullständigt beräknad rutt leda till en annan plats.

Car Care Geo byggdes som en öppen referensimplementation för Geoapifys Open Geospatial Program Batch #2. Koden kombinerar strukturerade adressfält, jämför svarens adressdelar och använder Geoapify för rutter och restidsmatriser. Verksamhetens regler avgör vilka förare som kan jämföras och vem som får uppdraget.

## Två testmängder med olika referenser

Öppna [forskningslabbet på svenska](https://car-care-geo-research.vercel.app/?lang=sv). Välj koordinatfallen och ställ in konfidensen på 95 procent. Enbart konfidens godkänner sex negativa fall av sju. Den strikta regeln godkänner två. I de två fallen stämmer adressdelarna samtidigt som konstruerade koordinater ligger för långt bort.

Välj sedan sanningstabellen med 24 fall. Där använder facit samma komponenter som den strikta regeln. Noll felaktiga godkännanden följer därför av konstruktionen. Båda tabellerna visar beteenden i testfallen.

## Ett experiment för båda gränssnitten

Vid jämförelse av REST och MCP används samma strukturerade adressfält, landfilter, svarsspråk och antal kandidater. Rutt och matris får samma koordinater, körläge och enheter. Genom att alternera ordningen går det att skilja vissa ordningseffekter från skillnader i svaren. Logga fält som inte återkommer och förfrågningar som uteblir. Beräkna skillnader i körtid och avstånd på kompletta par.

Den [öppna referenssamlingen](data/README.md) har 24 offentliga platser i åtta studieområden, med källor, villkor och koordinattyp. Avstånd till en referenspunkt visar överensstämmelse. Placeringen behöver också bedömas i förhållande till entréer, angöring och källornas oberoende. Det liveförsök som dokumenterats stoppades innan något anrop gjordes till Geoapify.

Om uppgifterna fortfarande är tvetydiga bör en vald kartpunkt ha synlig granskningsstatus. En matris kan rangordna redan behöriga förare efter restid och avstånd. Utan en användbar cell finns inget underlag för rangordning av den föraren.

Geoapify stödde ursprungsprojektet genom programmet. [Så återskapar du de syntetiska testerna](../../research-demo/README.md).
