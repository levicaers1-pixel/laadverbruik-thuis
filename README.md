# Laadverbruik thuis

**Online:** https://charge.caersultancy.com

Eén HTML-pagina die het thuisladen van een elektrische (bedrijfs)wagen herkent in de kwartierdata van een Belgische digitale meter, en de terugbetaling berekent aan het CREG-tarief.

## Wat het doet

- Je sleept de Fluvius-export **kwartiertotalen** (CSV) in de pagina.
- Laadsessies worden herkend: opeenvolgende kwartieren met een afname van minstens 3 kW, samen minstens 30 minuten (beide instelbaar).
- **Netto kWh** = gemeten afname tijdens de sessie min het mediane nachtelijke basisverbruik van de woning.
- De waarde wordt berekend aan het CREG-tarief voor thuisladen van het kwartaal en het gewest (Vlaanderen, Brussel, Wallonië).
- Overzicht per maand en kwartaal: grafiek per dag, sessietabel, maandpiek (capaciteitstarief), dag/nacht en injectie.
- Exports: **PDF-onkostennota** voor de boekhouding, rapport (HTML), sessies (CSV).

## Privacy

Alles gebeurt in je browser. Er is geen server: de CSV wordt niet geüpload, en gegevens blijven in de `localStorage` van je browser tot je ze wist met **Alles wissen** (verbruik, namen, adres, nummerplaat, EAN). Geen cookies, geen tracking. Het lettertype ([Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk), SIL Open Font License) zit in de pagina zelf. De enige externe bron is de PDF-bibliotheek [jsPDF](https://github.com/parallax/jsPDF) van cdnjs, pas geladen als je een PDF maakt, met een integriteitscontrole (SRI).

## Gebruik

Open `index.html` in een browser, of host de map (bijvoorbeeld via GitHub Pages).

1. Download in Mijn Fluvius je verbruikshistoriek als CSV, met de optie **kwartiertotalen**.
2. Sleep het bestand in de pagina.
3. Kijk de CREG-tarieven na en vul ontbrekende kwartalen aan (c€/kWh).
4. Vul bij *Gegevens voor het bewijsstuk* werkgever en begunstigde in en download de PDF.

## CREG-tarief

De CREG publiceert elk kwartaal een maximumtarief per gewest voor de terugbetaling van thuisladen van een bedrijfswagen. Enige bron voor de tarieven in deze tool: <https://www.creg.be/nl/consumenten/prijzen-en-tarieven/tarief-voor-terugbetaling-thuisladen-bedrijfswagens>. De pagina bevat de kwartalen Q2 2025 tot Q1 2027 als startwaarde (stand 10/12/2026). Nieuwere kwartalen vul je zelf aan vanaf die pagina.

## Belangrijk

Deze tool is een **benadering**: het verbruik komt uit de hoofdmeter van de woning, niet uit een aparte meter van de laadpaal. De fiscus aanvaardt het CREG-tarief voor gemeten laadverbruik. Bespreek met je werkgever en boekhouder of deze methode voor jouw situatie volstaat.

## Disclaimer

1. **Louter illustratief.** Laadverbruik thuis is een gratis hulpmiddel van Caersultancy BV. De resultaten zijn een benadering en dienen enkel ter illustratie en ondersteuning.
2. **Geen advies.** Niets in deze tool of repository is fiscaal, juridisch, boekhoudkundig of financieel advies.
3. **Geen garantie.** Caersultancy garandeert niet dat de berekeningen, de herkende laadsessies, de tarieven of de documenten juist, volledig of actueel zijn. De tool wordt aangeboden zoals hij is, zonder enige garantie.
4. **Eigen verantwoordelijkheid.** Je blijft zelf verantwoordelijk voor het nakijken van de resultaten en voor alles wat je op basis ervan aanvraagt, ondertekent of indient bij je werkgever, een boekhouder of de fiscus.
5. **Geen aansprakelijkheid.** Voor zover de wet het toelaat, is Caersultancy BV niet aansprakelijk voor enige schade door het gebruik van deze tool of doordat je ze niet kon gebruiken. Dat omvat onder meer foutieve terugbetalingen, fiscale correcties, belastingverhogingen, boetes en verlies van gegevens.
6. **Tarieven.** De CREG-tarieven in de tool zijn informatief. Controleer het geldende tarief altijd bij de CREG.
7. **Geen band.** Caersultancy is niet verbonden aan Fluvius, de CREG of de FOD Financiën. Hun namen staan hier enkel om de gegevens en tarieven te beschrijven.
8. **Gegevens.** Caersultancy ontvangt of bewaart je gegevens niet (zie Privacy).
9. **Licentie.** De uitsluiting van garantie en aansprakelijkheid uit de Apache-2.0-licentie (artikels 7 en 8) blijft onverminderd van toepassing.

De PDF-onkostennota vermeldt onderaan dat ze met deze tool is opgemaakt en dat de begunstigde verantwoordelijk is voor de juistheid.

## Ontwikkelen

```
node tests/core.test.js
```

De test gebruikt alleen synthetische data. Zet nooit echte meterdata (EAN-nummers, verbruik) in deze repository.

## Licentie

Apache-2.0. Zie [LICENSE](LICENSE).
