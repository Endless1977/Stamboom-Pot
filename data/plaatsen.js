// Coördinaten van plaatsen uit de stamboom, voor de landkaart. Breedte, lengte. Bron: GeoNames en Wikipedia.
// Een plaats die hier niet staat, komt niet op de kaart maar wel in de lijst eronder.
window.PLAATSEN = {"avereest": [52.6, 6.458], "ommerschans": [52.5858, 6.4058], "ommen": [52.5208, 6.4208], "nieuwleusen": [52.5831, 6.283], "lutten": [52.6116, 6.5747], "rheezerveen": [52.5661, 6.5233], "diffelen": [52.537, 6.561], "hardenberg": [52.5758, 6.6194], "zuidwolde": [52.673, 6.431], "meppel": [52.6958, 6.1944], "heino": [52.4366, 6.2328], "vledder": [52.8558, 6.2083], "balk": [52.8976, 5.5796], "hemelumer oldeferd": [52.9155, 5.4483], "oudehaske": [52.9571, 5.871], "den helder": [52.9599, 4.7593], "leiden": [52.1583, 4.4931], "rotterdam": [51.9225, 4.4792], "klaaswaal": [51.77, 4.4458], "numansdorp": [51.7317, 4.4375], "klundert": [51.665, 4.5347], "fijnaart": [51.6371, 4.4708], "dinteloord": [51.635, 4.37], "zevenbergen": [51.645, 4.6042], "terheijden": [51.6425, 4.7542], "haarlemmermeer": [52.3025, 4.6889], "willemstad": [51.6917, 4.44], "oudenbosch": [51.5886, 4.525], "brakel": [51.8167, 5.0917], "alswede": [52.333, 8.55], "vlissingen": [51.4425, 3.5736], "ogden": [41.223, -111.974], "san diego": [32.716, -117.161], "escondido": [33.119, -117.086]};
// Naam en uitleg bij een plaats, met het verhaal dat erbij hoort.
window.PLAATSNAAM = {"avereest": "Avereest en Dedemsvaart", "hemelumer oldeferd": "Hemelumer Oldeferd (Koudum)", "ommen": "Ommen", "hardenberg": "Hardenberg"};
window.PLAATSUITLEG = {
 "avereest": [
  "Hier woonde de familie Pot. Avereest was de gemeente, Dedemsvaart het grootste dorp. Het groeide langs het kanaal waarover de turf werd afgevoerd",
  "riet"
 ],
 "ommerschans": [
  "Kolonie van de Maatschappij van Weldadigheid. Jacobus Omvlee was hier boer op een van de hoeven",
  "ommerschans"
 ],
 "ommen": [
  "Stad Ommen en Ambt Ommen, het buitengebied eromheen, waren vroeger twee gemeenten",
  "ommerschans"
 ],
 "nieuwleusen": [
  "Hier begint de oudste bekende lijn van de familie Pot, met Jan Podt en zijn zoon Jannes",
  "riet"
 ],
 "lutten": [
  "Veendorp aan de Dedemsvaart. Hier werd Willem Pot geboren, die later in Utah woonde",
  "alaska"
 ],
 "rheezerveen": [
  "Buurtschap bij Hardenberg, herkomst van Hendrikjen Veltman",
  ""
 ],
 "diffelen": [
  "Buurtschap aan de Vecht, herkomst van de familie Rolleman",
  ""
 ],
 "hardenberg": [
  "Ambt Hardenberg was het buitengebied rond de stad. Een deel van Dedemsvaart en Lutten hoorde erbij",
  ""
 ],
 "zuidwolde": [
  "Hier trouwden Douwe Zagers en Antje Schokker",
  ""
 ],
 "meppel": [
  "Herkomst van de familie Wieten",
  "friesland"
 ],
 "heino": [
  "Herkomst van Janna van Telgen",
  ""
 ],
 "vledder": [
  "Herkomst van Jeltje Jans Oostenbrink, de moeder van Jeltje Omvlee",
  "ommerschans"
 ],
 "balk": [
  "Dorp in Gaasterland. Hier werd Bontje Tuinier geboren",
  "friesland"
 ],
 "hemelumer oldeferd": [
  "De vroegere gemeente Hemelumer Oldeferd, met Koudum als hoofdplaats. Ook Oudega en Kolderwolde hoorden erbij, waar Bontje Tuinier belijdenis deed",
  "friesland"
 ],
 "oudehaske": [
  "Herkomst van Klaas Schokker, die in Dedemsvaart turfmaker werd",
  "friesland"
 ],
 "den helder": [
  "Hier werd Douwe Zagers geboren",
  ""
 ],
 "leiden": [
  "Jacobus Omvlee kwam hiervandaan en keerde als oude man terug",
  "ommerschans"
 ],
 "rotterdam": [
  "De stad van de families Eland, Maas, Van Anraad en Monster",
  "monster"
 ],
 "klaaswaal": [
  "Dorp in de Hoeksche Waard. Hier werd Arie Monster geboren",
  "monster"
 ],
 "numansdorp": [
  "Dorp in de Hoeksche Waard, twee generaties lang de woonplaats van de familie Monster",
  "monster"
 ],
 "klundert": [
  "Herkomst van de families Eland en Voogt",
  "eland"
 ],
 "fijnaart": [
  "Herkomst van de families De Gast en Van de Meeberg. De gemeente heette Fijnaart en Heijningen",
  "eland"
 ],
 "dinteloord": [
  "Herkomst van de familie Hartman. De gemeente heette Dinteloord en Prinsenland",
  ""
 ],
 "zevenbergen": [
  "Hier werd Rocus Eland geboren, in 1794",
  "eland"
 ],
 "terheijden": [
  "Hier trouwden Rocus Eland en Adriana Kerkhof",
  "eland"
 ],
 "haarlemmermeer": [
  "Drooggelegd in 1852. Rocus Eland ging er op zijn oude dag heen",
  "eland"
 ],
 "willemstad": [
  "Herkomst van Elizabeth Ronge",
  ""
 ],
 "oudenbosch": [
  "Hier of in Gastel werd Frederik Hartman geboren",
  ""
 ],
 "brakel": [
  "Herkomst van Jan Hanegraaff",
  ""
 ],
 "alswede": [
  "Dorp in Westfalen, herkomst van Christiaan Röttger",
  ""
 ],
 "vlissingen": [
  "Hier trouwde Pieter Monster, toen hij bij de Marine was",
  "monster"
 ],
 "ogden": [
  "Hier gingen Arend Pot en Jeltje Omvlee in 1892 wonen",
  "alaska"
 ],
 "san diego": [
  "Hier overleden de zussen Diena en Johanna Pot",
  "jeltje"
 ],
 "escondido": [
  "Hier overleden de zussen Diena en Johanna Pot",
  "jeltje"
 ]
};
