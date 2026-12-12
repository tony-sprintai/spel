# Skiftet · Havsfolkens tid

Realtidsstrategi i webbläsaren för dator med mus och tangentbord. Öppna index.html eller servera mappen som statiska filer. GitHub Pages använder den incheckade game.js.

## Börja spela

Välj **Lär dig spela** för första kampanjuppdraget. Knappen **Visa på kartan** hjälper dig hitta en arbetare eller byggnad. I en fri match väljer du folk och personlighet innan du startar med en svårighetsgrad. Den röda rutan på minikartan visar motståndarens startplats.

- Markera med vänsterklick eller dra en ruta. Alt behåller arbetare i blandade grupper. Dubbelklick väljer samma enhetstyp på skärmen.
- Högerklick ger order. Shift + högerklick köar nästa order för varje vald enhet. En arbetare med en köad order lämnar sin last innan nästa jobb börjar. X stoppar och tömmer kön. C och vänsterklick ger anfallsmarsch.
- Växla mellan kompakt, linje och utspridd för nästa gemensamma marsch. Ctrl eller Cmd + 1–9 sparar grupper. Dubbeltryck på en siffra centrerar kameran.
- H bygger hus, L lager, K kasern och G åker. T tränar första tillgängliga enhetstyp i markerad produktionsbyggnad.
- WASD eller piltangenter flyttar kameran. Mushjul zoomar, Q och E vrider. Escape avbryter ett aktivt val eller öppnar pausmenyn. P pausar direkt.
- Förhandsgranska Vått och Torrt med pekaren. Minikartan visar förändrad strandlinje och röda ringar runt egna byggnader som riskerar att rasa. Varje inlärt Skifte ger ett permanent forskningsval. Varje inriktning har två steg.
- Förbundsseger kräver minst tre byar med minst 50 procent trohet i fem minuter i sträck. Att försörja en by kostar 60 mat och sedan 20 mat per minut.

## Sjöfart i fria matcher och kampanjen

Börja med **Salthamnsleden** för att lära dig handeln. Behåll ditt Hjärta, håll löftet till Fyrön och ta emot två laster efter högvattnet vid tre minuter. I fria matcher är sjöfarten valfri. Hamnen och armén använder samma förråd.

- Tryck **J** eller välj **Hamn**. Varje lag har en bestämd hamnplats på västkusten. Välj **Visa kaj** och bygg kajen. Färjan hämtar automatiskt virke eller malm för 10 mat per resa. Du kan pausa nya resor och låta fisket fortsätta.
- Ge Fyrön ett löfte och skicka 60 mat inom 90 sekunder för billigare byggen och större laster. Ett brutet löfte försämrar villkoren.
- Flytta lagret eller bygg vall inför högvatten. Gräv kanal för att fortsätta handeln vid lågvatten och korta resan från 30 till 20 sekunder. En högbro över kanalen kan användas av båda arméerna.
- Håll landvägen till basen öppen. Om angriparna har minst två fler soldater än försvararna inom tio rutor från hamnen stannar både fiske och leveranser. När blockaden bryts fortsätter färjan med samma last.
- Välj **Fiendens hamn** för att hitta motståndarens hamnplats. Siktdimman gäller fortfarande. **Till basen** flyttar tillbaka kameran. Växla speltempo med **1×**, **2×** och **4×**.

## Kustkampanjen · Den sista färjan

Öppna **Den sista färjan** från huvudmenyn eller lägg till `?coast=1` i adressen. Läget har egen ekonomi, karta och egna folkförmågor. Styr hela byns arbete och investeringar. Den vanliga arméstyrningen finns kvar i grundspelet.

- Första gången kan du börja med en kaj och låta datorn bygga den andra. Vid 1:30 erbjuder Fyrön hjälp. Ge löftet och leverera maten före floden för att få virke eller en kaj. Flytta lagret eller skydda det på plats.
- Håll mellanslag för att se var vattnet når. Prognosen för mat och väg bygger på nästa minut utan nya spelarorder. Dra kartan med musen, zooma med hjulet och dubbelklicka för att återställa. P pausar. Hastigheten kan ändras upp till 30×.
- Salthamn styrs med 1–9, 0, Q och W i knapparnas ordning. Klicka i valfri mänsklig spelares panel. I samarbete och duell delar spelarna dator. Duellen har symmetriska folk och inga avtal.
- Tre kapitel delar förtroende och startmat genom lokalt sparade kapitelresultat. Kustläget sparar inga pågående partier på disk. Efter en match kan du spela om från en minut före varje flod tills du lämnar resultatet.
- Veckans kust byts måndag 00:00 UTC. Poängen är båda byarnas summa minus två per sekund utan led efter första floden. Enbart segrar från start räknas till det lokala rekordet.

## Spara och ladda i grundspelet

Manuell sparning och autosparning var 30:e spelsekund har varsin plats i webbläsaren på aktuell adress. Ett nytt parti kan ersätta senaste autosparningen. Gamla kommandologgar i format 4 ligger kvar separat och kan öppnas med föregående version. Format 5 lagrar simuleringens tillstånd, inklusive datorns beslut och väntande order.

## Grafikkontroll

Öppna `index.html?measure=1&seed=7` för att jämföra samma kamerabana med 150 och 400 animerade figurer i grundspelet. Varje kvalitetsnivå har 1,5 sekunders uppvärmning och fyra sekunders mätning. Siffrorna gäller bildintervall med pausad simulering och utan siktdimma. Testa även en verklig match med M.

## Utveckling

Kör följande i skiftet med Node och npm.

```sh
npm ci
npm run typecheck
npm test
npm run build
```

Bygg med `node build.mjs --dev` för en ny lokal källkarta. Produktionsbygget är minifierat och använder ingen källkarta.

För att mäta spelbalansen efter testbygget kan du köra `node test/league.mjs > resultat.csv`. Fyra parallella arbetstrådar spelar totalt 512 partier med 25 minuters speltak. Varje sida får samma personlighet och nivå. Varje kombination av karta och nivå får en av fyra personligheter. Vinnarsida −1 betyder att matchen nådde tidsgränsen. För folkbalans bör matcher mellan samma folk räknas separat.
