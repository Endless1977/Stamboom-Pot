# Familiearchief Pot en Eland

Website met stamboom, kwartierstaat, kaart, verhalen en fotoalbum. Zonder eigen server: open `index.html` of zet de map op een webserver.

**Openbaar deel.** `data/stamboom.js` bevat alleen mensen die zijn overleden of ruim 100 jaar geleden zijn geboren. Bij elke persoon staan de bronnen.

**Privédeel.** Namen van levende familieleden, privéverhalen en privéfoto's staan niet in deze repo. Je opent ze in de site onder *Archief*. Ze blijven dan in je eigen browser. `.gitignore` houdt `prive*`, zips, GEDCOM-bestanden en de map `fotos/` buiten Git.

**Zeker en onzeker.** Personen zonder akte of met een onbewezen verbinding zijn gemarkeerd. Zet *Toon ook onzekere lijnen* uit om alleen te zien wat vaststaat.

De foto's van Jeltje Omvlee komen van FamilySearch, waar familie in Amerika ze deelde. De andere beelden bij *Foto's* zijn geen familiefoto's. Ze worden rechtstreeks geladen van Wikimedia Commons en zijn rechtenvrij of hebben een Creative Commons-licentie. Maker, licentie en link staan op de site bij elk beeld.

Bronnen: Open Archieven (Collectie Overijssel, Drents Archief, AlleFriezen, BHIC, Stadsarchief Rotterdam) Family Tree Keith van Arthur Keith op Genealogie Online, en de kwartierstaat Eland-Voogt van twee particuliere amateurgenealogen.

Kaart: OpenStreetMap, getoond met Leaflet (meegeleverd in `lib/`). Plaatsen: GeoNames (CC BY 4.0) en Wikipedia.

Het schild in de kop is een getekend vignet, geen historisch familiewapen. Lettertypen: Grenze en Alegreya Sans (SIL Open Font License, zie `fonts/`).

Een Endless-productie.
